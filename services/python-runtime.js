/**
 * DS Pocket — Python Runtime Service
 * Manages Pyodide execution via Web Worker (when HTTP/HTTPS) with timeout & cancel,
 * plus graceful main-thread fallback when opened via file:// protocol.
 */
(function (global) {
  const PYODIDE_CDN = 'https://cdn.jsdelivr.net/pyodide/v0.26.4/full/';
  const DEFAULT_TIMEOUT_MS = 25000;

  let worker = null;
  let runtimeStatus = 'idle'; // idle | loading_core | loading_packages | ready | running | error
  let statusListeners = [];
  let pendingRuns = {};
  let mainThreadPyodide = null;
  let mainThreadInitPromise = null;
  let runCounter = 0;

  function setStatus(next) {
    runtimeStatus = next;
    statusListeners.forEach((fn) => {
      try { fn(next); } catch (_) {}
    });
  }

  function canUseWorker() {
    return typeof Worker !== 'undefined' && window.location.protocol !== 'file:';
  }

  function getDatasetCsvMap() {
    if (!global.DS_DATASETS) return {};
    const out = {};
    Object.entries(global.DS_DATASETS).forEach(([key, ds]) => {
      if (ds && ds.csv) out[key] = ds.csv;
    });
    return out;
  }

  function ensureWorker() {
    if (worker) return worker;
    worker = new Worker('./services/pyodide-worker.js');
    worker.onmessage = (event) => {
      const msg = event.data;
      if (!msg) return;
      if (msg.type === 'status') {
        setStatus(msg.status);
      } else if (msg.type === 'init_done' || msg.type === 'init_error') {
        const cb = pendingRuns[msg.id];
        if (cb) {
          clearTimeout(cb.timer);
          delete pendingRuns[msg.id];
          if (msg.type === 'init_done') cb.resolve(true);
          else cb.reject(new Error(msg.error));
        }
      } else if (msg.type === 'run_result') {
        const cb = pendingRuns[msg.id];
        if (cb) {
          clearTimeout(cb.timer);
          delete pendingRuns[msg.id];
          setStatus('ready');
          cb.resolve(msg.result);
        }
      }
    };
    worker.onerror = (err) => {
      setStatus('error');
      Object.keys(pendingRuns).forEach((id) => {
        clearTimeout(pendingRuns[id].timer);
        pendingRuns[id].reject(new Error(err.message || 'Python worker crashed'));
        delete pendingRuns[id];
      });
      worker = null;
    };
    return worker;
  }

  async function initMainThread() {
    if (mainThreadPyodide) return mainThreadPyodide;
    if (mainThreadInitPromise) return mainThreadInitPromise;

    mainThreadInitPromise = (async () => {
      setStatus('loading_core');
      if (!global.loadPyodide) {
        await new Promise((resolve, reject) => {
          const s = document.createElement('script');
          s.src = PYODIDE_CDN + 'pyodide.js';
          s.onload = resolve;
          s.onerror = () => reject(new Error('Failed to load Pyodide from CDN. Check internet connection.'));
          document.head.appendChild(s);
        });
      }
      mainThreadPyodide = await global.loadPyodide({ indexURL: PYODIDE_CDN });
      setStatus('loading_packages');
      await mainThreadPyodide.loadPackage(['numpy', 'pandas', 'matplotlib']);

      const datasets = getDatasetCsvMap();
      try { mainThreadPyodide.FS.mkdir('/datasets'); } catch (_) {}
      Object.entries(datasets).forEach(([name, csvText]) => {
        try {
          mainThreadPyodide.FS.writeFile('/datasets/' + name + '.csv', csvText);
          mainThreadPyodide.FS.writeFile(name + '.csv', csvText);
        } catch (_) {}
      });

      await mainThreadPyodide.runPythonAsync(`
import sys, io, base64
import matplotlib
matplotlib.use('Agg')
import matplotlib.pyplot as plt
_ds_captured_plots = []
def _ds_capture_show(*args, **kwargs):
    global _ds_captured_plots
    for fig_num in plt.get_fignums():
        fig = plt.figure(fig_num)
        buf = io.BytesIO()
        fig.savefig(buf, format='png', bbox_inches='tight', dpi=130, facecolor='white')
        buf.seek(0)
        _ds_captured_plots.append(base64.b64encode(buf.read()).decode('utf-8'))
    plt.close('all')
plt.show = _ds_capture_show
`);
      setStatus('ready');
      return mainThreadPyodide;
    })();

    return mainThreadInitPromise;
  }

  const PythonRuntime = {
    getStatus() {
      return runtimeStatus;
    },

    onStatusChange(fn) {
      statusListeners.push(fn);
      return () => {
        statusListeners = statusListeners.filter((f) => f !== fn);
      };
    },

    async preload() {
      if (canUseWorker()) {
        const w = ensureWorker();
        const id = ++runCounter;
        return new Promise((resolve, reject) => {
          const timer = setTimeout(() => {
            delete pendingRuns[id];
            reject(new Error('Python runtime initialization timed out.'));
          }, 45000);
          pendingRuns[id] = { resolve, reject, timer };
          w.postMessage({ type: 'init', id, datasets: getDatasetCsvMap() });
        });
      } else {
        return await initMainThread();
      }
    },

    cancelExecution() {
      if (worker) {
        worker.terminate();
        worker = null;
      }
      Object.keys(pendingRuns).forEach((id) => {
        clearTimeout(pendingRuns[id].timer);
        pendingRuns[id].resolve({
          stdout: '',
          stderr: '',
          error: 'Execution cancelled by user.',
          plots: []
        });
        delete pendingRuns[id];
      });
      setStatus('idle');
    },

    async runCode(code, timeoutMs = DEFAULT_TIMEOUT_MS) {
      if (canUseWorker()) {
        const w = ensureWorker();
        const id = ++runCounter;
        if (runtimeStatus === 'ready') setStatus('running');
        return new Promise((resolve) => {
          const timer = setTimeout(() => {
            delete pendingRuns[id];
            this.cancelExecution();
            resolve({
              stdout: '',
              stderr: '',
              error: `Execution timed out after ${timeoutMs / 1000}s. Worker terminated to keep the browser responsive.`,
              plots: []
            });
          }, timeoutMs);

          pendingRuns[id] = { resolve, reject: (err) => resolve({ stdout: '', stderr: '', error: err.message, plots: [] }), timer };
          w.postMessage({ type: 'run', id, code, datasets: getDatasetCsvMap() });
        });
      } else {
        try {
          const py = await initMainThread();
          setStatus('running');
          try { await py.loadPackagesFromImports(code); } catch (_) {}
          py.globals.set('_ds_user_code', code);
          const jsonStr = await py.runPythonAsync(`
import sys, io, json, traceback, base64
import matplotlib.pyplot as plt
_ds_captured_plots.clear()
_stdout_buf = io.StringIO()
_stderr_buf = io.StringIO()
_old_out, _old_err = sys.stdout, sys.stderr
sys.stdout, sys.stderr = _stdout_buf, _stderr_buf
_err_text = None
try:
    exec(_ds_user_code, globals())
    if len(plt.get_fignums()) > 0:
        for fig_num in plt.get_fignums():
            fig = plt.figure(fig_num)
            buf = io.BytesIO()
            fig.savefig(buf, format='png', bbox_inches='tight', dpi=130, facecolor='white')
            buf.seek(0)
            _ds_captured_plots.append(base64.b64encode(buf.read()).decode('utf-8'))
        plt.close('all')
except Exception:
    _err_text = traceback.format_exc()
finally:
    sys.stdout, sys.stderr = _old_out, _old_err
json.dumps({"stdout": _stdout_buf.getvalue(), "stderr": _stderr_buf.getvalue(), "error": _err_text, "plots": list(_ds_captured_plots)})
`);
          setStatus('ready');
          return JSON.parse(jsonStr);
        } catch (err) {
          setStatus('error');
          return { stdout: '', stderr: '', error: String(err), plots: [] };
        }
      }
    }
  };

  global.PythonRuntime = PythonRuntime;
})(window);

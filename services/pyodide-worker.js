/**
 * DS Pocket — Pyodide Web Worker
 * Executes Python (NumPy, Pandas, Matplotlib, Scikit-Learn) off the main UI thread.
 */
const PYODIDE_INDEX_URL = 'https://cdn.jsdelivr.net/pyodide/v0.26.4/full/';

let pyodide = null;
let initPromise = null;

async function initPyodide(datasets) {
  if (pyodide) return pyodide;
  if (initPromise) return initPromise;

  initPromise = (async () => {
    self.postMessage({ type: 'status', status: 'loading_core' });
    importScripts(PYODIDE_INDEX_URL + 'pyodide.js');
    pyodide = await loadPyodide({ indexURL: PYODIDE_INDEX_URL });

    self.postMessage({ type: 'status', status: 'loading_packages' });
    await pyodide.loadPackage(['numpy', 'pandas', 'matplotlib']);

    // Inject built-in datasets into virtual FS
    if (datasets && typeof datasets === 'object') {
      try { pyodide.FS.mkdir('/datasets'); } catch (_) {}
      Object.entries(datasets).forEach(([name, csvText]) => {
        try {
          pyodide.FS.writeFile('/datasets/' + name + '.csv', csvText);
          pyodide.FS.writeFile(name + '.csv', csvText);
        } catch (_) {}
      });
    }

    // Bootstrap matplotlib Agg & plt.show capture
    await pyodide.runPythonAsync(`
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
    self.postMessage({ type: 'status', status: 'ready' });
    return pyodide;
  })();

  return initPromise;
}

self.onmessage = async (event) => {
  const msg = event.data;
  if (!msg) return;

  if (msg.type === 'init') {
    try {
      await initPyodide(msg.datasets);
      self.postMessage({ type: 'init_done', id: msg.id });
    } catch (err) {
      self.postMessage({ type: 'init_error', id: msg.id, error: String(err) });
    }
    return;
  }

  if (msg.type === 'run') {
    const runId = msg.id;
    try {
      const py = await initPyodide(msg.datasets);

      // Load additional packages imported in user script (e.g. sklearn, scipy)
      try {
        await py.loadPackagesFromImports(msg.code, {
          messageCallback: () => {},
          errorCallback: () => {}
        });
      } catch (_) {}

      py.globals.set('_ds_user_code', msg.code);

      const resultJson = await py.runPythonAsync(`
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
    # Also capture any un-shown open figures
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

json.dumps({
    "stdout": _stdout_buf.getvalue(),
    "stderr": _stderr_buf.getvalue(),
    "error": _err_text,
    "plots": list(_ds_captured_plots)
})
`);
      const parsed = JSON.parse(resultJson);
      self.postMessage({ type: 'run_result', id: runId, result: parsed });
    } catch (err) {
      self.postMessage({
        type: 'run_result',
        id: runId,
        result: { stdout: '', stderr: '', error: String(err), plots: [] }
      });
    }
  }
};

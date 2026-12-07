/**
 * DS Pocket — Playground Component
 * Sub-tabs:
 *   1) Python Playground (Pyodide in Web Worker + CodeMirror editor + Matplotlib plots + Exercise mode)
 *   2) Dataset Playground (Preview, Column selection, Filtering, Descriptive Stats, Chart.js, CSV export)
 *   3) Interactive Simulators Hub
 */
(function (global) {
  let activeSubTab = 'python'; // python | dataset | simulators
  let cmEditor = null;
  let currentCode = `import numpy as np
import pandas as pd
import matplotlib.pyplot as plt

# Memuat dataset bawaan langsung di browser!
df = pd.read_csv('house_prices.csv')
print("Preview 5 baris pertama:")
print(df.head())
print("\\nKorelasi terhadap Price_Million:")
print(df.corr()['Price_Million'].round(3))

plt.figure(figsize=(6, 3.5))
plt.scatter(df['Area_m2'], df['Price_Million'], color='#2563eb', s=55)
plt.title('Area (m2) vs House Price (Million)')
plt.xlabel('Area (m2)')
plt.ylabel('Price (Million)')
plt.grid(alpha=0.25)
plt.show()
`;
  let starterCode = currentCode;
  let solutionCode = '';
  let exercisePrompt = '';
  let exerciseMode = false;
  let selectedSimId = 'mean-median';

  // Dataset Playground state
  let selectedDatasetId = 'titanic';
  let selectedColumns = null;
  let filterCol = '';
  let filterOp = 'gt';
  let filterVal = '';
  let dsChart = null;
  let dsChartType = 'hist';
  let dsColX = '';
  let dsColY = '';

  function openWithCode(opts) {
    activeSubTab = 'python';
    if (opts) {
      currentCode = opts.code || currentCode;
      starterCode = opts.starterCode || opts.code || starterCode;
      solutionCode = opts.solutionCode || '';
      exercisePrompt = opts.exercisePrompt || '';
      exerciseMode = !!opts.exerciseMode;
    }
  }

  function openDataset(datasetId) {
    activeSubTab = 'dataset';
    if (datasetId && DS_DATASETS[datasetId]) {
      selectedDatasetId = datasetId;
      selectedColumns = null;
      filterCol = '';
      filterVal = '';
    }
  }

  function openSimulator(simId) {
    activeSubTab = 'simulators';
    if (simId) selectedSimId = simId;
  }

  function getEditorCode() {
    if (cmEditor) return cmEditor.getValue();
    const ta = document.getElementById('py-fallback-textarea');
    return ta ? ta.value : currentCode;
  }

  function setEditorCode(code) {
    currentCode = code;
    if (cmEditor) {
      cmEditor.setValue(code);
    } else {
      const ta = document.getElementById('py-fallback-textarea');
      if (ta) ta.value = code;
    }
  }

  function render(container, lang) {
    const t = (idTxt, enTxt) => (lang === 'id' ? idTxt : enTxt);

    container.innerHTML = `
      <div class="space-y-4">
        <!-- Header & Mode Switcher -->
        <div class="bg-white rounded-2xl border border-slate-200 p-4 shadow-xs flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 class="text-lg font-extrabold text-slate-900">
              ${t('Interactive Data Science Playground', 'Interactive Data Science Playground')}
            </h2>
            <p class="text-xs text-slate-500">
              ${t('Jalankan Python langsung di browser (Pyodide), eksplorasi dataset CSV, atau eksperimen dengan simulator.', 'Run real Python in-browser (Pyodide), explore datasets, or experiment with interactive simulators.')}
            </p>
          </div>
          <div class="flex bg-slate-100 p-1 rounded-xl border border-slate-200 gap-1">
            <button id="pg-tab-python" class="px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${activeSubTab === 'python' ? 'bg-slate-900 text-white shadow-xs' : 'text-slate-600 hover:text-slate-900'}">
              🐍 Python (Pyodide)
            </button>
            <button id="pg-tab-dataset" class="px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${activeSubTab === 'dataset' ? 'bg-slate-900 text-white shadow-xs' : 'text-slate-600 hover:text-slate-900'}">
              🗂️ Dataset Explorer
            </button>
            <button id="pg-tab-simulators" class="px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${activeSubTab === 'simulators' ? 'bg-slate-900 text-white shadow-xs' : 'text-slate-600 hover:text-slate-900'}">
              🧪 Simulators
            </button>
          </div>
        </div>

        <div id="pg-subview"></div>
      </div>
    `;

    document.getElementById('pg-tab-python').onclick = () => { activeSubTab = 'python'; render(container, lang); };
    document.getElementById('pg-tab-dataset').onclick = () => { activeSubTab = 'dataset'; render(container, lang); };
    document.getElementById('pg-tab-simulators').onclick = () => { activeSubTab = 'simulators'; render(container, lang); };

    const subview = document.getElementById('pg-subview');
    if (activeSubTab === 'python') renderPythonTab(subview, lang);
    else if (activeSubTab === 'dataset') renderDatasetTab(subview, lang);
    else renderSimulatorsTab(subview, lang);
  }

  // =====================================================
  // TAB 1: PYTHON PLAYGROUND (PYODIDE + CODEMIRROR)
  // =====================================================
  function renderPythonTab(container, lang) {
    const t = (idTxt, enTxt) => (lang === 'id' ? idTxt : enTxt);
    cmEditor = null;

    const datasetOpts = Object.values(DS_DATASETS)
      .map((ds) => `<option value="${ds.id}">${ds.filename} — ${ds.title[lang]}</option>`)
      .join('');

    container.innerHTML = `
      <div class="space-y-4">
        ${exerciseMode && exercisePrompt ? `
          <div class="p-3.5 rounded-2xl bg-amber-50 border border-amber-200 flex flex-wrap items-start justify-between gap-2">
            <div class="space-y-1 flex-1 min-w-[220px]">
              <span class="text-[10px] font-extrabold uppercase tracking-wider text-amber-800 bg-amber-100 px-2 py-0.5 rounded">
                ${t('Mode Latihan (Exercise)', 'Exercise Mode')}
              </span>
              <p class="text-xs text-amber-950 font-semibold leading-relaxed">${exercisePrompt}</p>
            </div>
            ${solutionCode ? `
              <button id="py-show-solution-btn" class="px-3 py-1.5 rounded-lg text-xs font-bold bg-amber-600 hover:bg-amber-700 text-white shrink-0">
                💡 ${t('Lihat Solusi Contoh', 'Show Example Solution')}
              </button>
            ` : ''}
          </div>
        ` : ''}

        <div class="grid grid-cols-1 lg:grid-cols-12 gap-4">
          <!-- Editor Column -->
          <div class="lg:col-span-7 bg-white rounded-2xl border border-slate-200 shadow-xs overflow-hidden flex flex-col">
            <div class="px-3.5 py-2.5 bg-slate-900 text-white flex flex-wrap items-center justify-between gap-2">
              <div class="flex items-center gap-2">
                <span class="text-xs font-mono font-bold text-blue-300">main.py</span>
                <span id="py-runtime-badge" class="text-[10px] px-2 py-0.5 rounded-full bg-slate-800 text-slate-300 font-semibold">
                  ${PythonRuntime.getStatus() === 'ready' ? '● Pyodide Ready' : '○ Pyodide (Loads on Run)'}
                </span>
              </div>
              <div class="flex items-center gap-1.5">
                <button id="py-run-btn" class="px-3 py-1 rounded-lg text-xs font-bold bg-blue-600 hover:bg-blue-500 text-white transition-colors">
                  ▶ ${t('Jalankan', 'Run')}
                </button>
                <button id="py-stop-btn" class="hidden px-3 py-1 rounded-lg text-xs font-bold bg-rose-600 hover:bg-rose-500 text-white transition-colors">
                  ■ ${t('Hentikan', 'Stop')}
                </button>
                <button id="py-reset-btn" class="px-2.5 py-1 rounded-lg text-xs font-bold bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700">
                  ↺ ${t('Reset', 'Reset')}
                </button>
              </div>
            </div>

            <!-- Dataset Quick Loader -->
            <div class="px-3.5 py-2 bg-slate-50 border-b border-slate-200 flex flex-wrap items-center gap-2">
              <span class="text-[11px] font-bold text-slate-600">${t('Muat Dataset:', 'Load Dataset:')}</span>
              <select id="py-ds-select" class="text-xs bg-white border border-slate-300 rounded-lg px-2 py-1 text-slate-800 flex-1 min-w-[160px]">
                ${datasetOpts}
              </select>
              <button id="py-insert-ds-btn" class="px-2.5 py-1 rounded-lg text-xs font-bold bg-white border border-slate-300 text-slate-700 hover:bg-slate-100">
                + ${t('Sisipkan Snippet', 'Insert Snippet')}
              </button>
            </div>

            <!-- CodeMirror / Textarea Container -->
            <div id="py-editor-host" class="flex-1 min-h-[320px] bg-slate-950 text-slate-100 text-xs font-mono">
              <textarea id="py-fallback-textarea" spellcheck="false" class="w-full h-[340px] p-3.5 bg-slate-950 text-emerald-300 font-mono text-xs focus:outline-none resize-y"></textarea>
            </div>
          </div>

          <!-- Console + Plots Column -->
          <div class="lg:col-span-5 space-y-4 flex flex-col">
            <div class="bg-slate-950 rounded-2xl border border-slate-800 overflow-hidden shadow-xs flex-1 flex flex-col min-h-[180px]">
              <div class="px-3.5 py-2 bg-slate-900 border-b border-slate-800 flex items-center justify-between">
                <span class="text-[11px] font-mono font-bold text-amber-400">📟 ${t('Output Konsol', 'Output Console')}</span>
                <button id="py-clear-out-btn" class="text-[10px] text-slate-400 hover:text-white font-semibold">${t('Bersihkan', 'Clear')}</button>
              </div>
              <pre id="py-console-out" class="p-3.5 text-xs font-mono text-slate-200 overflow-auto max-h-[260px] whitespace-pre-wrap leading-relaxed">${t('Klik "Jalankan" untuk mengeksekusi Python di browser (NumPy, Pandas, Matplotlib, Scikit-Learn didukung).', 'Click "Run" to execute Python in-browser (NumPy, Pandas, Matplotlib, Scikit-Learn supported).')}</pre>
            </div>

            <div class="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-xs">
              <div class="px-3.5 py-2 bg-slate-50 border-b border-slate-200 flex items-center justify-between">
                <span class="text-xs font-extrabold text-slate-900">📊 ${t('Output Grafik Matplotlib', 'Matplotlib Plot Output')}</span>
                <span id="py-plot-count" class="text-[10px] text-slate-500 font-semibold">0 plots</span>
              </div>
              <div id="py-plots-container" class="p-3 space-y-3 max-h-[320px] overflow-y-auto text-center">
                <p class="text-xs text-slate-400 py-6">${t('Plot dari plt.show() akan tampil di sini.', 'Charts from plt.show() will render here.')}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    `;

    // Initialize CodeMirror 5 if loaded from CDN, else fallback textarea works seamlessly
    const ta = document.getElementById('py-fallback-textarea');
    ta.value = currentCode;
    if (global.CodeMirror) {
      cmEditor = global.CodeMirror.fromTextArea(ta, {
        mode: 'python',
        theme: 'material-darker',
        lineNumbers: true,
        indentUnit: 4,
        tabSize: 4,
        lineWrapping: true
      });
      cmEditor.setSize('100%', '340px');
      cmEditor.on('change', () => { currentCode = cmEditor.getValue(); });
    } else {
      ta.oninput = () => { currentCode = ta.value; };
    }

    const badge = document.getElementById('py-runtime-badge');
    const unsub = PythonRuntime.onStatusChange((st) => {
      if (!document.getElementById('py-runtime-badge')) {
        unsub();
        return;
      }
      const labels = {
        idle: '○ Pyodide Idle',
        loading_core: '⏳ Loading Python Engine...',
        loading_packages: '⏳ Loading NumPy/Pandas/Matplotlib...',
        ready: '● Pyodide Ready',
        running: '⚡ Running Script...',
        error: '⚠️ Runtime Error'
      };
      badge.textContent = labels[st] || st;
    });

    const runBtn = document.getElementById('py-run-btn');
    const stopBtn = document.getElementById('py-stop-btn');
    const consoleOut = document.getElementById('py-console-out');
    const plotsBox = document.getElementById('py-plots-container');
    const plotCount = document.getElementById('py-plot-count');

    runBtn.onclick = async () => {
      const code = getEditorCode();
      currentCode = code;
      runBtn.disabled = true;
      runBtn.classList.add('opacity-50');
      stopBtn.classList.remove('hidden');
      consoleOut.className = 'p-3.5 text-xs font-mono text-sky-300 overflow-auto max-h-[260px] whitespace-pre-wrap leading-relaxed';
      consoleOut.textContent = PythonRuntime.getStatus() === 'ready'
        ? t('Menjalankan skrip Python...', 'Executing Python script...')
        : t('Memuat Python Runtime di browser (pertama kali ±5-10 detik, berikutnya instan)...', 'Loading Pyodide runtime in browser (first load ~5-10s, cached afterwards)...');

      const res = await PythonRuntime.runCode(code);
      runBtn.disabled = false;
      runBtn.classList.remove('opacity-50');
      stopBtn.classList.add('hidden');

      if (res.error) {
        consoleOut.className = 'p-3.5 text-xs font-mono text-rose-400 overflow-auto max-h-[260px] whitespace-pre-wrap leading-relaxed';
        consoleOut.textContent = (res.stdout ? res.stdout + '\n' : '') + '❌ Python Error:\n' + res.error;
      } else {
        consoleOut.className = 'p-3.5 text-xs font-mono text-emerald-300 overflow-auto max-h-[260px] whitespace-pre-wrap leading-relaxed';
        const txt = [res.stdout, res.stderr].filter(Boolean).join('\n');
        consoleOut.textContent = txt || t('✓ Selesai dijalankan tanpa output teks.', '✓ Executed successfully (no stdout).');
      }

      if (res.plots && res.plots.length > 0) {
        plotCount.textContent = `${res.plots.length} plot(s)`;
        plotsBox.innerHTML = res.plots
          .map((b64, i) => `<img src="data:image/png;base64,${b64}" alt="Plot ${i + 1}" class="w-full rounded-xl border border-slate-200 shadow-xs mx-auto" />`)
          .join('');
      } else {
        plotCount.textContent = '0 plots';
        plotsBox.innerHTML = `<p class="text-xs text-slate-400 py-6">${t('Tidak ada gambar grafik pada eksekusi ini.', 'No plots generated on this run.')}</p>`;
      }
    };

    stopBtn.onclick = () => {
      PythonRuntime.cancelExecution();
      runBtn.disabled = false;
      runBtn.classList.remove('opacity-50');
      stopBtn.classList.add('hidden');
      consoleOut.className = 'p-3.5 text-xs font-mono text-amber-400 overflow-auto max-h-[260px] whitespace-pre-wrap';
      consoleOut.textContent = t('Eksekusi dihentikan oleh pengguna.', 'Execution stopped by user.');
    };

    document.getElementById('py-reset-btn').onclick = () => {
      setEditorCode(starterCode);
    };

    document.getElementById('py-clear-out-btn').onclick = () => {
      consoleOut.textContent = '';
      plotsBox.innerHTML = `<p class="text-xs text-slate-400 py-6">${t('Output dibersihkan.', 'Cleared.')}</p>`;
      plotCount.textContent = '0 plots';
    };

    document.getElementById('py-insert-ds-btn').onclick = () => {
      const dsId = document.getElementById('py-ds-select').value;
      const ds = DS_DATASETS[dsId];
      if (!ds) return;
      const snippet = `import pandas as pd\n\ndf = pd.read_csv('${ds.filename}')\nprint("Shape:", df.shape)\nprint(df.head())\nprint("\\nSummary:\\n", df.describe())\n`;
      setEditorCode(snippet);
    };

    const solBtn = document.getElementById('py-show-solution-btn');
    if (solBtn) {
      solBtn.onclick = () => setEditorCode(solutionCode);
    }
  }

  // =====================================================
  // TAB 2: DATASET PLAYGROUND
  // =====================================================
  function renderDatasetTab(container, lang) {
    const t = (idTxt, enTxt) => (lang === 'id' ? idTxt : enTxt);
    const ds = DS_DATASETS[selectedDatasetId] || DS_DATASETS.titanic;
    const parsed = parseCsvDataset(ds.csv);

    if (!selectedColumns || selectedColumns.some((c) => !parsed.headers.includes(c))) {
      selectedColumns = [...parsed.headers];
    }
    if (!filterCol || !parsed.headers.includes(filterCol)) {
      filterCol = parsed.headers[0];
    }

    const numericCols = parsed.headers.filter((h) => parsed.rows.some((r) => typeof r[h] === 'number'));
    if (!dsColX || !parsed.headers.includes(dsColX)) dsColX = numericCols[0] || parsed.headers[0];
    if (!dsColY || !parsed.headers.includes(dsColY)) dsColY = numericCols[1] || numericCols[0] || parsed.headers[0];

    // Apply row filter
    let filteredRows = parsed.rows;
    if (filterVal !== '') {
      filteredRows = parsed.rows.filter((row) => {
        const v = row[filterCol];
        if (v === null || v === undefined) return false;
        if (typeof v === 'number' && !isNaN(Number(filterVal))) {
          const target = Number(filterVal);
          if (filterOp === 'gt') return v > target;
          if (filterOp === 'lt') return v < target;
          return v === target;
        }
        return String(v).toLowerCase().includes(filterVal.toLowerCase());
      });
    }

    // Compute real descriptive stats for selected numeric columns
    function calcStats(col) {
      const vals = filteredRows.map((r) => r[col]).filter((v) => typeof v === 'number');
      const missing = filteredRows.filter((r) => r[col] === null || r[col] === undefined).length;
      if (vals.length === 0) return { count: 0, missing, mean: '-', std: '-', min: '-', max: '-' };
      const mean = vals.reduce((a, b) => a + b, 0) / vals.length;
      const variance = vals.length > 1 ? vals.reduce((a, b) => a + Math.pow(b - mean, 2), 0) / (vals.length - 1) : 0;
      return {
        count: vals.length,
        missing,
        mean: mean.toFixed(2),
        std: Math.sqrt(variance).toFixed(2),
        min: Math.min(...vals).toFixed(2),
        max: Math.max(...vals).toFixed(2)
      };
    }

    container.innerHTML = `
      <div class="space-y-4">
        <!-- Dataset Selector & Download -->
        <div class="bg-white rounded-2xl border border-slate-200 p-4 shadow-xs space-y-3">
          <div class="flex flex-wrap items-center justify-between gap-3">
            <div class="flex-1 min-w-[220px]">
              <label class="text-[11px] font-bold text-slate-500 uppercase tracking-wider">${t('Pilih Dataset Sampel', 'Select Sample Dataset')}</label>
              <select id="ds-picker" class="mt-1 w-full bg-slate-50 border border-slate-300 rounded-xl px-3 py-2 text-xs font-bold text-slate-900">
                ${Object.values(DS_DATASETS).map((d) => `<option value="${d.id}" ${d.id === ds.id ? 'selected' : ''}>${d.title[lang]} (${d.filename})</option>`).join('')}
              </select>
            </div>
            <div class="flex flex-wrap gap-2">
              <button id="ds-download-btn" class="px-3 py-2 rounded-xl text-xs font-bold bg-slate-100 hover:bg-slate-200 text-slate-800 border border-slate-300">
                ⬇ ${t('Unduh CSV', 'Download CSV')}
              </button>
              <button id="ds-open-py-btn" class="px-3 py-2 rounded-xl text-xs font-bold bg-blue-600 hover:bg-blue-700 text-white shadow-xs">
                🐍 ${t('Analisis di Python', 'Analyze in Python')}
              </button>
            </div>
          </div>
          <p class="text-xs text-slate-600">${ds.description[lang]}</p>

          <!-- Column Selection & Row Filtering -->
          <div class="pt-2 border-t border-slate-100 grid grid-cols-1 md:grid-cols-2 gap-3">
            <div>
              <span class="text-[11px] font-bold text-slate-600 block mb-1.5">${t('Pilih Kolom Tampil:', 'Visible Columns:')}</span>
              <div class="flex flex-wrap gap-1.5">
                ${parsed.headers.map((h) => `
                  <label class="inline-flex items-center gap-1 px-2 py-1 rounded-lg border text-[11px] cursor-pointer ${selectedColumns.includes(h) ? 'bg-blue-50 border-blue-300 text-blue-900 font-bold' : 'bg-slate-50 border-slate-200 text-slate-500'}">
                    <input type="checkbox" class="ds-col-chk accent-blue-600" value="${h}" ${selectedColumns.includes(h) ? 'checked' : ''}>
                    <span>${h}</span>
                  </label>
                `).join('')}
              </div>
            </div>
            <div>
              <span class="text-[11px] font-bold text-slate-600 block mb-1.5">${t('Filter Baris:', 'Row Filter:')} (${filteredRows.length}/${parsed.rows.length} ${t('baris', 'rows')})</span>
              <div class="flex gap-1.5">
                <select id="ds-filter-col" class="bg-slate-50 border border-slate-300 rounded-lg px-2 py-1.5 text-xs">
                  ${parsed.headers.map((h) => `<option value="${h}" ${h === filterCol ? 'selected' : ''}>${h}</option>`).join('')}
                </select>
                <select id="ds-filter-op" class="bg-slate-50 border border-slate-300 rounded-lg px-2 py-1.5 text-xs">
                  <option value="gt" ${filterOp === 'gt' ? 'selected' : ''}>&gt; / contains</option>
                  <option value="lt" ${filterOp === 'lt' ? 'selected' : ''}>&lt;</option>
                  <option value="eq" ${filterOp === 'eq' ? 'selected' : ''}>=</option>
                </select>
                <input id="ds-filter-val" type="text" value="${filterVal}" placeholder="${t('Nilai...', 'Value...')}" class="flex-1 min-w-[70px] bg-white border border-slate-300 rounded-lg px-2 py-1.5 text-xs">
                <button id="ds-filter-clear" class="px-2.5 py-1 rounded-lg text-xs font-bold bg-slate-100 border border-slate-300 text-slate-600">✕</button>
              </div>
            </div>
          </div>
        </div>

        <!-- Data Preview Table -->
        <div class="bg-white rounded-2xl border border-slate-200 shadow-xs overflow-hidden">
          <div class="px-4 py-2.5 bg-slate-50 border-b border-slate-200 flex items-center justify-between">
            <span class="text-xs font-extrabold text-slate-900">📋 ${t('Pratinjau Data', 'Data Preview')}</span>
            <span class="text-[11px] text-slate-500">${filteredRows.length} ${t('baris ditampilkan', 'rows shown')}</span>
          </div>
          <div class="overflow-x-auto max-h-64">
            <table class="w-full text-left border-collapse text-xs">
              <thead class="bg-slate-100 sticky top-0 text-slate-700 font-bold">
                <tr>${selectedColumns.map((h) => `<th class="px-3 py-2 border-b border-slate-200 whitespace-nowrap">${h}</th>`).join('')}</tr>
              </thead>
              <tbody class="divide-y divide-slate-100">
                ${filteredRows.slice(0, 30).map((row) => `
                  <tr class="hover:bg-blue-50/40">
                    ${selectedColumns.map((h) => `<td class="px-3 py-1.5 whitespace-nowrap ${row[h] === null ? 'text-orange-600 italic font-semibold' : 'text-slate-700'}">${row[h] === null ? 'NaN' : row[h]}</td>`).join('')}
                  </tr>
                `).join('')}
              </tbody>
            </table>
          </div>
        </div>

        <!-- Stats + Interactive Chart -->
        <div class="grid grid-cols-1 lg:grid-cols-2 gap-4">
          <div class="bg-white rounded-2xl border border-slate-200 p-4 shadow-xs space-y-2.5">
            <h4 class="text-xs font-extrabold text-slate-900 uppercase tracking-wider">📐 ${t('Statistik Deskriptif Kolom Numerik', 'Numeric Descriptive Statistics')}</h4>
            <div class="overflow-x-auto">
              <table class="w-full text-left text-xs">
                <thead class="text-slate-500 border-b border-slate-200">
                  <tr><th class="py-1.5">Col</th><th>Count</th><th>NaN</th><th>Mean</th><th>Std</th><th>Min</th><th>Max</th></tr>
                </thead>
                <tbody class="divide-y divide-slate-100 font-mono">
                  ${numericCols.filter((c) => selectedColumns.includes(c)).map((col) => {
                    const st = calcStats(col);
                    return `<tr><td class="py-1.5 font-sans font-bold text-slate-800">${col}</td><td>${st.count}</td><td class="${st.missing > 0 ? 'text-orange-600 font-bold' : ''}">${st.missing}</td><td>${st.mean}</td><td>${st.std}</td><td>${st.min}</td><td>${st.max}</td></tr>`;
                  }).join('')}
                </tbody>
              </table>
            </div>
          </div>

          <div class="bg-white rounded-2xl border border-slate-200 p-4 shadow-xs space-y-3">
            <div class="flex flex-wrap items-center justify-between gap-2">
              <h4 class="text-xs font-extrabold text-slate-900 uppercase tracking-wider">📊 ${t('Visualisasi Cepat', 'Quick Chart')}</h4>
              <div class="flex gap-1.5 text-xs">
                <select id="ds-chart-type" class="bg-slate-50 border border-slate-300 rounded-lg px-2 py-1">
                  <option value="hist" ${dsChartType === 'hist' ? 'selected' : ''}>Histogram</option>
                  <option value="scatter" ${dsChartType === 'scatter' ? 'selected' : ''}>Scatter</option>
                </select>
                <select id="ds-col-x" class="bg-slate-50 border border-slate-300 rounded-lg px-2 py-1">
                  ${numericCols.map((c) => `<option value="${c}" ${c === dsColX ? 'selected' : ''}>X: ${c}</option>`).join('')}
                </select>
                ${dsChartType === 'scatter' ? `
                  <select id="ds-col-y" class="bg-slate-50 border border-slate-300 rounded-lg px-2 py-1">
                    ${numericCols.map((c) => `<option value="${c}" ${c === dsColY ? 'selected' : ''}>Y: ${c}</option>`).join('')}
                  </select>
                ` : ''}
              </div>
            </div>
            <div class="h-52 relative">
              <canvas id="ds-quick-chart"></canvas>
            </div>
          </div>
        </div>
      </div>
    `;

    // Wire events
    document.getElementById('ds-picker').onchange = (e) => {
      selectedDatasetId = e.target.value;
      selectedColumns = null;
      filterCol = '';
      filterVal = '';
      dsColX = '';
      dsColY = '';
      renderDatasetTab(container, lang);
    };

    document.getElementById('ds-download-btn').onclick = () => {
      const blob = new Blob([ds.csv], { type: 'text/csv;charset=utf-8;' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = ds.filename;
      a.click();
      URL.revokeObjectURL(url);
    };

    document.getElementById('ds-open-py-btn').onclick = () => {
      openWithCode({
        code: `import pandas as pd\nimport matplotlib.pyplot as plt\n\ndf = pd.read_csv('${ds.filename}')\nprint(df.info())\nprint(df.head())\nprint(df.describe().round(2))\n`
      });
      if (container.parentElement) render(container.parentElement, lang);
    };

    container.querySelectorAll('.ds-col-chk').forEach((chk) => {
      chk.onchange = () => {
        const checked = Array.from(container.querySelectorAll('.ds-col-chk:checked')).map((c) => c.value);
        if (checked.length > 0) {
          selectedColumns = checked;
          renderDatasetTab(container, lang);
        } else {
          chk.checked = true;
        }
      };
    });

    document.getElementById('ds-filter-col').onchange = (e) => { filterCol = e.target.value; renderDatasetTab(container, lang); };
    document.getElementById('ds-filter-op').onchange = (e) => { filterOp = e.target.value; renderDatasetTab(container, lang); };
    document.getElementById('ds-filter-val').onchange = (e) => { filterVal = e.target.value; renderDatasetTab(container, lang); };
    document.getElementById('ds-filter-clear').onclick = () => { filterVal = ''; renderDatasetTab(container, lang); };

    document.getElementById('ds-chart-type').onchange = (e) => { dsChartType = e.target.value; renderDatasetTab(container, lang); };
    document.getElementById('ds-col-x').onchange = (e) => { dsColX = e.target.value; renderDatasetTab(container, lang); };
    const colYEl = document.getElementById('ds-col-y');
    if (colYEl) colYEl.onchange = (e) => { dsColY = e.target.value; renderDatasetTab(container, lang); };

    // Draw Chart
    if (dsChart) { try { dsChart.destroy(); } catch (_) {} }
    const ctx = document.getElementById('ds-quick-chart').getContext('2d');
    if (dsChartType === 'hist') {
      const vals = filteredRows.map((r) => r[dsColX]).filter((v) => typeof v === 'number');
      if (vals.length > 0) {
        const min = Math.min(...vals), max = Math.max(...vals);
        const bins = 6, w = (max - min) / bins || 1;
        const counts = new Array(bins).fill(0);
        const labels = Array.from({ length: bins }, (_, i) => `${(min + i * w).toFixed(1)}-${(min + (i + 1) * w).toFixed(1)}`);
        vals.forEach((v) => { counts[Math.min(bins - 1, Math.floor((v - min) / w))]++; });
        dsChart = new Chart(ctx, {
          type: 'bar',
          data: { labels, datasets: [{ label: dsColX, data: counts, backgroundColor: '#2563eb', borderRadius: 6 }] },
          options: { responsive: true, maintainAspectRatio: false }
        });
      }
    } else {
      const pts = filteredRows
        .filter((r) => typeof r[dsColX] === 'number' && typeof r[dsColY] === 'number')
        .map((r) => ({ x: r[dsColX], y: r[dsColY] }));
      dsChart = new Chart(ctx, {
        type: 'scatter',
        data: { datasets: [{ label: `${dsColX} vs ${dsColY}`, data: pts, backgroundColor: '#0f172a', pointRadius: 5 }] },
        options: { responsive: true, maintainAspectRatio: false }
      });
    }
  }

  // =====================================================
  // TAB 3: SIMULATORS HUB
  // =====================================================
  function renderSimulatorsTab(container, lang) {
    container.innerHTML = `
      <div class="grid grid-cols-1 lg:grid-cols-12 gap-4">
        <div class="lg:col-span-4 bg-white rounded-2xl border border-slate-200 p-3 shadow-xs space-y-1.5 max-h-[540px] overflow-y-auto">
          <div class="px-2 py-1 text-[11px] font-extrabold uppercase tracking-wider text-slate-500">
            ${lang === 'id' ? `Pilih Simulator (${SimulatorsComponent.SIMULATOR_CATALOG.length})` : `Select Simulator (${SimulatorsComponent.SIMULATOR_CATALOG.length})`}
          </div>
          ${SimulatorsComponent.SIMULATOR_CATALOG.map((sim) => `
            <button data-sim="${sim.id}" class="sim-hub-btn w-full text-left px-3 py-2 rounded-xl text-xs font-bold transition-all ${sim.id === selectedSimId ? 'bg-slate-900 text-white shadow-xs' : 'text-slate-700 hover:bg-slate-100'}">
              🧪 ${sim.name[lang]}
            </button>
          `).join('')}
        </div>
        <div class="lg:col-span-8" id="sim-hub-host"></div>
      </div>
    `;
    const host = document.getElementById('sim-hub-host');
    SimulatorsComponent.renderSimulator(host, selectedSimId, lang);

    container.querySelectorAll('.sim-hub-btn').forEach((btn) => {
      btn.onclick = () => {
        selectedSimId = btn.getAttribute('data-sim');
        renderSimulatorsTab(container, lang);
      };
    });
  }

  global.PlaygroundComponent = {
    render,
    openWithCode,
    openDataset,
    openSimulator
  };
})(window);

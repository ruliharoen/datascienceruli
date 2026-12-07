/**
 * DS Pocket — Reusable Interactive Simulators Component
 * Real mathematical calculations & dynamic Chart.js rendering with Reset & explanations.
 */
(function (global) {
  const chartRegistry = {};

  function destroyChart(canvasId) {
    if (chartRegistry[canvasId]) {
      try { chartRegistry[canvasId].destroy(); } catch (_) {}
      delete chartRegistry[canvasId];
    }
  }

  const SIMULATOR_CATALOG = [
    { id: 'mean-median', name: { id: 'Mean vs Median & Outlier', en: 'Mean vs Median & Outlier' } },
    { id: 'std-dev', name: { id: 'Standard Deviation & Spread', en: 'Standard Deviation & Spread' } },
    { id: 'normal-dist', name: { id: 'Normal Distribution (Bell Curve)', en: 'Normal Distribution (Bell Curve)' } },
    { id: 'histogram', name: { id: 'Histogram & Bins / Skewness', en: 'Histogram & Bins / Skewness' } },
    { id: 'iqr', name: { id: 'IQR & Outlier Detection', en: 'IQR & Outlier Detection' } },
    { id: 'zscore', name: { id: 'Z-Score Calculator', en: 'Z-Score Calculator' } },
    { id: 'correlation', name: { id: 'Pearson Correlation (r)', en: 'Pearson Correlation (r)' } },
    { id: 'linear-regression', name: { id: 'Linear Regression & MSE', en: 'Linear Regression & MSE' } },
    { id: 'traintest', name: { id: 'Train-Test Split', en: 'Train-Test Split' } },
    { id: 'scaling', name: { id: 'Feature Scaling (MinMax vs Z)', en: 'Feature Scaling (MinMax vs Z)' } },
    { id: 'kmeans', name: { id: 'K-Means Clustering', en: 'K-Means Clustering' } },
    { id: 'confmatrix', name: { id: 'Confusion Matrix & Metrics', en: 'Confusion Matrix & Metrics' } },
    { id: 'logistic', name: { id: 'Logistic Sigmoid & Threshold', en: 'Logistic Sigmoid & Threshold' } },
    { id: 'gini', name: { id: 'Decision Tree Gini Impurity', en: 'Decision Tree Gini Impurity' } },
    { id: 'overfitting', name: { id: 'Overfitting vs Underfitting', en: 'Overfitting vs Underfitting' } },
    { id: 'encoding', name: { id: 'One-Hot Encoding Matrix', en: 'One-Hot Encoding Matrix' } },
    { id: 'forest', name: { id: 'Random Forest Ensemble', en: 'Random Forest Ensemble' } },
    { id: 'boosting', name: { id: 'Gradient Boosting Shrinkage', en: 'Gradient Boosting Shrinkage' } },
    { id: 'pca', name: { id: 'PCA Variance Explained', en: 'PCA Variance Explained' } },
    { id: 'timeseries', name: { id: 'Time Series Moving Average', en: 'Time Series Moving Average' } },
    { id: 'perceptron', name: { id: 'Neuron Perceptron & Activations', en: 'Neuron Perceptron & Activations' } }
  ];

  function renderSimulator(container, simId, lang, onInteract) {
    if (!container) return;
    const activeId = SIMULATOR_CATALOG.some((s) => s.id === simId) ? simId : 'mean-median';
    const uid = 'sim_' + Math.random().toString(36).slice(2, 8);
    const canvasId = uid + '_canvas';
    const controlsId = uid + '_controls';
    const outputId = uid + '_output';
    const resetId = uid + '_reset';
    const meta = SIMULATOR_CATALOG.find((s) => s.id === activeId);

    container.innerHTML = `
      <div class="bg-white rounded-2xl border border-slate-200 shadow-xs p-4 space-y-3.5">
        <div class="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-2.5">
          <div>
            <span class="text-[10px] font-extrabold uppercase tracking-wider text-blue-700 bg-blue-50 border border-blue-200 px-2 py-0.5 rounded-full">
              ${lang === 'id' ? 'Simulasi Interaktif Real-Time' : 'Real-Time Interactive Simulator'}
            </span>
            <h4 class="text-sm font-extrabold text-slate-900 mt-1">${meta.name[lang]}</h4>
          </div>
          <button id="${resetId}" class="px-3 py-1.5 rounded-lg text-xs font-bold bg-slate-100 hover:bg-slate-200 text-slate-700 border border-slate-200 transition-colors">
            ↺ ${lang === 'id' ? 'Reset' : 'Reset'}
          </button>
        </div>

        <div id="${controlsId}" class="p-3.5 rounded-xl bg-slate-50 border border-slate-200 space-y-3"></div>
        <div id="${outputId}" class="p-3.5 rounded-xl bg-blue-50/60 border border-blue-100 text-xs space-y-1.5 font-mono text-slate-800"></div>

        <div class="relative w-full h-64 bg-slate-50 rounded-xl p-2.5 border border-slate-200">
          <canvas id="${canvasId}"></canvas>
        </div>
      </div>
    `;

    const controlsEl = document.getElementById(controlsId);
    const outputEl = document.getElementById(outputId);
    const canvas = document.getElementById(canvasId);
    const resetBtn = document.getElementById(resetId);

    function markInteracted() {
      if (typeof onInteract === 'function') onInteract(activeId);
    }

    function initSpecific() {
      destroyChart(canvasId);
      const ctx = canvas.getContext('2d');

      if (activeId === 'mean-median') {
        controlsEl.innerHTML = `
          <div>
            <div class="flex justify-between text-xs font-semibold text-slate-700 mb-1">
              <span>${lang === 'id' ? 'Nilai Gaji Ekstrem / Outlier (Juta Rp)' : 'Extreme Outlier Salary ($k)'}</span>
              <span id="${uid}_v" class="text-blue-700 font-mono font-bold">100</span>
            </div>
            <input type="range" id="${uid}_s" min="5" max="250" step="5" value="100" class="w-full accent-blue-600 cursor-pointer">
            <p class="text-[11px] text-slate-500 mt-1">${lang === 'id' ? 'Data tetap: [4, 5, 6, 7] + 1 nilai yang Anda geser.' : 'Base values: [4, 5, 6, 7] + your adjusted point.'}</p>
          </div>`;
        const slider = document.getElementById(uid + '_s');
        const update = (isUser) => {
          const out = Number(slider.value);
          document.getElementById(uid + '_v').textContent = out;
          const arr = [4, 5, 6, 7, out].sort((a, b) => a - b);
          const mean = arr.reduce((a, b) => a + b, 0) / arr.length;
          const median = arr[2];
          outputEl.innerHTML = `
            <div><strong>Sorted Data:</strong> [${arr.join(', ')}]</div>
            <div><strong>Mean:</strong> <span class="text-rose-600 font-bold">${mean.toFixed(2)}</span> (${lang === 'id' ? 'tertarik oleh outlier' : 'pulled by extreme point'})</div>
            <div><strong>Median:</strong> <span class="text-emerald-700 font-bold">${median.toFixed(2)}</span> (${lang === 'id' ? 'stabil di tengah' : 'robust middle value'})</div>
          `;
          destroyChart(canvasId);
          chartRegistry[canvasId] = new Chart(ctx, {
            type: 'bar',
            data: {
              labels: arr.map((v, i) => `#${i + 1} (${v})`),
              datasets: [
                { label: lang === 'id' ? 'Nilai Data' : 'Data Point', data: arr, backgroundColor: arr.map((v) => v === out && out > 20 ? '#ef4444' : '#2563eb'), borderRadius: 6 },
                { label: `Mean (${mean.toFixed(1)})`, data: arr.map(() => mean), type: 'line', borderColor: '#f59e0b', borderDash: [5, 5], pointRadius: 0 },
                { label: `Median (${median})`, data: arr.map(() => median), type: 'line', borderColor: '#10b981', borderWidth: 2, pointRadius: 0 }
              ]
            },
            options: { responsive: true, maintainAspectRatio: false, scales: { y: { beginAtZero: true } } }
          });
          if (isUser) markInteracted();
        };
        slider.oninput = () => update(true);
        resetBtn.onclick = () => { slider.value = 100; update(false); };
        update(false);

      } else if (activeId === 'std-dev') {
        controlsEl.innerHTML = `
          <div>
            <div class="flex justify-between text-xs font-semibold text-slate-700 mb-1">
              <span>${lang === 'id' ? 'Tingkat Penyebaran Data (Spread Factor)' : 'Data Spread Factor'}</span>
              <span id="${uid}_v" class="text-blue-700 font-mono font-bold">15</span>
            </div>
            <input type="range" id="${uid}_s" min="1" max="45" step="1" value="15" class="w-full accent-blue-600 cursor-pointer">
          </div>`;
        const slider = document.getElementById(uid + '_s');
        const update = (isUser) => {
          const sp = Number(slider.value);
          document.getElementById(uid + '_v').textContent = sp;
          const arr = [50 - 2 * sp, 50 - sp, 50, 50 + sp, 50 + 2 * sp];
          const mean = 50;
          const variance = arr.reduce((acc, v) => acc + Math.pow(v - mean, 2), 0) / (arr.length - 1);
          const std = Math.sqrt(variance);
          outputEl.innerHTML = `
            <div><strong>Data:</strong> [${arr.join(', ')}] | <strong>Mean:</strong> 50.0</div>
            <div><strong>Sample Variance ($s^2$):</strong> ${variance.toFixed(2)}</div>
            <div><strong>Sample Std Dev ($s$):</strong> <span class="text-blue-700 font-bold">${std.toFixed(2)}</span> (${lang === 'id' ? 'makin besar = makin menyebar' : 'larger = wider spread'})</div>
          `;
          destroyChart(canvasId);
          chartRegistry[canvasId] = new Chart(ctx, {
            type: 'bar',
            data: {
              labels: ['P1', 'P2', 'P3 (Mean)', 'P4', 'P5'],
              datasets: [{ label: 'Values', data: arr, backgroundColor: '#0f172a', borderRadius: 6 }]
            },
            options: { responsive: true, maintainAspectRatio: false, scales: { y: { min: -50, max: 150 } } }
          });
          if (isUser) markInteracted();
        };
        slider.oninput = () => update(true);
        resetBtn.onclick = () => { slider.value = 15; update(false); };
        update(false);

      } else if (activeId === 'normal-dist') {
        controlsEl.innerHTML = `
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <div class="flex justify-between text-xs font-semibold text-slate-700 mb-1">
                <span>Mean (μ)</span><span id="${uid}_mv" class="text-blue-700 font-bold">0</span>
              </div>
              <input type="range" id="${uid}_m" min="-3" max="3" step="0.5" value="0" class="w-full accent-blue-600">
            </div>
            <div>
              <div class="flex justify-between text-xs font-semibold text-slate-700 mb-1">
                <span>Std Dev (σ)</span><span id="${uid}_sv" class="text-blue-700 font-bold">1.0</span>
              </div>
              <input type="range" id="${uid}_s" min="0.5" max="2.5" step="0.25" value="1" class="w-full accent-blue-600">
            </div>
          </div>`;
        const mEl = document.getElementById(uid + '_m');
        const sEl = document.getElementById(uid + '_s');
        const update = (isUser) => {
          const mu = Number(mEl.value);
          const sigma = Number(sEl.value);
          document.getElementById(uid + '_mv').textContent = mu.toFixed(1);
          document.getElementById(uid + '_sv').textContent = sigma.toFixed(2);
          const xs = [];
          const ys = [];
          for (let x = -6; x <= 6; x += 0.25) {
            xs.push(x.toFixed(1));
            const coef = 1 / (sigma * Math.sqrt(2 * Math.PI));
            const expTerm = Math.exp(-0.5 * Math.pow((x - mu) / sigma, 2));
            ys.push(Number((coef * expTerm).toFixed(4)));
          }
          outputEl.innerHTML = `
            <div><strong>68% Data:</strong> [${(mu - sigma).toFixed(2)}, ${(mu + sigma).toFixed(2)}]</div>
            <div><strong>95% Data:</strong> [${(mu - 2 * sigma).toFixed(2)}, ${(mu + 2 * sigma).toFixed(2)}]</div>
            <div>${lang === 'id' ? 'σ lebih kecil membuat kurva tinggi & sempit; σ besar membuat kurva landai.' : 'Smaller σ sharpens the peak; larger σ flattens the curve.'}</div>
          `;
          destroyChart(canvasId);
          chartRegistry[canvasId] = new Chart(ctx, {
            type: 'line',
            data: { labels: xs, datasets: [{ label: 'PDF f(x)', data: ys, borderColor: '#2563eb', backgroundColor: 'rgba(37,99,235,0.15)', fill: true, pointRadius: 0, tension: 0.3 }] },
            options: { responsive: true, maintainAspectRatio: false, scales: { y: { min: 0, max: 0.9 } } }
          });
          if (isUser) markInteracted();
        };
        mEl.oninput = () => update(true);
        sEl.oninput = () => update(true);
        resetBtn.onclick = () => { mEl.value = 0; sEl.value = 1; update(false); };
        update(false);

      } else if (activeId === 'histogram') {
        controlsEl.innerHTML = `
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <div class="flex justify-between text-xs font-semibold text-slate-700 mb-1">
                <span>${lang === 'id' ? 'Jumlah Bins' : 'Number of Bins'}</span><span id="${uid}_bv" class="text-blue-700 font-bold">6</span>
              </div>
              <input type="range" id="${uid}_b" min="3" max="12" step="1" value="6" class="w-full accent-blue-600">
            </div>
            <div>
              <div class="flex justify-between text-xs font-semibold text-slate-700 mb-1">
                <span>${lang === 'id' ? 'Kekuatan Skew Kanan' : 'Right-Skew Multiplier'}</span><span id="${uid}_kv" class="text-blue-700 font-bold">1.5</span>
              </div>
              <input type="range" id="${uid}_k" min="1.0" max="2.5" step="0.25" value="1.5" class="w-full accent-blue-600">
            </div>
          </div>`;
        const bEl = document.getElementById(uid + '_b');
        const kEl = document.getElementById(uid + '_k');
        const base = [10, 12, 14, 15, 16, 17, 18, 19, 20, 22, 23, 25, 28, 30, 34, 40, 48, 55, 70, 90];
        const update = (isUser) => {
          const bins = Number(bEl.value);
          const pwr = Number(kEl.value);
          document.getElementById(uid + '_bv').textContent = bins;
          document.getElementById(uid + '_kv').textContent = pwr.toFixed(2);
          const data = base.map((v) => Math.pow(v, pwr));
          const min = Math.min(...data), max = Math.max(...data);
          const width = (max - min) / bins || 1;
          const counts = new Array(bins).fill(0);
          const labels = [];
          for (let i = 0; i < bins; i++) {
            const lo = min + i * width;
            const hi = lo + width;
            labels.push(`${Math.round(lo)}-${Math.round(hi)}`);
          }
          data.forEach((v) => {
            const idx = Math.min(bins - 1, Math.floor((v - min) / width));
            counts[idx]++;
          });
          const mean = data.reduce((a, b) => a + b, 0) / data.length;
          const sorted = [...data].sort((a, b) => a - b);
          const med = (sorted[9] + sorted[10]) / 2;
          outputEl.innerHTML = `
            <div><strong>Bins:</strong> ${bins} | <strong>Mean:</strong> ${mean.toFixed(1)} vs <strong>Median:</strong> ${med.toFixed(1)}</div>
            <div><strong>Shape:</strong> ${mean > med * 1.1 ? 'Right-Skewed (Mean > Median)' : 'Near Symmetric'}</div>
          `;
          destroyChart(canvasId);
          chartRegistry[canvasId] = new Chart(ctx, {
            type: 'bar',
            data: { labels, datasets: [{ label: 'Frequency', data: counts, backgroundColor: '#2563eb', borderRadius: 4 }] },
            options: { responsive: true, maintainAspectRatio: false, scales: { y: { beginAtZero: true } } }
          });
          if (isUser) markInteracted();
        };
        bEl.oninput = () => update(true);
        kEl.oninput = () => update(true);
        resetBtn.onclick = () => { bEl.value = 6; kEl.value = 1.5; update(false); };
        update(false);

      } else if (activeId === 'iqr') {
        controlsEl.innerHTML = `
          <div>
            <div class="flex justify-between text-xs font-semibold text-slate-700 mb-1">
              <span>${lang === 'id' ? 'Nilai Data Uji (Test Point)' : 'Test Data Point'}</span>
              <span id="${uid}_v" class="text-blue-700 font-bold">45</span>
            </div>
            <input type="range" id="${uid}_s" min="0" max="100" step="1" value="45" class="w-full accent-blue-600 cursor-pointer">
            <p class="text-[11px] text-slate-500 mt-1">Dataset dasar: [10, 12, 14, 15, 16, 18, 19, 21] (Q1=13.5, Q3=19.5)</p>
          </div>`;
        const slider = document.getElementById(uid + '_s');
        const update = (isUser) => {
          const val = Number(slider.value);
          document.getElementById(uid + '_v').textContent = val;
          const q1 = 13.5, q3 = 19.5, iqr = q3 - q1;
          const low = q1 - 1.5 * iqr;
          const high = q3 + 1.5 * iqr;
          const isOut = val < low || val > high;
          outputEl.innerHTML = `
            <div><strong>IQR:</strong> ${q3} - ${q1} = ${iqr} | <strong>Fences:</strong> [${low.toFixed(1)}, ${high.toFixed(1)}]</div>
            <div class="font-bold ${isOut ? 'text-rose-600' : 'text-emerald-700'}">
              ${isOut ? `⚠️ ${val} IS AN OUTLIER (outside [${low.toFixed(1)}, ${high.toFixed(1)}])` : `✅ ${val} IS NORMAL (within fences)`}
            </div>
          `;
          destroyChart(canvasId);
          chartRegistry[canvasId] = new Chart(ctx, {
            type: 'bar',
            data: {
              labels: [`Lower (${low})`, 'Q1 (13.5)', 'Q3 (19.5)', `Upper (${high})`, `Test (${val})`],
              datasets: [{ data: [low, q1, q3, high, val], backgroundColor: ['#94a3b8', '#3b82f6', '#3b82f6', '#94a3b8', isOut ? '#ef4444' : '#10b981'], borderRadius: 6 }]
            },
            options: { responsive: true, maintainAspectRatio: false, plugins: { legend: { display: false } }, scales: { y: { min: 0, max: 100 } } }
          });
          if (isUser) markInteracted();
        };
        slider.oninput = () => update(true);
        resetBtn.onclick = () => { slider.value = 45; update(false); };
        update(false);

      } else if (activeId === 'zscore') {
        controlsEl.innerHTML = `
          <div class="grid grid-cols-3 gap-2">
            <div>
              <label class="text-[11px] font-bold text-slate-700">Value (X)</label>
              <input type="number" id="${uid}_x" value="95" class="w-full bg-white border border-slate-300 rounded-lg px-2 py-1 text-xs">
            </div>
            <div>
              <label class="text-[11px] font-bold text-slate-700">Mean (μ)</label>
              <input type="number" id="${uid}_m" value="70" class="w-full bg-white border border-slate-300 rounded-lg px-2 py-1 text-xs">
            </div>
            <div>
              <label class="text-[11px] font-bold text-slate-700">Std Dev (σ)</label>
              <input type="number" id="${uid}_sd" value="10" min="1" class="w-full bg-white border border-slate-300 rounded-lg px-2 py-1 text-xs">
            </div>
          </div>`;
        const xEl = document.getElementById(uid + '_x');
        const mEl = document.getElementById(uid + '_m');
        const sdEl = document.getElementById(uid + '_sd');
        const update = (isUser) => {
          const x = Number(xEl.value) || 0;
          const mu = Number(mEl.value) || 0;
          const sd = Math.max(0.1, Number(sdEl.value) || 1);
          const z = (x - mu) / sd;
          const flag = Math.abs(z) > 3;
          outputEl.innerHTML = `
            <div><strong>Formula:</strong> Z = (${x} - ${mu}) / ${sd} = <span class="text-blue-700 font-bold">${z.toFixed(2)}</span></div>
            <div class="${flag ? 'text-rose-600 font-bold' : 'text-emerald-700 font-bold'}">
              ${flag ? '⚠️ |Z| > 3: Extreme Outlier!' : `✅ Within ${Math.abs(z).toFixed(2)} standard deviations of mean.`}
            </div>
          `;
          destroyChart(canvasId);
          chartRegistry[canvasId] = new Chart(ctx, {
            type: 'bar',
            data: {
              labels: ['-3σ', 'Mean (0σ)', '+3σ', 'Your Z'],
              datasets: [{ data: [-3, 0, 3, z], backgroundColor: ['#94a3b8', '#0f172a', '#94a3b8', flag ? '#ef4444' : '#2563eb'], borderRadius: 6 }]
            },
            options: { responsive: true, maintainAspectRatio: false, plugins: { legend: { display: false } } }
          });
          if (isUser) markInteracted();
        };
        [xEl, mEl, sdEl].forEach((el) => { el.oninput = () => update(true); });
        resetBtn.onclick = () => { xEl.value = 95; mEl.value = 70; sdEl.value = 10; update(false); };
        update(false);

      } else if (activeId === 'correlation') {
        controlsEl.innerHTML = `
          <div>
            <div class="flex justify-between text-xs font-semibold text-slate-700 mb-1">
              <span>${lang === 'id' ? 'Target Korelasi (Slope & Noise)' : 'Target Correlation Strength'}</span>
              <span id="${uid}_v" class="text-blue-700 font-bold">0.85</span>
            </div>
            <input type="range" id="${uid}_s" min="-1" max="1" step="0.1" value="0.9" class="w-full accent-blue-600">
          </div>`;
        const slider = document.getElementById(uid + '_s');
        const fixedOffsets = [-0.4, 0.3, -0.2, 0.5, -0.1, 0.2, -0.5, 0.4, 0.1, -0.3, 0.25, -0.15, 0.35, -0.25, 0.05, -0.45, 0.2, -0.1, 0.3, -0.2];
        const update = (isUser) => {
          const targetR = Number(slider.value);
          const xs = Array.from({ length: 20 }, (_, i) => i + 1);
          const ys = xs.map((x, idx) => targetR * x * 3 + (1 - Math.abs(targetR)) * 30 * fixedOffsets[idx] + 35);
          const mx = xs.reduce((a, b) => a + b, 0) / xs.length;
          const my = ys.reduce((a, b) => a + b, 0) / ys.length;
          let num = 0, dx2 = 0, dy2 = 0;
          for (let i = 0; i < xs.length; i++) {
            num += (xs[i] - mx) * (ys[i] - my);
            dx2 += Math.pow(xs[i] - mx, 2);
            dy2 += Math.pow(ys[i] - my, 2);
          }
          const actualR = (dx2 * dy2) > 0 ? num / Math.sqrt(dx2 * dy2) : 0;
          document.getElementById(uid + '_v').textContent = actualR.toFixed(2);
          outputEl.innerHTML = `
            <div><strong>Actual Pearson r:</strong> <span class="text-blue-700 font-bold">${actualR.toFixed(3)}</span></div>
            <div>${Math.abs(actualR) > 0.7 ? (actualR > 0 ? 'Strong Positive Correlation' : 'Strong Negative Correlation') : Math.abs(actualR) > 0.3 ? 'Moderate Correlation' : 'Weak / No Linear Correlation'}</div>
          `;
          destroyChart(canvasId);
          chartRegistry[canvasId] = new Chart(ctx, {
            type: 'scatter',
            data: { datasets: [{ label: 'X vs Y', data: xs.map((x, i) => ({ x, y: ys[i] })), backgroundColor: '#2563eb', pointRadius: 5 }] },
            options: { responsive: true, maintainAspectRatio: false, plugins: { legend: { display: false } } }
          });
          if (isUser) markInteracted();
        };
        slider.oninput = () => update(true);
        resetBtn.onclick = () => { slider.value = 0.9; update(false); };
        update(false);

      } else if (activeId === 'linear-regression') {
        controlsEl.innerHTML = `
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <div class="flex justify-between text-xs font-semibold text-slate-700 mb-1">
                <span>Slope (Weight w)</span><span id="${uid}_wv" class="text-blue-700 font-bold">5.0</span>
              </div>
              <input type="range" id="${uid}_w" min="1" max="10" step="0.5" value="5.0" class="w-full accent-blue-600">
            </div>
            <div>
              <div class="flex justify-between text-xs font-semibold text-slate-700 mb-1">
                <span>Intercept (Bias b)</span><span id="${uid}_bv" class="text-blue-700 font-bold">10</span>
              </div>
              <input type="range" id="${uid}_b" min="-60" max="80" step="5" value="10" class="w-full accent-blue-600">
            </div>
          </div>`;
        const wEl = document.getElementById(uid + '_w');
        const bEl = document.getElementById(uid + '_b');
        const pts = [{ x: 50, y: 260 }, { x: 70, y: 360 }, { x: 90, y: 470 }, { x: 110, y: 555 }, { x: 130, y: 675 }];
        const update = (isUser) => {
          const w = Number(wEl.value), b = Number(bEl.value);
          document.getElementById(uid + '_wv').textContent = w.toFixed(1);
          document.getElementById(uid + '_bv').textContent = b;
          const sqErr = pts.reduce((acc, p) => acc + Math.pow(p.y - (w * p.x + b), 2), 0);
          const absErr = pts.reduce((acc, p) => acc + Math.abs(p.y - (w * p.x + b)), 0);
          const mse = sqErr / pts.length;
          const rmse = Math.sqrt(mse);
          const mae = absErr / pts.length;
          outputEl.innerHTML = `
            <div><strong>Equation:</strong> ŷ = ${w.toFixed(1)}x + (${b})</div>
            <div><strong>MAE:</strong> ${mae.toFixed(1)} | <strong>RMSE:</strong> <span class="text-rose-600 font-bold">${rmse.toFixed(1)}</span> | <strong>MSE:</strong> ${mse.toFixed(1)}</div>
            <div>${lang === 'id' ? 'Coba geser w dan b sampai RMSE sekecil mungkin (~12)!' : 'Adjust w and b to minimize RMSE (~12)!'}</div>
          `;
          destroyChart(canvasId);
          chartRegistry[canvasId] = new Chart(ctx, {
            type: 'scatter',
            data: {
              datasets: [
                { label: 'Actual Houses', data: pts, backgroundColor: '#0f172a', pointRadius: 6 },
                { label: 'Model Line', data: [{ x: 40, y: w * 40 + b }, { x: 140, y: w * 140 + b }], type: 'line', borderColor: '#2563eb', borderWidth: 2.5, pointRadius: 0 }
              ]
            },
            options: { responsive: true, maintainAspectRatio: false, scales: { x: { min: 40, max: 140 }, y: { min: 150, max: 800 } } }
          });
          if (isUser) markInteracted();
        };
        wEl.oninput = () => update(true);
        bEl.oninput = () => update(true);
        resetBtn.onclick = () => { wEl.value = 5.0; bEl.value = 10; update(false); };
        update(false);

      } else if (activeId === 'traintest') {
        controlsEl.innerHTML = `
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <div class="flex justify-between text-xs font-semibold text-slate-700 mb-1">
                <span>Total Rows</span><span id="${uid}_nv" class="text-blue-700 font-bold">1000</span>
              </div>
              <input type="range" id="${uid}_n" min="100" max="5000" step="100" value="1000" class="w-full accent-blue-600">
            </div>
            <div>
              <div class="flex justify-between text-xs font-semibold text-slate-700 mb-1">
                <span>Train %</span><span id="${uid}_rv" class="text-blue-700 font-bold">80%</span>
              </div>
              <input type="range" id="${uid}_r" min="50" max="90" step="5" value="80" class="w-full accent-blue-600">
            </div>
          </div>`;
        const nEl = document.getElementById(uid + '_n'), rEl = document.getElementById(uid + '_r');
        const update = (isUser) => {
          const total = Number(nEl.value), trainPct = Number(rEl.value), testPct = 100 - trainPct;
          document.getElementById(uid + '_nv').textContent = total;
          document.getElementById(uid + '_rv').textContent = trainPct + '%';
          const trainN = Math.round(total * trainPct / 100), testN = total - trainN;
          outputEl.innerHTML = `
            <div><strong>Train Rows:</strong> ${trainN} (${trainPct}%) | <strong>Test Rows:</strong> ${testN} (${testPct}%)</div>
            <div>${lang === 'id' ? 'Aturan Anti-Leakage: fit scaler hanya di ' + trainN + ' baris Train!' : 'Anti-leakage: fit preprocessors only on the ' + trainN + ' Train rows!'}</div>
          `;
          destroyChart(canvasId);
          chartRegistry[canvasId] = new Chart(ctx, {
            type: 'doughnut',
            data: { labels: [`Train (${trainN})`, `Test (${testN})`], datasets: [{ data: [trainN, testN], backgroundColor: ['#0f172a', '#2563eb'] }] },
            options: { responsive: true, maintainAspectRatio: false }
          });
          if (isUser) markInteracted();
        };
        nEl.oninput = () => update(true);
        rEl.oninput = () => update(true);
        resetBtn.onclick = () => { nEl.value = 1000; rEl.value = 80; update(false); };
        update(false);

      } else if (activeId === 'scaling') {
        controlsEl.innerHTML = `
          <div>
            <div class="flex justify-between text-xs font-semibold text-slate-700 mb-1">
              <span>${lang === 'id' ? 'Nilai Mentah X (Rentang Train: [10..50], Mean=25, Std=12)' : 'Raw Value X (Train Range [10..50], Mean=25, Std=12)'}</span>
              <span id="${uid}_v" class="text-blue-700 font-bold">35</span>
            </div>
            <input type="range" id="${uid}_s" min="5" max="60" step="1" value="35" class="w-full accent-blue-600">
          </div>`;
        const slider = document.getElementById(uid + '_s');
        const update = (isUser) => {
          const x = Number(slider.value);
          document.getElementById(uid + '_v').textContent = x;
          const minmax = (x - 10) / (50 - 10);
          const z = (x - 25) / 12;
          outputEl.innerHTML = `
            <div><strong>MinMaxScaler:</strong> (${x} - 10) / (50 - 10) = <span class="text-emerald-700 font-bold">${minmax.toFixed(3)}</span></div>
            <div><strong>StandardScaler:</strong> (${x} - 25) / 12 = <span class="text-blue-700 font-bold">${z.toFixed(3)}</span></div>
          `;
          destroyChart(canvasId);
          chartRegistry[canvasId] = new Chart(ctx, {
            type: 'bar',
            data: { labels: ['MinMax (0..1)', 'Standard Z-Score'], datasets: [{ data: [minmax, z], backgroundColor: ['#10b981', '#2563eb'], borderRadius: 6 }] },
            options: { responsive: true, maintainAspectRatio: false, plugins: { legend: { display: false } } }
          });
          if (isUser) markInteracted();
        };
        slider.oninput = () => update(true);
        resetBtn.onclick = () => { slider.value = 35; update(false); };
        update(false);

      } else if (activeId === 'kmeans') {
        controlsEl.innerHTML = `
          <div>
            <div class="flex justify-between text-xs font-semibold text-slate-700 mb-1">
              <span>${lang === 'id' ? 'Jumlah Klaster (K)' : 'Number of Clusters (K)'}</span>
              <span id="${uid}_v" class="text-blue-700 font-bold">3</span>
            </div>
            <input type="range" id="${uid}_s" min="2" max="4" step="1" value="3" class="w-full accent-blue-600">
          </div>`;
        const slider = document.getElementById(uid + '_s');
        const pts = [
          { x: 15, y: 20 }, { x: 18, y: 25 }, { x: 22, y: 18 }, { x: 14, y: 28 },
          { x: 50, y: 55 }, { x: 54, y: 50 }, { x: 48, y: 48 }, { x: 55, y: 58 },
          { x: 82, y: 80 }, { x: 85, y: 85 }, { x: 78, y: 75 }, { x: 88, y: 82 },
          { x: 82, y: 20 }, { x: 86, y: 25 }, { x: 78, y: 18 }, { x: 85, y: 15 }
        ];
        function runKMeans(points, k) {
          let centroids = points.slice(0, k).map((p) => ({ x: p.x, y: p.y }));
          let assigns = new Array(points.length).fill(0);
          for (let iter = 0; iter < 8; iter++) {
            assigns = points.map((p) => {
              let best = 0, bestD = Infinity;
              centroids.forEach((c, idx) => {
                const d = Math.pow(p.x - c.x, 2) + Math.pow(p.y - c.y, 2);
                if (d < bestD) { bestD = d; best = idx; }
              });
              return best;
            });
            centroids = centroids.map((_, ci) => {
              const members = points.filter((__, pi) => assigns[pi] === ci);
              if (members.length === 0) return centroids[ci];
              return {
                x: members.reduce((a, b) => a + b.x, 0) / members.length,
                y: members.reduce((a, b) => a + b.y, 0) / members.length
              };
            });
          }
          const inertia = points.reduce((sum, p, i) => sum + Math.pow(p.x - centroids[assigns[i]].x, 2) + Math.pow(p.y - centroids[assigns[i]].y, 2), 0);
          return { centroids, assigns, inertia };
        }
        const update = (isUser) => {
          const k = Number(slider.value);
          document.getElementById(uid + '_v').textContent = k;
          const res = runKMeans(pts, k);
          outputEl.innerHTML = `
            <div><strong>Clusters K = ${k}</strong> | <strong>Real Inertia (SSE):</strong> <span class="text-blue-700 font-bold">${res.inertia.toFixed(1)}</span></div>
            <div>${lang === 'id' ? 'Perhatikan bagaimana Inertia turun drastis hingga titik siku optimal (K=4).' : 'Watch Inertia drop until the optimal Elbow at K=4.'}</div>
          `;
          const colors = ['#2563eb', '#10b981', '#f59e0b', '#7c3aed'];
          const datasets = res.centroids.map((c, ci) => ({
            label: `Cluster ${ci + 1}`,
            data: pts.filter((_, pi) => res.assigns[pi] === ci),
            backgroundColor: colors[ci],
            pointRadius: 6
          }));
          datasets.push({
            label: 'Centroids',
            data: res.centroids,
            backgroundColor: '#ef4444',
            pointStyle: 'triangle',
            pointRadius: 10
          });
          destroyChart(canvasId);
          chartRegistry[canvasId] = new Chart(ctx, {
            type: 'scatter',
            data: { datasets },
            options: { responsive: true, maintainAspectRatio: false, scales: { x: { min: 0, max: 100 }, y: { min: 0, max: 100 } } }
          });
          if (isUser) markInteracted();
        };
        slider.oninput = () => update(true);
        resetBtn.onclick = () => { slider.value = 3; update(false); };
        update(false);

      } else if (activeId === 'confmatrix') {
        controlsEl.innerHTML = `
          <div class="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs">
            <div><label class="font-bold text-emerald-700">TP</label><input type="number" id="${uid}_tp" value="40" min="0" class="w-full bg-white border border-slate-300 rounded px-2 py-1"></div>
            <div><label class="font-bold text-rose-600">FP</label><input type="number" id="${uid}_fp" value="10" min="0" class="w-full bg-white border border-slate-300 rounded px-2 py-1"></div>
            <div><label class="font-bold text-rose-600">FN</label><input type="number" id="${uid}_fn" value="5" min="0" class="w-full bg-white border border-slate-300 rounded px-2 py-1"></div>
            <div><label class="font-bold text-emerald-700">TN</label><input type="number" id="${uid}_tn" value="45" min="0" class="w-full bg-white border border-slate-300 rounded px-2 py-1"></div>
          </div>`;
        const tpE = document.getElementById(uid + '_tp'), fpE = document.getElementById(uid + '_fp'), fnE = document.getElementById(uid + '_fn'), tnE = document.getElementById(uid + '_tn');
        const update = (isUser) => {
          const tp = Math.max(0, Number(tpE.value) || 0), fp = Math.max(0, Number(fpE.value) || 0), fn = Math.max(0, Number(fnE.value) || 0), tn = Math.max(0, Number(tnE.value) || 0);
          const tot = tp + fp + fn + tn;
          const acc = tot ? (tp + tn) / tot : 0;
          const prec = (tp + fp) ? tp / (tp + fp) : 0;
          const rec = (tp + fn) ? tp / (tp + fn) : 0;
          const f1 = (prec + rec) ? (2 * prec * rec) / (prec + rec) : 0;
          outputEl.innerHTML = `
            <div><strong>Accuracy:</strong> ${(acc * 100).toFixed(1)}% | <strong>Precision:</strong> ${(prec * 100).toFixed(1)}%</div>
            <div><strong>Recall:</strong> ${(rec * 100).toFixed(1)}% | <strong>F1-Score:</strong> <span class="text-emerald-700 font-bold">${(f1 * 100).toFixed(1)}%</span></div>
          `;
          destroyChart(canvasId);
          chartRegistry[canvasId] = new Chart(ctx, {
            type: 'bar',
            data: { labels: ['Accuracy', 'Precision', 'Recall', 'F1-Score'], datasets: [{ data: [acc * 100, prec * 100, rec * 100, f1 * 100], backgroundColor: ['#64748b', '#f59e0b', '#2563eb', '#10b981'], borderRadius: 6 }] },
            options: { responsive: true, maintainAspectRatio: false, plugins: { legend: { display: false } }, scales: { y: { min: 0, max: 100 } } }
          });
          if (isUser) markInteracted();
        };
        [tpE, fpE, fnE, tnE].forEach((e) => { e.oninput = () => update(true); });
        resetBtn.onclick = () => { tpE.value = 40; fpE.value = 10; fnE.value = 5; tnE.value = 45; update(false); };
        update(false);

      } else if (activeId === 'logistic') {
        controlsEl.innerHTML = `
          <div>
            <div class="flex justify-between text-xs font-semibold text-slate-700 mb-1">
              <span>Linear Score (z = wx + b)</span><span id="${uid}_v" class="text-blue-700 font-bold">1.2</span>
            </div>
            <input type="range" id="${uid}_s" min="-5" max="5" step="0.2" value="1.2" class="w-full accent-blue-600">
          </div>`;
        const slider = document.getElementById(uid + '_s');
        const update = (isUser) => {
          const z = Number(slider.value);
          document.getElementById(uid + '_v').textContent = z.toFixed(1);
          const prob = 1 / (1 + Math.exp(-z));
          const curve = [];
          for (let x = -5; x <= 5; x += 0.5) curve.push({ x, y: 1 / (1 + Math.exp(-x)) });
          outputEl.innerHTML = `
            <div><strong>Sigmoid P(y=1):</strong> <span class="text-blue-700 font-bold">${(prob * 100).toFixed(1)}%</span></div>
            <div><strong>Class (Threshold 0.5):</strong> ${prob >= 0.5 ? '✅ Class 1 (Positive)' : '❌ Class 0 (Negative)'}</div>
          `;
          destroyChart(canvasId);
          chartRegistry[canvasId] = new Chart(ctx, {
            type: 'scatter',
            data: {
              datasets: [
                { label: 'Sigmoid', data: curve, showLine: true, borderColor: '#2563eb', pointRadius: 0 },
                { label: 'Current z', data: [{ x: z, y: prob }], backgroundColor: prob >= 0.5 ? '#10b981' : '#ef4444', pointRadius: 7 }
              ]
            },
            options: { responsive: true, maintainAspectRatio: false, scales: { x: { min: -5, max: 5 }, y: { min: 0, max: 1 } } }
          });
          if (isUser) markInteracted();
        };
        slider.oninput = () => update(true);
        resetBtn.onclick = () => { slider.value = 1.2; update(false); };
        update(false);

      } else if (activeId === 'gini') {
        controlsEl.innerHTML = `
          <div>
            <div class="flex justify-between text-xs font-semibold text-slate-700 mb-1">
              <span>Class 1 Ratio (%)</span><span id="${uid}_v" class="text-blue-700 font-bold">50%</span>
            </div>
            <input type="range" id="${uid}_s" min="0" max="100" step="5" value="50" class="w-full accent-blue-600">
          </div>`;
        const slider = document.getElementById(uid + '_s');
        const update = (isUser) => {
          const p1 = Number(slider.value) / 100, p0 = 1 - p1;
          document.getElementById(uid + '_v').textContent = Math.round(p1 * 100) + '%';
          const gini = 1 - (p0 * p0 + p1 * p1);
          outputEl.innerHTML = `
            <div><strong>Gini = 1 - (${p0.toFixed(2)}² + ${p1.toFixed(2)}²) =</strong> <span class="text-blue-700 font-bold">${gini.toFixed(3)}</span></div>
            <div>${gini === 0 ? '✨ Pure Node (0.0)' : gini >= 0.49 ? '⚠️ Maximum Impurity (50/50 split)' : 'Partially pure split'}</div>
          `;
          destroyChart(canvasId);
          chartRegistry[canvasId] = new Chart(ctx, {
            type: 'doughnut',
            data: { labels: ['Class 0', 'Class 1'], datasets: [{ data: [p0 * 100, p1 * 100], backgroundColor: ['#64748b', '#2563eb'] }] },
            options: { responsive: true, maintainAspectRatio: false }
          });
          if (isUser) markInteracted();
        };
        slider.oninput = () => update(true);
        resetBtn.onclick = () => { slider.value = 50; update(false); };
        update(false);

      } else {
        // Unified handling for remaining specialized simulators: overfitting, encoding, forest, boosting, pca, timeseries, perceptron
        if (activeId === 'perceptron') {
          controlsEl.innerHTML = `
            <div class="grid grid-cols-3 gap-2 text-xs">
              <div><label class="font-bold">x</label><input type="range" id="${uid}_x" min="-3" max="3" step="0.5" value="2" class="w-full accent-blue-600"></div>
              <div><label class="font-bold">w</label><input type="range" id="${uid}_w" min="-3" max="3" step="0.5" value="1.5" class="w-full accent-blue-600"></div>
              <div><label class="font-bold">b</label><input type="range" id="${uid}_b" min="-3" max="3" step="0.5" value="-1" class="w-full accent-blue-600"></div>
            </div>`;
          const xE = document.getElementById(uid + '_x'), wE = document.getElementById(uid + '_w'), bE = document.getElementById(uid + '_b');
          const update = (isUser) => {
            const x = Number(xE.value), w = Number(wE.value), b = Number(bE.value);
            const z = w * x + b, relu = Math.max(0, z), sig = 1 / (1 + Math.exp(-z));
            outputEl.innerHTML = `<div>z = (${w} × ${x}) + (${b}) = <strong>${z.toFixed(2)}</strong> | ReLU: <strong class="text-emerald-700">${relu.toFixed(2)}</strong> | Sigmoid: <strong class="text-blue-700">${sig.toFixed(3)}</strong></div>`;
            destroyChart(canvasId);
            chartRegistry[canvasId] = new Chart(ctx, {
              type: 'bar',
              data: { labels: ['Linear z', 'ReLU(z)', 'Sigmoid(z)'], datasets: [{ data: [z, relu, sig], backgroundColor: ['#64748b', '#10b981', '#2563eb'], borderRadius: 6 }] },
              options: { responsive: true, maintainAspectRatio: false, plugins: { legend: { display: false } } }
            });
            if (isUser) markInteracted();
          };
          [xE, wE, bE].forEach((e) => { e.oninput = () => update(true); });
          resetBtn.onclick = () => { xE.value = 2; wE.value = 1.5; bE.value = -1; update(false); };
          update(false);
        } else if (activeId === 'overfitting') {
          controlsEl.innerHTML = `
            <div>
              <div class="flex justify-between text-xs font-semibold mb-1"><span>Polynomial Degree (Complexity)</span><span id="${uid}_v" class="text-blue-700 font-bold">2</span></div>
              <input type="range" id="${uid}_s" min="1" max="10" step="1" value="2" class="w-full accent-blue-600">
            </div>`;
          const sE = document.getElementById(uid + '_s');
          const update = (isUser) => {
            const deg = Number(sE.value);
            document.getElementById(uid + '_v').textContent = deg;
            const trainErr = Math.max(0.5, 35 / Math.pow(deg, 1.2));
            const testErr = deg === 1 ? 38 : deg <= 3 ? 8 + (deg - 2) * 2 : 8 + Math.pow(deg - 2, 1.8) * 3;
            const status = deg === 1 ? 'Underfitting (High Bias)' : deg <= 3 ? 'Good Fit (Balanced)' : 'Overfitting (High Variance)';
            outputEl.innerHTML = `<div><strong>State:</strong> ${status} | Train Error: ${trainErr.toFixed(1)} | Test Error: <strong class="text-rose-600">${testErr.toFixed(1)}</strong></div>`;
            destroyChart(canvasId);
            chartRegistry[canvasId] = new Chart(ctx, {
              type: 'bar',
              data: { labels: ['Train Error', 'Test Error'], datasets: [{ data: [trainErr, testErr], backgroundColor: ['#2563eb', '#ef4444'], borderRadius: 6 }] },
              options: { responsive: true, maintainAspectRatio: false, plugins: { legend: { display: false } }, scales: { y: { min: 0, max: 100 } } }
            });
            if (isUser) markInteracted();
          };
          sE.oninput = () => update(true);
          resetBtn.onclick = () => { sE.value = 2; update(false); };
          update(false);
        } else if (activeId === 'timeseries') {
          controlsEl.innerHTML = `
            <div>
              <div class="flex justify-between text-xs font-semibold mb-1"><span>Moving Average Window (k months)</span><span id="${uid}_v" class="text-blue-700 font-bold">3</span></div>
              <input type="range" id="${uid}_s" min="2" max="6" step="1" value="3" class="w-full accent-blue-600">
            </div>`;
          const sE = document.getElementById(uid + '_s');
          const rawSales = [120, 125, 135, 132, 145, 155, 150, 162, 170, 185, 210, 245];
          const update = (isUser) => {
            const k = Number(sE.value);
            document.getElementById(uid + '_v').textContent = k;
            const ma = rawSales.map((_, idx) => {
              if (idx < k - 1) return null;
              const slice = rawSales.slice(idx - k + 1, idx + 1);
              return slice.reduce((a, b) => a + b, 0) / k;
            });
            outputEl.innerHTML = `<div><strong>Latest ${k}-Month Moving Avg:</strong> <span class="text-emerald-700 font-bold">${ma[ma.length - 1].toFixed(1)}</span> (actual Dec: 245)</div>`;
            destroyChart(canvasId);
            chartRegistry[canvasId] = new Chart(ctx, {
              type: 'line',
              data: {
                labels: rawSales.map((_, i) => `M${i + 1}`),
                datasets: [
                  { label: 'Actual Sales', data: rawSales, borderColor: '#0f172a', tension: 0.2 },
                  { label: `${k}-Mo Moving Avg`, data: ma, borderColor: '#10b981', borderDash: [4, 4], tension: 0.2 }
                ]
              },
              options: { responsive: true, maintainAspectRatio: false }
            });
            if (isUser) markInteracted();
          };
          sE.oninput = () => update(true);
          resetBtn.onclick = () => { sE.value = 3; update(false); };
          update(false);
        } else {
          // encoding, forest, boosting, pca interactive visualizers
          controlsEl.innerHTML = `
            <div>
              <div class="flex justify-between text-xs font-semibold mb-1"><span>${lang === 'id' ? 'Parameter Kontrol' : 'Control Parameter'}</span><span id="${uid}_v" class="text-blue-700 font-bold">2</span></div>
              <input type="range" id="${uid}_s" min="1" max="5" step="1" value="2" class="w-full accent-blue-600">
            </div>`;
          const sE = document.getElementById(uid + '_s');
          const update = (isUser) => {
            const val = Number(sE.value);
            document.getElementById(uid + '_v').textContent = val;
            let labels = ['C1', 'C2', 'C3'], data = [60, 30, 10], title = 'Simulation';
            if (activeId === 'pca') {
              const cum = Math.min(100, val === 1 ? 65 : val === 2 ? 88 : val === 3 ? 96 : val === 4 ? 99 : 100);
              labels = ['PC1', 'PC2', 'PC3', 'PC4', 'PC5'].slice(0, val);
              data = [65, 23, 8, 3, 1].slice(0, val);
              title = `Retained Variance: ${cum}%`;
              outputEl.innerHTML = `<div><strong>Components Kept:</strong> ${val} | <strong>Total Retained Variance:</strong> <span class="text-blue-700 font-bold">${cum}%</span></div>`;
            } else if (activeId === 'boosting') {
              const lr = val * 0.08;
              labels = ['Tree 1', 'Tree 2', 'Tree 3', 'Tree 4', 'Tree 5'];
              data = [100, 100 * (1 - lr), 100 * Math.pow(1 - lr, 2), 100 * Math.pow(1 - lr, 3), 100 * Math.pow(1 - lr, 4)];
              outputEl.innerHTML = `<div><strong>Learning Rate:</strong> ${lr.toFixed(2)} | <strong>Residual Loss after 5 Trees:</strong> <span class="text-emerald-700 font-bold">${data[4].toFixed(1)}</span></div>`;
            } else if (activeId === 'forest') {
              const nTrees = val * 25;
              const varRed = 100 / Math.sqrt(nTrees);
              labels = ['1 Tree', '10 Trees', `${nTrees} Trees`];
              data = [100, 31.6, varRed];
              outputEl.innerHTML = `<div><strong>n_estimators:</strong> ${nTrees} | <strong>Relative Ensemble Variance:</strong> <span class="text-emerald-700 font-bold">${varRed.toFixed(1)}%</span></div>`;
            } else {
              const cities = ['Bandung', 'Jakarta', 'Surabaya', 'Medan', 'Bali'];
              const chosen = cities[val - 1];
              labels = cities;
              data = cities.map((c) => c === chosen ? 1 : 0);
              outputEl.innerHTML = `<div><strong>Selected Category:</strong> ${chosen} &rarr; <strong>One-Hot Vector:</strong> [${data.join(', ')}]</div>`;
            }
            destroyChart(canvasId);
            chartRegistry[canvasId] = new Chart(ctx, {
              type: activeId === 'boosting' ? 'line' : 'bar',
              data: { labels, datasets: [{ label: title, data, backgroundColor: '#2563eb', borderColor: '#2563eb', borderRadius: 6 }] },
              options: { responsive: true, maintainAspectRatio: false, plugins: { legend: { display: false } } }
            });
            if (isUser) markInteracted();
          };
          sE.oninput = () => update(true);
          resetBtn.onclick = () => { sE.value = 2; update(false); };
          update(false);
        }
      }
    }

    initSpecific();
  }

  global.SimulatorsComponent = {
    SIMULATOR_CATALOG,
    renderSimulator
  };
})(window);

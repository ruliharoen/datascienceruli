/**
 * DS Pocket — Settings & Persistence Verification Component
 */
(function (global) {
  async function render(container, ctx) {
    const { lang, fontSize, onSetLanguage, onSetFontSize, onRefreshState } = ctx;
    const t = (idTxt, enTxt) => (lang === 'id' ? idTxt : enTxt);
    const persistInfo = await StorageService.verifyPersistence();

    container.innerHTML = `
      <div class="max-w-3xl space-y-4">
        <div class="bg-white rounded-2xl border border-slate-200 p-5 shadow-xs space-y-4">
          <h2 class="text-lg font-extrabold text-slate-900">⚙️ ${t('Pengaturan Platform', 'Platform Settings')}</h2>

          <!-- Language -->
          <div class="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-slate-100">
            <div>
              <div class="text-xs font-extrabold text-slate-900">${t('Bahasa Materi & Antarmuka', 'Interface & Curriculum Language')}</div>
              <div class="text-[11px] text-slate-500">${t('Penjelasan dalam Bahasa Indonesia dengan istilah teknis bahasa Inggris.', 'Switch seamlessly between Indonesian and English explanations.')}</div>
            </div>
            <div class="flex bg-slate-100 p-1 rounded-xl border border-slate-200 gap-1">
              <button id="set-lang-id" class="px-3 py-1.5 rounded-lg text-xs font-bold ${lang === 'id' ? 'bg-slate-900 text-white' : 'text-slate-600'}">🇮🇩 Indonesia</button>
              <button id="set-lang-en" class="px-3 py-1.5 rounded-lg text-xs font-bold ${lang === 'en' ? 'bg-slate-900 text-white' : 'text-slate-600'}">🇬🇧 English</button>
            </div>
          </div>

          <!-- Font Size -->
          <div class="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-slate-100">
            <div>
              <div class="text-xs font-extrabold text-slate-900">${t('Ukuran Teks Membaca', 'Reading Font Comfort')}</div>
              <div class="text-[11px] text-slate-500">${t('Sesuaikan kenyamanan membaca materi panjang.', 'Adjust lesson body typography size.')}</div>
            </div>
            <div class="flex bg-slate-100 p-1 rounded-xl border border-slate-200 gap-1">
              ${['sm', 'base', 'lg'].map((sz) => `
                <button data-sz="${sz}" class="set-font-btn px-3 py-1.5 rounded-lg text-xs font-bold ${fontSize === sz ? 'bg-slate-900 text-white' : 'text-slate-600'}">
                  ${sz === 'sm' ? 'Compact' : sz === 'base' ? 'Standard' : 'Large'}
                </button>
              `).join('')}
            </div>
          </div>

          <!-- Pyodide Preload -->
          <div class="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-slate-100">
            <div>
              <div class="text-xs font-extrabold text-slate-900">🐍 ${t('Python Browser Runtime (Pyodide)', 'Python Browser Runtime (Pyodide)')}</div>
              <div id="set-py-status" class="text-[11px] text-slate-500">Status: ${PythonRuntime.getStatus()}</div>
            </div>
            <button id="set-py-preload" class="px-3.5 py-2 rounded-xl text-xs font-bold bg-blue-600 hover:bg-blue-700 text-white">
              ${t('Muat Engine Python Sekarang', 'Preload Python Engine')}
            </button>
          </div>
        </div>

        <!-- Storage & Backup -->
        <div class="bg-white rounded-2xl border border-slate-200 p-5 shadow-xs space-y-4">
          <h3 class="text-sm font-extrabold text-slate-900">💾 ${t('Penyimpanan Lokal & Backup Data', 'Local Persistence & Backup')}</h3>
          <div class="p-3 rounded-xl bg-slate-50 border border-slate-200 text-xs space-y-1">
            <div><strong>Mode:</strong> ${persistInfo.mode}</div>
            <div><strong>IndexedDB:</strong> ${persistInfo.indexedDB ? '✅ Active & Verified' : '⚠️ Fallback Active'} | <strong>localStorage:</strong> ${persistInfo.localStorage ? '✅ Active' : '⚠️ Blocked'}</div>
          </div>

          <div class="flex flex-wrap gap-2.5">
            <button id="set-export-btn" class="px-3.5 py-2 rounded-xl text-xs font-bold bg-slate-900 hover:bg-slate-800 text-white">
              ⬇ ${t('Ekspor Backup Progress (JSON)', 'Export Progress Backup (JSON)')}
            </button>
            <label class="px-3.5 py-2 rounded-xl text-xs font-bold bg-slate-100 hover:bg-slate-200 text-slate-800 border border-slate-300 cursor-pointer">
              ⬆ ${t('Impor Backup (JSON)', 'Import Backup (JSON)')}
              <input id="set-import-input" type="file" accept=".json" class="hidden">
            </label>
            <button id="set-reset-btn" class="px-3.5 py-2 rounded-xl text-xs font-bold bg-rose-50 hover:bg-rose-100 text-rose-700 border border-rose-200 ml-auto">
              🗑️ ${t('Reset Semua Progres', 'Reset All Progress')}
            </button>
          </div>
          <div id="set-feedback" class="text-xs font-bold text-emerald-700"></div>
        </div>
      </div>
    `;

    document.getElementById('set-lang-id').onclick = () => onSetLanguage('id');
    document.getElementById('set-lang-en').onclick = () => onSetLanguage('en');

    container.querySelectorAll('.set-font-btn').forEach((btn) => {
      btn.onclick = () => onSetFontSize(btn.getAttribute('data-sz'));
    });

    document.getElementById('set-py-preload').onclick = async () => {
      const stEl = document.getElementById('set-py-status');
      stEl.textContent = t('Memuat Pyodide (NumPy, Pandas, Matplotlib)...', 'Loading Pyodide...');
      try {
        await PythonRuntime.preload();
        stEl.textContent = 'Status: ✅ ready';
      } catch (err) {
        stEl.textContent = 'Error: ' + err.message;
      }
    };

    document.getElementById('set-export-btn').onclick = async () => {
      const data = await StorageService.exportAllData();
      const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `ds-pocket-backup-${new Date().toISOString().slice(0, 10)}.json`;
      a.click();
      URL.revokeObjectURL(url);
    };

    document.getElementById('set-import-input').onchange = async (e) => {
      const file = e.target.files[0];
      if (!file) return;
      try {
        const text = await file.text();
        await StorageService.importAllData(JSON.parse(text));
        document.getElementById('set-feedback').textContent = t('✓ Backup berhasil dipulihkan!', '✓ Backup restored!');
        if (typeof onRefreshState === 'function') await onRefreshState();
      } catch (err) {
        document.getElementById('set-feedback').textContent = '❌ Invalid JSON: ' + err.message;
      }
    };

    document.getElementById('set-reset-btn').onclick = async () => {
      const ok = window.confirm(t('Yakin ingin menghapus seluruh progres belajar, skor kuis, catatan, dan milestone proyek?', 'Reset all progress, quiz scores, notes, and project milestones?'));
      if (!ok) return;
      await StorageService.resetAllProgress();
      document.getElementById('set-feedback').textContent = t('✓ Seluruh progres telah direset.', '✓ All progress reset.');
      if (typeof onRefreshState === 'function') await onRefreshState();
    };
  }

  global.SettingsViewComponent = { render };
})(window);

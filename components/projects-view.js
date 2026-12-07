/**
 * DS Pocket — Projects Library & Workspace Component
 * 7 progressive projects (Beginner -> Intermediate -> Advanced) with milestone persistence
 * and direct Python Playground & Dataset Explorer integration.
 */
(function (global) {
  let selectedProjectId = DS_PROJECTS[0].id;
  let filterLevel = 'all';

  function selectProject(id) {
    if (DS_PROJECTS.some((p) => p.id === id)) selectedProjectId = id;
  }

  function render(container, ctx) {
    const { projectMap, lang, onOpenPlayground, onOpenDataset, onRefreshState } = ctx;
    const t = (idTxt, enTxt) => (lang === 'id' ? idTxt : enTxt);

    const list = DS_PROJECTS.filter((p) => filterLevel === 'all' || p.level === filterLevel);
    const activeProj = DS_PROJECTS.find((p) => p.id === selectedProjectId) || DS_PROJECTS[0];
    const pRec = projectMap[activeProj.id] || { completedMilestones: [], status: 'not_started', notes: '' };
    const completedSet = new Set(pRec.completedMilestones || []);
    const doneCount = activeProj.milestones.filter((m) => completedSet.has(m.id)).length;
    const pct = Math.round((doneCount / activeProj.milestones.length) * 100);

    const levelBadgeCls = {
      beginner: 'bg-emerald-50 text-emerald-700 border-emerald-200',
      intermediate: 'bg-blue-50 text-blue-700 border-blue-200',
      advanced: 'bg-slate-900 text-white border-slate-900'
    };

    container.innerHTML = `
      <div class="space-y-4">
        <!-- Header & Level Filters -->
        <div class="bg-white rounded-2xl border border-slate-200 p-4 shadow-xs flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 class="text-lg font-extrabold text-slate-900">🛠️ ${t('Perpustakaan Proyek Data Science (7 Proyek)', 'Data Science Project Library (7 Projects)')}</h2>
            <p class="text-xs text-slate-500">${t('Terapkan semua ilmu pada dataset sintetis/publik nyata langsung di browser.', 'Apply your skills to realistic public and synthetic datasets directly in-browser.')}</p>
          </div>
          <div class="flex gap-1.5">
            ${['all', 'beginner', 'intermediate', 'advanced'].map((lvl) => `
              <button data-lvl="${lvl}" class="proj-lvl-btn px-3 py-1.5 rounded-full text-xs font-bold border ${filterLevel === lvl ? 'bg-slate-900 text-white border-slate-900' : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'}">
                ${lvl === 'all' ? t('Semua', 'All') : lvl === 'beginner' ? t('Pemula', 'Beginner') : lvl === 'intermediate' ? t('Menengah', 'Intermediate') : t('Lanjutan', 'Advanced')}
              </button>
            `).join('')}
          </div>
        </div>

        <div class="grid grid-cols-1 lg:grid-cols-12 gap-4 items-start">
          <!-- Left: Project List -->
          <div class="lg:col-span-4 space-y-2.5">
            ${list.map((p) => {
              const rec = projectMap[p.id] || { completedMilestones: [] };
              const done = (rec.completedMilestones || []).length;
              const isSel = p.id === activeProj.id;
              return `
                <button data-proj="${p.id}" class="proj-card-btn w-full text-left p-3.5 rounded-2xl border transition-all ${isSel ? 'bg-slate-900 text-white border-slate-900 shadow-sm' : 'bg-white text-slate-800 border-slate-200 hover:border-blue-400'}">
                  <div class="flex items-center justify-between gap-2 mb-1">
                    <span class="px-2 py-0.5 rounded-full text-[10px] font-bold border ${isSel ? 'bg-slate-800 text-blue-300 border-slate-700' : levelBadgeCls[p.level]}">${p.levelLabel[lang]}</span>
                    <span class="text-[11px] font-bold ${isSel ? 'text-emerald-400' : 'text-slate-500'}">${done}/${p.milestones.length} ✓</span>
                  </div>
                  <div class="text-xs font-extrabold leading-snug">${p.title[lang]}</div>
                  <div class="text-[10px] mt-1 ${isSel ? 'text-slate-300' : 'text-slate-500'}">⏱ ${p.estimatedTime} • ${DS_DATASETS[p.datasetId].filename}</div>
                </button>
              `;
            }).join('')}
          </div>

          <!-- Right: Active Project Workspace -->
          <div class="lg:col-span-8 bg-white rounded-2xl border border-slate-200 p-5 shadow-xs space-y-4">
            <div class="flex flex-wrap items-start justify-between gap-3 border-b border-slate-100 pb-3">
              <div>
                <div class="flex items-center gap-2 mb-1">
                  <span class="px-2.5 py-0.5 rounded-full text-[10px] font-bold border ${levelBadgeCls[activeProj.level]}">${activeProj.levelLabel[lang]}</span>
                  <span class="text-xs text-slate-500 font-semibold">⏱ ${activeProj.estimatedTime}</span>
                </div>
                <h3 class="text-lg font-black text-slate-900">${activeProj.title[lang]}</h3>
              </div>
              <div class="flex flex-wrap gap-2">
                <button id="proj-ds-btn" class="px-3 py-1.5 rounded-xl text-xs font-bold bg-slate-100 hover:bg-slate-200 text-slate-800 border border-slate-200">
                  🗂️ ${t('Lihat Dataset', 'Inspect Dataset')}
                </button>
                <button id="proj-run-starter-btn" class="px-3 py-1.5 rounded-xl text-xs font-bold bg-blue-600 hover:bg-blue-700 text-white shadow-xs">
                  🐍 ${t('Kerjakan di Playground', 'Open in Playground')}
                </button>
              </div>
            </div>

            <!-- Problem & Dataset Description -->
            <div class="grid grid-cols-1 md:grid-cols-2 gap-3">
              <div class="p-3.5 rounded-xl bg-slate-50 border border-slate-200 space-y-1">
                <h4 class="text-xs font-extrabold uppercase tracking-wider text-slate-900">🎯 ${t('Pernyataan Masalah', 'Problem Statement')}</h4>
                <p class="text-xs text-slate-700 leading-relaxed">${activeProj.problem[lang]}</p>
              </div>
              <div class="p-3.5 rounded-xl bg-blue-50/60 border border-blue-100 space-y-1">
                <h4 class="text-xs font-extrabold uppercase tracking-wider text-blue-900">📊 ${t('Deskripsi Dataset', 'Dataset Description')}</h4>
                <p class="text-xs text-slate-700 leading-relaxed">${activeProj.datasetDesc[lang]}</p>
              </div>
            </div>

            <!-- Objectives -->
            <div>
              <h4 class="text-xs font-extrabold uppercase tracking-wider text-slate-900 mb-1.5">${t('Tujuan Proyek', 'Learning Objectives')}</h4>
              <ul class="list-disc pl-5 text-xs text-slate-700 space-y-1">
                ${activeProj.objectives[lang].map((o) => `<li>${o}</li>`).join('')}
              </ul>
            </div>

            <!-- Interactive Milestones -->
            <div class="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-2.5">
              <div class="flex items-center justify-between text-xs">
                <h4 class="font-extrabold uppercase tracking-wider text-slate-900">✅ ${t('Milestone Pengerjaan', 'Project Milestones')}</h4>
                <span class="font-bold text-emerald-700">${doneCount}/${activeProj.milestones.length} (${pct}%)</span>
              </div>
              <div class="w-full h-1.5 bg-slate-200 rounded-full overflow-hidden">
                <div class="h-full bg-emerald-500 rounded-full transition-all" style="width:${pct}%"></div>
              </div>
              <div class="space-y-1.5 pt-1">
                ${activeProj.milestones.map((ms) => {
                  const checked = completedSet.has(ms.id);
                  return `
                    <label class="flex items-center gap-2.5 p-2 rounded-lg bg-white border border-slate-200 cursor-pointer hover:border-blue-400 text-xs">
                      <input type="checkbox" class="proj-ms-chk accent-emerald-600 w-4 h-4" data-ms="${ms.id}" ${checked ? 'checked' : ''}>
                      <span class="${checked ? 'line-through text-slate-400' : 'text-slate-800 font-semibold'}">${ms.text[lang]}</span>
                    </label>
                  `;
                }).join('')}
              </div>
            </div>

            <!-- Expected Results, Evaluation & Final Interpretation -->
            <div class="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs">
              <div class="p-3 rounded-xl bg-emerald-50/70 border border-emerald-200">
                <div class="font-extrabold text-emerald-900 mb-1">📈 ${t('Hasil Diharapkan', 'Expected Results')}</div>
                <p class="text-slate-700 leading-relaxed">${activeProj.expectedResults[lang]}</p>
              </div>
              <div class="p-3 rounded-xl bg-amber-50/70 border border-amber-200">
                <div class="font-extrabold text-amber-900 mb-1">🧪 ${t('Evaluasi', 'Evaluation Criteria')}</div>
                <p class="text-slate-700 leading-relaxed">${activeProj.evaluation[lang]}</p>
              </div>
              <div class="p-3 rounded-xl bg-slate-900 text-white">
                <div class="font-extrabold text-blue-300 mb-1">💡 ${t('Interpretasi Akhir', 'Final Interpretation')}</div>
                <p class="text-slate-200 leading-relaxed">${activeProj.interpretation[lang]}</p>
              </div>
            </div>

            <!-- Project Notes -->
            <div>
              <label class="text-xs font-extrabold uppercase tracking-wider text-slate-900 block mb-1">📝 ${t('Catatan Eksperimen Proyek', 'Project Experiment Notes')}</label>
              <textarea id="proj-notes-input" rows="3" placeholder="${t('Catat hasil metrik atau temuan Anda di sini...', 'Record your metrics and insights here...')}"
                class="w-full bg-slate-50 border border-slate-300 rounded-xl p-2.5 text-xs text-slate-800 focus:outline-none focus:border-blue-600">${pRec.notes || ''}</textarea>
            </div>
          </div>
        </div>
      </div>
    `;

    container.querySelectorAll('.proj-lvl-btn').forEach((btn) => {
      btn.onclick = () => {
        filterLevel = btn.getAttribute('data-lvl');
        const firstMatch = DS_PROJECTS.find((p) => filterLevel === 'all' || p.level === filterLevel);
        if (firstMatch) selectedProjectId = firstMatch.id;
        render(container, ctx);
      };
    });

    container.querySelectorAll('.proj-card-btn').forEach((btn) => {
      btn.onclick = () => {
        selectedProjectId = btn.getAttribute('data-proj');
        render(container, ctx);
      };
    });

    document.getElementById('proj-ds-btn').onclick = () => onOpenDataset(activeProj.datasetId);

    document.getElementById('proj-run-starter-btn').onclick = () => {
      onOpenPlayground({
        code: activeProj.starterCode,
        starterCode: activeProj.starterCode,
        solutionCode: activeProj.solutionCode,
        exercisePrompt: `${activeProj.title[lang]} — ${activeProj.problem[lang]}`,
        exerciseMode: true
      });
    };

    container.querySelectorAll('.proj-ms-chk').forEach((chk) => {
      chk.onchange = async () => {
        const msId = chk.getAttribute('data-ms');
        const nextSet = new Set(pRec.completedMilestones || []);
        if (chk.checked) nextSet.add(msId);
        else nextSet.delete(msId);
        const arr = Array.from(nextSet);
        const status = arr.length === activeProj.milestones.length ? 'completed' : arr.length > 0 ? 'in_progress' : 'not_started';
        await StorageService.saveProjectProgress(activeProj.id, { completedMilestones: arr, status });
        if (status === 'completed') {
          await StorageService.addHistoryEvent('project_complete', activeProj.id, activeProj.title[lang], 'All milestones completed');
        }
        if (typeof onRefreshState === 'function') await onRefreshState();
      };
    });

    let noteTimer = null;
    const notesEl = document.getElementById('proj-notes-input');
    notesEl.oninput = () => {
      clearTimeout(noteTimer);
      noteTimer = setTimeout(async () => {
        await StorageService.saveProjectProgress(activeProj.id, { notes: notesEl.value });
      }, 450);
    };
  }

  global.ProjectsViewComponent = { render, selectProject };
})(window);

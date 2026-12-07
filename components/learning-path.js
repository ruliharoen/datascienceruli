/**
 * DS Pocket — Learning Path Component
 * Displays 7 Phases, 16 Core Modules, lessons inside each module,
 * estimated duration, difficulty, objectives, prerequisites, and completion status.
 */
(function (global) {
  let filterPhaseId = 'all';
  let searchQuery = '';

  function render(container, ctx) {
    const { curriculum, progressMap, lang, onOpenLesson } = ctx;
    const t = (idTxt, enTxt) => (lang === 'id' ? idTxt : enTxt);

    const phasesToShow = curriculum.phases.filter((p) => filterPhaseId === 'all' || p.id === filterPhaseId);

    container.innerHTML = `
      <div class="space-y-5">
        <!-- Header & Filters -->
        <div class="bg-white rounded-2xl border border-slate-200 p-4 shadow-xs space-y-3">
          <div class="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 class="text-lg font-extrabold text-slate-900">🗺️ ${t('Peta Belajar (7 Fase • 16 Modul)', 'Learning Path (7 Phases • 16 Modules)')}</h2>
              <p class="text-xs text-slate-500">${t('Seluruh materi dapat diakses bebas tanpa terkunci. Ikuti urutan dari Fase 01 hingga Fase 07.', 'All lessons remain unlocked. Follow Phases 01 through 07 for a structured progression.')}</p>
            </div>
            <input id="lp-search" type="text" value="${searchQuery}" placeholder="${t('Cari modul atau topik...', 'Search modules or lessons...')}"
              class="w-full sm:w-64 bg-slate-50 border border-slate-300 rounded-xl px-3 py-2 text-xs text-slate-900 focus:outline-none focus:border-blue-600 focus:bg-white">
          </div>

          <div class="flex gap-1.5 overflow-x-auto no-scrollbar pb-1">
            <button data-phase="all" class="lp-phase-pill px-3 py-1.5 rounded-full text-xs font-bold whitespace-nowrap border ${filterPhaseId === 'all' ? 'bg-slate-900 text-white border-slate-900' : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'}">
              ${t('Semua Fase (7)', 'All Phases (7)')}
            </button>
            ${curriculum.phases.map((p) => `
              <button data-phase="${p.id}" class="lp-phase-pill px-3 py-1.5 rounded-full text-xs font-bold whitespace-nowrap border ${filterPhaseId === p.id ? 'bg-slate-900 text-white border-slate-900' : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'}">
                0${p.number}. ${p.title[lang].split('—')[1] ? p.title[lang].split('—')[1].trim() : p.title[lang]}
              </button>
            `).join('')}
          </div>
        </div>

        <!-- Phases & Modules -->
        <div class="space-y-6">
          ${phasesToShow.map((phase) => {
            const matchingModules = phase.modules.filter((m) => {
              if (!searchQuery) return true;
              const q = searchQuery.toLowerCase();
              const modHit = m.title[lang].toLowerCase().includes(q) || m.code.toLowerCase().includes(q);
              const lessonHit = m.lessons.some((l) => l.title[lang].toLowerCase().includes(q));
              return modHit || lessonHit;
            });
            if (matchingModules.length === 0) return '';

            return `
              <section class="space-y-3">
                <div class="flex flex-wrap items-center justify-between gap-2 px-1">
                  <div>
                    <h3 class="text-base font-black text-slate-900">${phase.title[lang]}</h3>
                    <p class="text-xs text-slate-500">${phase.subtitle[lang]}</p>
                  </div>
                </div>

                <div class="grid grid-cols-1 lg:grid-cols-2 gap-4">
                  ${matchingModules.map((mod) => {
                    const doneInMod = mod.lessons.filter((l) => LearningEngine.isDoneStatus(LearningEngine.computeStatus(progressMap[l.id]))).length;
                    const diffColors = {
                      Beginner: 'bg-emerald-50 text-emerald-700 border-emerald-200',
                      Intermediate: 'bg-blue-50 text-blue-700 border-blue-200',
                      Advanced: 'bg-slate-900 text-white border-slate-900'
                    };

                    return `
                      <div class="bg-white rounded-2xl border border-slate-200 p-4 shadow-xs flex flex-col justify-between space-y-3">
                        <div class="space-y-2">
                          <div class="flex items-center justify-between gap-2">
                            <div class="flex items-center gap-2">
                              <span class="px-2 py-0.5 rounded-lg text-[11px] font-black bg-slate-900 text-white">${mod.code}</span>
                              <span class="px-2 py-0.5 rounded-full text-[10px] font-bold border ${diffColors[mod.difficulty] || diffColors.Beginner}">${mod.difficulty}</span>
                              <span class="text-[11px] text-slate-500 font-semibold">⏱ ${mod.durationMin}m</span>
                            </div>
                            <span class="text-xs font-extrabold text-slate-700">${doneInMod}/${mod.lessons.length}</span>
                          </div>

                          <h4 class="text-sm font-extrabold text-slate-900">${mod.title[lang]}</h4>
                          <p class="text-[11px] text-slate-500"><strong>${t('Prasyarat:', 'Prerequisites:')}</strong> ${mod.prerequisites[lang]}</p>

                          <ul class="text-xs text-slate-600 space-y-1 list-disc pl-4">
                            ${mod.objectives[lang].map((obj) => `<li>${obj}</li>`).join('')}
                          </ul>
                        </div>

                        <div class="space-y-1.5 pt-2 border-t border-slate-100">
                          ${mod.lessons.map((lesson, idx) => {
                            const rec = progressMap[lesson.id];
                            const st = LearningEngine.computeStatus(rec);
                            return `
                              <button data-lesson="${lesson.id}" class="lp-lesson-btn w-full text-left p-2.5 rounded-xl border border-slate-200 hover:border-blue-500 hover:bg-blue-50/40 transition-all flex items-center justify-between gap-2">
                                <div class="min-w-0">
                                  <div class="text-xs font-bold text-slate-900 truncate">${idx + 1}. ${lesson.title[lang]}</div>
                                  <div class="text-[10px] text-slate-500">⏱ ${lesson.durationMin} min ${rec && rec.bestScore !== null ? `• Quiz Best: ${rec.bestScore}%` : ''}</div>
                                </div>
                                <div class="shrink-0">${DashboardComponent.getStatusBadge(st, lang)}</div>
                              </button>
                            `;
                          }).join('')}
                        </div>
                      </div>
                    `;
                  }).join('')}
                </div>
              </section>
            `;
          }).join('')}
        </div>
      </div>
    `;

    container.querySelectorAll('.lp-phase-pill').forEach((btn) => {
      btn.onclick = () => {
        filterPhaseId = btn.getAttribute('data-phase');
        render(container, ctx);
      };
    });

    const searchInput = document.getElementById('lp-search');
    if (searchInput) {
      searchInput.oninput = (e) => {
        searchQuery = e.target.value;
        render(container, ctx);
        const inp = document.getElementById('lp-search');
        if (inp) { inp.focus(); inp.setSelectionRange(inp.value.length, inp.value.length); }
      };
    }

    container.querySelectorAll('.lp-lesson-btn').forEach((btn) => {
      btn.onclick = () => onOpenLesson(btn.getAttribute('data-lesson'));
    });
  }

  global.LearningPathComponent = { render };
})(window);

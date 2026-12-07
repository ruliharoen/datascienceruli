/**
 * DS Pocket — Home Dashboard Component
 */
(function (global) {
  function getStatusBadge(status, lang) {
    const map = {
      mastered: { cls: 'bg-emerald-100 text-emerald-800 border-emerald-200', id: '★ Mastered', en: '★ Mastered' },
      completed: { cls: 'bg-emerald-50 text-emerald-700 border-emerald-200', id: '✓ Selesai', en: '✓ Completed' },
      needs_review: { cls: 'bg-orange-100 text-orange-800 border-orange-200', id: '⚠ Perlu Review', en: '⚠ Needs Review' },
      in_progress: { cls: 'bg-blue-50 text-blue-700 border-blue-200', id: '◐ Berjalan', en: '◐ In Progress' },
      not_started: { cls: 'bg-slate-100 text-slate-600 border-slate-200', id: '○ Belum Mulai', en: '○ Not Started' }
    };
    const m = map[status] || map.not_started;
    return `<span class="text-[10px] font-bold px-2 py-0.5 rounded-full border ${m.cls}">${m[lang]}</span>`;
  }

  function render(container, ctx) {
    const { curriculum, progressMap, projectMap, lang, onNavigate, onOpenLesson, onOpenProject } = ctx;
    const stats = LearningEngine.getStats(curriculum, progressMap);
    const lastId = StorageService.getPref(StorageService.PREF_KEYS.LAST_LESSON, null);
    const continueLesson = lastId ? LearningEngine.findLessonById(curriculum, lastId) : stats.recommendedNext;

    // Next incomplete project
    const upcomingProject = DS_PROJECTS.find((p) => {
      const pr = projectMap[p.id];
      return !pr || pr.status !== 'completed';
    }) || DS_PROJECTS[0];

    const t = (idTxt, enTxt) => (lang === 'id' ? idTxt : enTxt);

    container.innerHTML = `
      <div class="space-y-5">
        <!-- Welcome & Continue Learning Hero -->
        <div class="bg-slate-900 text-white rounded-3xl p-5 sm:p-6 shadow-md border border-slate-800 relative overflow-hidden">
          <div class="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
            <div class="space-y-2 max-w-2xl">
              <span class="inline-block text-[10px] font-extrabold uppercase tracking-widest px-2.5 py-0.5 rounded-full bg-blue-600/30 text-blue-200 border border-blue-400/30">
                DS POCKET ACADEMY — PERSONAL WORKSPACE
              </span>
              <h2 class="text-xl sm:text-2xl font-black tracking-tight">
                ${t('Selamat datang kembali, Ruli!', 'Welcome back, Ruli!')}
              </h2>
              <p class="text-xs sm:text-sm text-slate-300 leading-relaxed">
                ${t(
                  'Filosofi belajar: PAHAMI → VISUALISASIKAN → HITUNG → KODE → EKSPERIMEN → TERAPKAN. Lanjutkan dari materi terakhir atau jelajahi Python langsung di browser.',
                  'Learning philosophy: UNDERSTAND → VISUALIZE → CALCULATE → CODE → EXPERIMENT → APPLY. Continue where you left off or experiment in Python.'
                )}
              </p>
            </div>
            <div class="flex flex-wrap gap-2.5 shrink-0">
              ${continueLesson ? `
                <button id="dash-continue-btn" class="px-4 py-2.5 rounded-xl text-xs font-extrabold bg-blue-600 hover:bg-blue-500 text-white shadow-sm transition-all">
                  ▶ ${t('Lanjutkan Belajar', 'Continue Learning')}
                </button>
              ` : ''}
              <button id="dash-playground-btn" class="px-4 py-2.5 rounded-xl text-xs font-bold bg-slate-800 hover:bg-slate-700 text-slate-100 border border-slate-700 transition-all">
                🐍 ${t('Buka Python Playground', 'Open Python Playground')}
              </button>
            </div>
          </div>

          <!-- Compact Overall Progress Bar -->
          <div class="mt-5 pt-4 border-t border-slate-800">
            <div class="flex justify-between text-xs mb-1.5">
              <span class="font-bold text-slate-200">${t('Progres Kurikulum Keseluruhan', 'Overall Curriculum Progress')}</span>
              <span class="font-mono font-bold text-emerald-400">${stats.completed}/${stats.total} ${t('Materi', 'Lessons')} (${stats.percent}%)</span>
            </div>
            <div class="w-full h-2.5 bg-slate-800 rounded-full overflow-hidden">
              <div class="h-full bg-gradient-to-r from-blue-500 to-emerald-400 rounded-full transition-all duration-300" style="width:${stats.percent}%"></div>
            </div>
          </div>
        </div>

        <!-- 3 Key Focus Cards (Clean, Uncrowded) -->
        <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
          <!-- Current Phase -->
          <div class="bg-white rounded-2xl border border-slate-200 p-4 shadow-xs flex flex-col justify-between space-y-3">
            <div>
              <span class="text-[10px] font-extrabold uppercase tracking-wider text-slate-500">${t('Fase Belajar Saat Ini', 'Current Learning Phase')}</span>
              <h3 class="text-sm font-extrabold text-slate-900 mt-1">${stats.currentPhase.title[lang]}</h3>
              <p class="text-xs text-slate-500 mt-1">${stats.currentPhase.done}/${stats.currentPhase.total} ${t('materi selesai', 'lessons completed')} (${stats.currentPhase.percent}%)</p>
            </div>
            <div class="w-full h-1.5 bg-slate-100 rounded-full overflow-hidden">
              <div class="h-full bg-blue-600 rounded-full" style="width:${stats.currentPhase.percent}%"></div>
            </div>
            <button id="dash-path-btn" class="text-xs font-bold text-blue-600 hover:text-blue-800 text-left">
              ${t('Lihat Peta Kurikulum →', 'View Learning Path →')}
            </button>
          </div>

          <!-- Recommended Next Lesson -->
          <div class="bg-white rounded-2xl border border-slate-200 p-4 shadow-xs flex flex-col justify-between space-y-3">
            <div>
              <span class="text-[10px] font-extrabold uppercase tracking-wider text-blue-700">${t('Rekomendasi Materi Berikutnya', 'Recommended Next Lesson')}</span>
              <h3 class="text-sm font-extrabold text-slate-900 mt-1 line-clamp-2">${stats.recommendedNext.title[lang]}</h3>
              <p class="text-[11px] text-slate-500 mt-1">${stats.recommendedNext.moduleCode} • ${stats.recommendedNext.durationMin} min • ${stats.recommendedNext.difficulty}</p>
            </div>
            <button id="dash-rec-btn" class="w-full py-2 rounded-xl text-xs font-bold bg-blue-50 hover:bg-blue-100 text-blue-700 border border-blue-200 transition-colors">
              ${t('Mulai Materi Ini →', 'Start This Lesson →')}
            </button>
          </div>

          <!-- Upcoming Project -->
          <div class="bg-white rounded-2xl border border-slate-200 p-4 shadow-xs flex flex-col justify-between space-y-3">
            <div>
              <span class="text-[10px] font-extrabold uppercase tracking-wider text-emerald-700">${t('Proyek Praktik Berikutnya', 'Upcoming Project')}</span>
              <h3 class="text-sm font-extrabold text-slate-900 mt-1 line-clamp-2">${upcomingProject.title[lang]}</h3>
              <p class="text-[11px] text-slate-500 mt-1">${upcomingProject.levelLabel[lang]} • ${upcomingProject.estimatedTime}</p>
            </div>
            <button id="dash-proj-btn" class="w-full py-2 rounded-xl text-xs font-bold bg-slate-900 hover:bg-slate-800 text-white transition-colors">
              ${t('Buka Workspace Proyek →', 'Open Project Workspace →')}
            </button>
          </div>
        </div>

        <!-- Recently Studied + Continue Banner -->
        <div class="grid grid-cols-1 lg:grid-cols-12 gap-4">
          <div class="lg:col-span-7 bg-white rounded-2xl border border-slate-200 p-4 shadow-xs space-y-3">
            <div class="flex items-center justify-between">
              <h3 class="text-sm font-extrabold text-slate-900">🕒 ${t('Terakhir Dipelajari', 'Recently Studied')}</h3>
              <button id="dash-progress-btn" class="text-xs font-bold text-blue-600 hover:underline">${t('Semua Statistik →', 'Full Progress →')}</button>
            </div>
            ${stats.recentlyStudied.length === 0 ? `
              <p class="text-xs text-slate-500 py-4">${t('Belum ada riwayat belajar. Klik "Mulai Materi Ini" untuk memulai perjalanan Data Science Anda.', 'No study history yet. Open your first lesson to start tracking!')}</p>
            ` : `
              <div class="divide-y divide-slate-100">
                ${stats.recentlyStudied.map((l) => {
                  const rec = progressMap[l.id];
                  const st = LearningEngine.computeStatus(rec);
                  return `
                    <div data-lesson="${l.id}" class="dash-recent-item py-2.5 flex items-center justify-between gap-3 cursor-pointer hover:bg-slate-50 px-2 rounded-xl transition-colors">
                      <div class="min-w-0">
                        <div class="text-[10px] font-bold text-slate-500">${l.moduleCode} • ${l.moduleTitle[lang]}</div>
                        <div class="text-xs font-bold text-slate-900 truncate">${l.title[lang]}</div>
                      </div>
                      ${getStatusBadge(st, lang)}
                    </div>
                  `;
                }).join('')}
              </div>
            `}
          </div>

          <div class="lg:col-span-5 bg-white rounded-2xl border border-slate-200 p-4 shadow-xs space-y-3">
            <h3 class="text-sm font-extrabold text-slate-900">📊 ${t('Ringkasan Penguasaan', 'Mastery Snapshot')}</h3>
            <div class="grid grid-cols-2 gap-2.5 text-center">
              <div class="p-3 rounded-xl bg-emerald-50 border border-emerald-200">
                <div class="text-xl font-black text-emerald-700">${stats.mastered}</div>
                <div class="text-[11px] font-bold text-emerald-900">Mastered (≥80%)</div>
              </div>
              <div class="p-3 rounded-xl bg-blue-50 border border-blue-200">
                <div class="text-xl font-black text-blue-700">${stats.completed}</div>
                <div class="text-[11px] font-bold text-blue-900">${t('Selesai', 'Completed')}</div>
              </div>
              <div class="p-3 rounded-xl bg-orange-50 border border-orange-200">
                <div class="text-xl font-black text-orange-700">${stats.needsReview}</div>
                <div class="text-[11px] font-bold text-orange-900">${t('Perlu Review', 'Needs Review')}</div>
              </div>
              <div class="p-3 rounded-xl bg-slate-100 border border-slate-200">
                <div class="text-xl font-black text-slate-900">${stats.avgQuiz}%</div>
                <div class="text-[11px] font-bold text-slate-700">${t('Rata-rata Kuis', 'Avg Quiz Score')}</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    `;

    const cBtn = document.getElementById('dash-continue-btn');
    if (cBtn && continueLesson) cBtn.onclick = () => onOpenLesson(continueLesson.id);

    document.getElementById('dash-playground-btn').onclick = () => onNavigate('playground');
    document.getElementById('dash-path-btn').onclick = () => onNavigate('learning-path');
    document.getElementById('dash-rec-btn').onclick = () => onOpenLesson(stats.recommendedNext.id);
    document.getElementById('dash-proj-btn').onclick = () => onOpenProject(upcomingProject.id);
    document.getElementById('dash-progress-btn').onclick = () => onNavigate('progress');

    container.querySelectorAll('.dash-recent-item').forEach((el) => {
      el.onclick = () => onOpenLesson(el.getAttribute('data-lesson'));
    });
  }

  global.DashboardComponent = { render, getStatusBadge };
})(window);

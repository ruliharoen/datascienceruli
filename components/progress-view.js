/**
 * DS Pocket — My Progress Component
 * Displays overall completion, phase progress, completed & mastered counts,
 * quiz scores, learning history, recommended reviews, and project milestones.
 */
(function (global) {
  function render(container, ctx) {
    const { curriculum, progressMap, noteMap, projectMap, history, lang, onOpenLesson, onOpenProject } = ctx;
    const stats = LearningEngine.getStats(curriculum, progressMap);
    const allLessons = LearningEngine.getAllLessons(curriculum);
    const bookmarkedLessons = allLessons.filter((l) => noteMap[l.id] && noteMap[l.id].bookmarked);
    const t = (idTxt, enTxt) => (lang === 'id' ? idTxt : enTxt);

    let totalMilestones = 0, doneMilestones = 0;
    DS_PROJECTS.forEach((p) => {
      totalMilestones += p.milestones.length;
      const rec = projectMap[p.id];
      if (rec && Array.isArray(rec.completedMilestones)) doneMilestones += rec.completedMilestones.length;
    });

    container.innerHTML = `
      <div class="space-y-5">
        <div class="bg-white rounded-2xl border border-slate-200 p-5 shadow-xs space-y-4">
          <div class="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h2 class="text-lg font-extrabold text-slate-900">📈 ${t('Progres Belajar Saya', 'My Learning Progress')}</h2>
              <p class="text-xs text-slate-500">${t('Materi berstatus Mastered jika kuis mencapai ≥ 80%. Skor < 80% ditandai Needs Review.', 'Lessons reach Mastered at ≥ 80% quiz score. Scores < 80% are flagged Needs Review.')}</p>
            </div>
            <div class="text-right">
              <div class="text-2xl font-black text-slate-900">${stats.percent}%</div>
              <div class="text-[11px] font-bold text-slate-500">${stats.completed}/${stats.total} ${t('Materi', 'Lessons')}</div>
            </div>
          </div>

          <div class="grid grid-cols-2 sm:grid-cols-4 gap-3 text-center">
            <div class="p-3 rounded-xl bg-emerald-50 border border-emerald-200">
              <div class="text-xl font-black text-emerald-700">${stats.mastered}</div>
              <div class="text-[11px] font-bold text-emerald-900">Mastered</div>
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
              <div class="text-xl font-black text-slate-900">${doneMilestones}/${totalMilestones}</div>
              <div class="text-[11px] font-bold text-slate-700">${t('Milestone Proyek', 'Project Milestones')}</div>
            </div>
          </div>
        </div>

        <!-- Progress Per Phase -->
        <div class="bg-white rounded-2xl border border-slate-200 p-5 shadow-xs space-y-3">
          <h3 class="text-sm font-extrabold text-slate-900">🧭 ${t('Progres per Fase Kurikulum', 'Progress per Curriculum Phase')}</h3>
          <div class="space-y-3">
            ${stats.phaseStats.map((ps) => `
              <div>
                <div class="flex justify-between text-xs mb-1">
                  <span class="font-bold text-slate-800">${ps.title[lang]}</span>
                  <span class="font-mono font-bold text-slate-600">${ps.done}/${ps.total} (${ps.percent}%) • ★ ${ps.mastered}</span>
                </div>
                <div class="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
                  <div class="h-full bg-blue-600 rounded-full transition-all" style="width:${ps.percent}%"></div>
                </div>
              </div>
            `).join('')}
          </div>
        </div>

        <!-- Recommended Reviews & Bookmarks -->
        <div class="grid grid-cols-1 lg:grid-cols-2 gap-4">
          <div class="bg-white rounded-2xl border border-slate-200 p-4 shadow-xs space-y-2.5">
            <h3 class="text-sm font-extrabold text-orange-800">⚠️ ${t('Rekomendasi Review (Skor Kuis < 80%)', 'Recommended Reviews (Quiz < 80%)')}</h3>
            ${stats.reviewList.length === 0 ? `
              <p class="text-xs text-slate-500 py-3">${t('Tidak ada materi yang tertahan di bawah 80%. Pertahankan!', 'No lessons flagged for review right now!')}</p>
            ` : `
              <div class="space-y-1.5">
                ${stats.reviewList.map((l) => `
                  <button data-lesson="${l.id}" class="prog-lesson-btn w-full text-left p-2.5 rounded-xl bg-orange-50/70 border border-orange-200 hover:bg-orange-100 flex items-center justify-between gap-2 text-xs">
                    <span class="font-bold text-slate-900 truncate">${l.moduleCode}: ${l.title[lang]}</span>
                    <span class="font-extrabold text-orange-700 shrink-0">${progressMap[l.id].bestScore}% →</span>
                  </button>
                `).join('')}
              </div>
            `}
          </div>

          <div class="bg-white rounded-2xl border border-slate-200 p-4 shadow-xs space-y-2.5">
            <h3 class="text-sm font-extrabold text-slate-900">★ ${t('Bookmark Materi', 'Bookmarked Lessons')} (${bookmarkedLessons.length})</h3>
            ${bookmarkedLessons.length === 0 ? `
              <p class="text-xs text-slate-500 py-3">${t('Belum ada bookmark. Tandai materi penting dengan tombol ☆ Bookmark di halaman materi.', 'No bookmarks yet. Star any lesson while reading.')}</p>
            ` : `
              <div class="space-y-1.5">
                ${bookmarkedLessons.map((l) => `
                  <button data-lesson="${l.id}" class="prog-lesson-btn w-full text-left p-2.5 rounded-xl bg-amber-50/50 border border-amber-200 hover:bg-amber-100/60 flex items-center justify-between gap-2 text-xs">
                    <span class="font-bold text-slate-900 truncate">${l.moduleCode}: ${l.title[lang]}</span>
                    <span class="text-amber-700 font-bold">Open →</span>
                  </button>
                `).join('')}
              </div>
            `}
          </div>
        </div>

        <!-- Learning History -->
        <div class="bg-white rounded-2xl border border-slate-200 p-4 shadow-xs space-y-2.5">
          <h3 class="text-sm font-extrabold text-slate-900">📜 ${t('Riwayat Belajar Terbaru', 'Learning History Log')}</h3>
          ${(!history || history.length === 0) ? `
            <p class="text-xs text-slate-500 py-3">${t('Aktivitas penyelesaian materi, kuis, dan proyek akan tercatat otomatis di sini.', 'Completed lessons, quiz scores, and project milestones will appear here.')}</p>
          ` : `
            <div class="divide-y divide-slate-100 max-h-60 overflow-y-auto text-xs">
              ${history.slice(0, 20).map((ev) => `
                <div class="py-2 flex items-center justify-between gap-3">
                  <div class="min-w-0">
                    <span class="font-bold text-slate-900">${ev.title}</span>
                    <span class="text-slate-500 ml-2">${ev.detail || ''}</span>
                  </div>
                  <span class="text-[10px] font-mono text-slate-400 shrink-0">${new Date(ev.timestamp).toLocaleDateString()}</span>
                </div>
              `).join('')}
            </div>
          `}
        </div>
      </div>
    `;

    container.querySelectorAll('.prog-lesson-btn').forEach((btn) => {
      btn.onclick = () => onOpenLesson(btn.getAttribute('data-lesson'));
    });
  }

  global.ProgressViewComponent = { render };
})(window);

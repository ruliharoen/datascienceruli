/**
 * DS Pocket — Lesson Viewer Component
 * Desktop 3-column layout:
 *   - Left: Module/lesson navigation
 *   - Center: 10-part Standard Lesson Template (Objectives, Problem, Concept, Math,
 *     Interactive Simulator, Python Code, Exercise, Knowledge Check, Application, Summary)
 *   - Right (collapsible): Objectives, Bookmark, Personal Notes, Glossary
 *   - Bottom: Previous, Next, Completion action
 */
(function (global) {
  let rightPanelOpen = true;

  function formatRichText(text) {
    if (!text) return '';
    // Preserve KaTeX blocks before escaping
    let s = String(text)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/\*\*(.*?)\*\*/g, '<strong class="text-slate-900 font-bold">$1</strong>')
      .replace(/`([^`]+)`/g, '<code class="px-1.5 py-0.5 rounded bg-slate-100 text-blue-800 font-mono text-[11px] border border-slate-200">$1</code>')
      .replace(/\*(.*?)\*/g, '<em class="text-slate-700">$1</em>')
      .replace(/\n\n/g, '<div class="my-2.5"></div>')
      .replace(/\n\* /g, '<br>• ')
      .replace(/\n(\d+)\. /g, '<br><span class="font-bold text-slate-900">$1.</span> ')
      .replace(/\n/g, '<br>');
    return s;
  }

  function escapeCode(str) {
    return String(str || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  }

  function render(container, ctx) {
    const { curriculum, currentLessonId, progressMap, noteMap, lang, fontSize, onOpenLesson, onToggleComplete, onOpenPlayground, onRefreshState } = ctx;
    const allLessons = LearningEngine.getAllLessons(curriculum);
    const lessonIdx = Math.max(0, allLessons.findIndex((l) => l.id === currentLessonId));
    const lesson = allLessons[lessonIdx];
    if (!lesson) return;

    const prevLesson = lessonIdx > 0 ? allLessons[lessonIdx - 1] : null;
    const nextLesson = lessonIdx < allLessons.length - 1 ? allLessons[lessonIdx + 1] : null;
    const rec = progressMap[lesson.id] || { status: 'not_started', bestScore: null };
    const status = LearningEngine.computeStatus(rec);
    const isDone = LearningEngine.isDoneStatus(status);
    const noteRec = noteMap[lesson.id] || { bookmarked: false, note: '' };
    const t = (idTxt, enTxt) => (lang === 'id' ? idTxt : enTxt);

    const textScale = fontSize === 'lg' ? 'text-[15px]' : fontSize === 'sm' ? 'text-[13px]' : 'text-sm';

    // Find current phase & module to list sibling lessons on left nav
    const currentPhase = curriculum.phases.find((p) => p.id === lesson.phaseId);

    container.innerHTML = `
      <div class="grid grid-cols-1 xl:grid-cols-12 gap-4 items-start">
        <!-- LEFT PANEL: Lesson Navigation -->
        <aside class="xl:col-span-3 bg-white rounded-2xl border border-slate-200 p-3.5 shadow-xs space-y-3 xl:sticky xl:top-20 max-h-[82vh] overflow-y-auto">
          <div class="flex items-center justify-between border-b border-slate-100 pb-2">
            <div>
              <span class="text-[10px] font-extrabold uppercase tracking-wider text-blue-700">${currentPhase.title[lang]}</span>
              <div class="text-xs font-black text-slate-900">${t('Navigasi Modul', 'Module Outline')}</div>
            </div>
            <button id="lv-toggle-right-btn" class="hidden xl:inline-flex px-2 py-1 rounded-lg text-[11px] font-bold bg-slate-100 hover:bg-slate-200 text-slate-700 border border-slate-200">
              ${rightPanelOpen ? t('Tutup Panel Kanan', 'Hide Notes') : t('Buka Catatan', 'Show Notes')}
            </button>
          </div>

          <div class="space-y-3">
            ${currentPhase.modules.map((mod) => `
              <div class="space-y-1">
                <div class="text-[11px] font-extrabold text-slate-500 uppercase tracking-wider px-1">
                  ${mod.code}: ${mod.title[lang]}
                </div>
                ${mod.lessons.map((l) => {
                  const lSt = LearningEngine.computeStatus(progressMap[l.id]);
                  const active = l.id === lesson.id;
                  const icon = lSt === 'mastered' ? '★' : lSt === 'completed' ? '✓' : lSt === 'needs_review' ? '!' : '○';
                  const iconCls = lSt === 'mastered' || lSt === 'completed' ? 'text-emerald-600' : lSt === 'needs_review' ? 'text-orange-600' : 'text-slate-400';
                  return `
                    <button data-lesson="${l.id}" class="lv-nav-item w-full text-left px-2.5 py-2 rounded-xl text-xs transition-all flex items-center gap-2 border ${active ? 'bg-slate-900 text-white border-slate-900 font-bold shadow-xs' : 'bg-white text-slate-700 border-transparent hover:bg-slate-50'}">
                      <span class="font-bold shrink-0 ${active ? 'text-blue-300' : iconCls}">${icon}</span>
                      <span class="truncate">${l.title[lang]}</span>
                    </button>
                  `;
                }).join('')}
              </div>
            `).join('')}
          </div>
        </aside>

        <!-- CENTER PANEL: 10-Part Standard Lesson Content -->
        <article class="${rightPanelOpen ? 'xl:col-span-6' : 'xl:col-span-9'} space-y-4 min-w-0">
          <!-- Lesson Header -->
          <div class="bg-white rounded-2xl border border-slate-200 p-5 shadow-xs space-y-3">
            <div class="flex flex-wrap items-center justify-between gap-2">
              <div class="flex flex-wrap items-center gap-1.5">
                <span class="px-2.5 py-0.5 rounded-lg text-[11px] font-black bg-slate-900 text-white">${lesson.moduleCode}</span>
                <span class="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-blue-50 text-blue-700 border border-blue-200">${lesson.difficulty}</span>
                <span class="text-[11px] font-semibold text-slate-500">⏱ ${lesson.durationMin} min</span>
              </div>
              <div class="flex items-center gap-2">
                ${DashboardComponent.getStatusBadge(status, lang)}
                <button id="lv-bookmark-btn" title="Bookmark" class="px-2.5 py-1 rounded-lg text-xs font-bold border transition-colors ${noteRec.bookmarked ? 'bg-amber-50 border-amber-300 text-amber-700' : 'bg-slate-50 border-slate-200 text-slate-500 hover:text-slate-800'}">
                  ${noteRec.bookmarked ? '★ Bookmarked' : '☆ Bookmark'}
                </button>
              </div>
            </div>
            <h2 class="text-xl font-black text-slate-900 tracking-tight leading-snug">${lesson.title[lang]}</h2>
            <div class="text-xs text-slate-500">
              <strong>${t('Prasyarat:', 'Prerequisites:')}</strong> ${lesson.prerequisites[lang]}
            </div>
          </div>

          <!-- 1. Learning Objectives & 2. Real-world Problem -->
          <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
            <section class="bg-white rounded-2xl border border-slate-200 p-4 shadow-xs space-y-2">
              <h3 class="text-xs font-extrabold uppercase tracking-wider text-blue-700">1. ${t('Tujuan Pembelajaran', 'Learning Objectives')}</h3>
              <ul class="list-disc pl-4 space-y-1 text-xs text-slate-700 leading-relaxed">
                ${lesson.objectives[lang].map((o) => `<li>${o}</li>`).join('')}
              </ul>
            </section>
            <section class="bg-white rounded-2xl border border-slate-200 p-4 shadow-xs space-y-2">
              <h3 class="text-xs font-extrabold uppercase tracking-wider text-orange-700">2. ${t('Masalah Dunia Nyata', 'Real-World Problem')}</h3>
              <p class="${textScale} text-slate-700 leading-relaxed">${lesson.problem[lang]}</p>
            </section>
          </div>

          <!-- 3. Concept and Intuition -->
          <section class="bg-white rounded-2xl border border-slate-200 p-5 shadow-xs space-y-2.5">
            <h3 class="text-xs font-extrabold uppercase tracking-wider text-slate-900 border-b border-slate-100 pb-2">
              3. ${t('Konsep, Intuisi & Keterbatasan', 'Concept, Intuition & Limitations')}
            </h3>
            <div class="katex-scope ${textScale} text-slate-700 leading-relaxed">${formatRichText(lesson.concept[lang])}</div>
          </section>

          <!-- 4. Mathematical Foundation -->
          <section class="bg-white rounded-2xl border border-slate-200 p-5 shadow-xs space-y-2.5">
            <h3 class="text-xs font-extrabold uppercase tracking-wider text-blue-700 border-b border-slate-100 pb-2">
              4. ${t('Landasan Matematika & Hitungan Manual', 'Mathematical Foundation & Manual Calculation')}
            </h3>
            <div class="katex-scope ${textScale} text-slate-700 leading-relaxed">${formatRichText(lesson.math[lang])}</div>
          </section>

          <!-- 5. Interactive Visualization -->
          <section class="space-y-2">
            <div class="px-1 text-xs font-extrabold uppercase tracking-wider text-slate-900">
              5. ${t('Visualisasi Interaktif', 'Interactive Visualization')}
            </div>
            <div id="lv-sim-host"></div>
          </section>

          <!-- 6. Python Implementation -->
          <section class="bg-white rounded-2xl border border-slate-200 p-5 shadow-xs space-y-3">
            <div class="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-2">
              <h3 class="text-xs font-extrabold uppercase tracking-wider text-slate-900">
                6. ${t('Implementasi Python', 'Python Implementation')}
              </h3>
              <div class="flex gap-2">
                <button id="lv-copy-code-btn" class="px-2.5 py-1 rounded-lg text-xs font-bold bg-slate-100 hover:bg-slate-200 text-slate-700 border border-slate-200">
                  📋 ${t('Salin', 'Copy')}
                </button>
                <button id="lv-run-pg-btn" class="px-3 py-1 rounded-lg text-xs font-bold bg-blue-600 hover:bg-blue-700 text-white shadow-xs">
                  ▶ ${t('Jalankan di Playground', 'Run in Playground')}
                </button>
              </div>
            </div>

            <pre class="p-3.5 rounded-xl bg-slate-950 text-emerald-300 font-mono text-xs overflow-x-auto leading-relaxed"><code>${escapeCode(lesson.python.code)}</code></pre>

            <div class="p-3 rounded-xl bg-blue-50/70 border border-blue-100 text-xs text-slate-700">
              <strong class="text-blue-900">${t('Penjelasan Baris Penting:', 'Line-by-Line Explanation:')}</strong> ${lesson.python.lineNotes[lang]}
            </div>

            <div>
              <div class="text-[11px] font-bold text-slate-500 mb-1">${t('Output yang Diharapkan:', 'Expected Output:')}</div>
              <pre class="p-3 rounded-xl bg-slate-900 text-slate-200 font-mono text-xs overflow-x-auto whitespace-pre-wrap">${escapeCode(lesson.python.output)}</pre>
            </div>

            <div class="p-3 rounded-xl bg-orange-50 border border-orange-200 text-xs text-orange-950">
              <strong>⚠️ ${t('Kesalahan Umum (Common Errors):', 'Common Errors:')}</strong> ${lesson.python.commonErrors[lang]}
            </div>
          </section>

          <!-- 7. Hands-on Exercise -->
          <section class="bg-amber-50/70 rounded-2xl border border-amber-200 p-5 shadow-xs space-y-3">
            <div class="flex flex-wrap items-center justify-between gap-2">
              <h3 class="text-xs font-extrabold uppercase tracking-wider text-amber-900">
                7. ${t('Latihan Praktik (Hands-On Exercise)', 'Hands-On Exercise')}
              </h3>
              <button id="lv-open-ex-btn" class="px-3 py-1.5 rounded-xl text-xs font-bold bg-amber-600 hover:bg-amber-700 text-white shadow-xs">
                🧪 ${t('Kerjakan di Playground', 'Open Exercise in Playground')}
              </button>
            </div>
            <p class="${textScale} text-amber-950 font-semibold">${lesson.exercise.prompt[lang]}</p>
            <pre class="p-3 rounded-xl bg-slate-900 text-amber-200 font-mono text-xs overflow-x-auto"><code>${escapeCode(lesson.exercise.starterCode)}</code></pre>
          </section>

          <!-- 8. Knowledge Check -->
          <section class="space-y-2">
            <div class="px-1 text-xs font-extrabold uppercase tracking-wider text-slate-900">
              8. ${t('Knowledge Check (Kuis Penguasaan)', 'Knowledge Check')}
            </div>
            <div id="lv-quiz-host"></div>
          </section>

          <!-- 9. Real-world Application & 10. Lesson Summary -->
          <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
            <section class="bg-white rounded-2xl border border-slate-200 p-4 shadow-xs space-y-1.5">
              <h3 class="text-xs font-extrabold uppercase tracking-wider text-emerald-700">9. ${t('Penerapan di Industri', 'Real-World Application')}</h3>
              <p class="${textScale} text-slate-700 leading-relaxed">${lesson.application[lang]}</p>
            </section>
            <section class="bg-slate-900 text-white rounded-2xl p-4 shadow-xs space-y-1.5">
              <h3 class="text-xs font-extrabold uppercase tracking-wider text-blue-300">10. ${t('Ringkasan Materi', 'Lesson Summary')}</h3>
              <p class="${textScale} text-slate-200 leading-relaxed">${lesson.summary[lang]}</p>
            </section>
          </div>

          <!-- Bottom Actions: Previous, Complete, Next -->
          <div class="bg-white rounded-2xl border border-slate-200 p-3.5 shadow-xs flex flex-wrap items-center justify-between gap-2.5">
            ${prevLesson ? `
              <button id="lv-prev-btn" class="px-3.5 py-2 rounded-xl text-xs font-bold bg-slate-100 hover:bg-slate-200 text-slate-800 border border-slate-200">
                ← ${t('Sebelumnya', 'Previous')}
              </button>
            ` : '<div></div>'}

            <button id="lv-complete-btn" class="px-4 py-2 rounded-xl text-xs font-extrabold transition-all border ${isDone ? 'bg-emerald-600 text-white border-emerald-600' : 'bg-blue-50 hover:bg-blue-100 text-blue-700 border-blue-300'}">
              ${isDone ? (lang === 'id' ? '✓ Materi Selesai (Klik untuk batal)' : '✓ Completed (Click to undo)') : (lang === 'id' ? '○ Tandai Materi Selesai' : '○ Mark Lesson Complete')}
            </button>

            ${nextLesson ? `
              <button id="lv-next-btn" class="px-3.5 py-2 rounded-xl text-xs font-bold bg-slate-900 hover:bg-slate-800 text-white shadow-xs">
                ${t('Berikutnya', 'Next')} →
              </button>
            ` : '<div></div>'}
          </div>
        </article>

        <!-- RIGHT PANEL: Collapsible Objectives, Personal Notes & Glossary -->
        <aside class="${rightPanelOpen ? 'xl:col-span-3' : 'hidden'} bg-white rounded-2xl border border-slate-200 p-4 shadow-xs space-y-4 xl:sticky xl:top-20">
          <div>
            <h4 class="text-xs font-extrabold uppercase tracking-wider text-slate-900 mb-2">📝 ${t('Catatan Pribadi Anda', 'Personal Lesson Notes')}</h4>
            <textarea id="lv-note-input" rows="5" placeholder="${t('Tulis catatan atau insight penting Anda di sini (tersimpan otomatis)...', 'Write your personal takeaways here (auto-saved)...')}"
              class="w-full bg-slate-50 border border-slate-300 rounded-xl p-2.5 text-xs text-slate-800 focus:outline-none focus:border-blue-600 focus:bg-white">${noteRec.note || ''}</textarea>
            <div id="lv-note-saved-msg" class="text-[10px] text-emerald-600 font-bold mt-1 h-3"></div>
          </div>

          <div class="pt-3 border-t border-slate-100">
            <h4 class="text-xs font-extrabold uppercase tracking-wider text-slate-900 mb-2">📖 ${t('Glosarium Istilah', 'Glossary')}</h4>
            <div class="space-y-2">
              ${(lesson.glossary || []).map((g) => `
                <div class="p-2.5 rounded-xl bg-slate-50 border border-slate-200 text-xs">
                  <div class="font-bold text-slate-900">${g.term}</div>
                  <div class="text-slate-600 mt-0.5 leading-snug">${g.def[lang]}</div>
                </div>
              `).join('')}
            </div>
          </div>
        </aside>
      </div>
    `;

    // Render KaTeX formulas cleanly
    if (global.renderMathInElement) {
      container.querySelectorAll('.katex-scope').forEach((el) => {
        try {
          global.renderMathInElement(el, {
            delimiters: [
              { left: '$$', right: '$$', display: true },
              { left: '$', right: '$', display: false }
            ],
            throwOnError: false
          });
        } catch (_) {}
      });
    }

    // Mount Simulator
    SimulatorsComponent.renderSimulator(
      document.getElementById('lv-sim-host'),
      lesson.simulatorId,
      lang,
      async () => {
        await LearningEngine.recordActivity(lesson.id, 'simulator');
      }
    );

    // Mount Quiz
    QuizComponent.renderQuiz(
      document.getElementById('lv-quiz-host'),
      lesson,
      lang,
      rec,
      () => {
        if (typeof onRefreshState === 'function') onRefreshState();
      }
    );

    // Wire Left Nav
    container.querySelectorAll('.lv-nav-item').forEach((btn) => {
      btn.onclick = () => onOpenLesson(btn.getAttribute('data-lesson'));
    });

    const toggleRightBtn = document.getElementById('lv-toggle-right-btn');
    if (toggleRightBtn) {
      toggleRightBtn.onclick = () => {
        rightPanelOpen = !rightPanelOpen;
        render(container, ctx);
      };
    }

    // Wire Bookmark
    document.getElementById('lv-bookmark-btn').onclick = async () => {
      await StorageService.saveNoteBookmark(lesson.id, { bookmarked: !noteRec.bookmarked });
      if (typeof onRefreshState === 'function') await onRefreshState();
    };

    // Wire Auto-save Notes
    let noteTimer = null;
    const noteInput = document.getElementById('lv-note-input');
    const savedMsg = document.getElementById('lv-note-saved-msg');
    noteInput.oninput = () => {
      clearTimeout(noteTimer);
      noteTimer = setTimeout(async () => {
        await StorageService.saveNoteBookmark(lesson.id, { note: noteInput.value });
        savedMsg.textContent = lang === 'id' ? '✓ Catatan tersimpan di IndexedDB' : '✓ Saved locally';
        setTimeout(() => { if (savedMsg) savedMsg.textContent = ''; }, 2000);
      }, 450);
    };

    // Wire Python Copy & Playground
    document.getElementById('lv-copy-code-btn').onclick = () => {
      navigator.clipboard.writeText(lesson.python.code).then(() => {
        const b = document.getElementById('lv-copy-code-btn');
        if (b) {
          b.textContent = lang === 'id' ? '✓ Tersalin!' : '✓ Copied!';
          setTimeout(() => { if (b) b.textContent = lang === 'id' ? '📋 Salin' : '📋 Copy'; }, 1500);
        }
      }).catch(() => {});
    };

    document.getElementById('lv-run-pg-btn').onclick = () => {
      onOpenPlayground({
        code: lesson.python.code,
        starterCode: lesson.python.code,
        exerciseMode: false
      });
    };

    document.getElementById('lv-open-ex-btn').onclick = () => {
      onOpenPlayground({
        code: lesson.exercise.starterCode,
        starterCode: lesson.exercise.starterCode,
        solutionCode: lesson.exercise.solutionCode,
        exercisePrompt: lesson.exercise.prompt[lang],
        exerciseMode: true
      });
    };

    // Wire Bottom Actions
    const prevBtn = document.getElementById('lv-prev-btn');
    if (prevBtn && prevLesson) prevBtn.onclick = () => onOpenLesson(prevLesson.id);

    const nextBtn = document.getElementById('lv-next-btn');
    if (nextBtn && nextLesson) nextBtn.onclick = () => onOpenLesson(nextLesson.id);

    document.getElementById('lv-complete-btn').onclick = () => onToggleComplete(lesson.id, lesson.title[lang]);
  }

  global.LessonViewerComponent = { render };
})(window);

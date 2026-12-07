/**
 * DS Pocket — Knowledge Check Quiz Component
 * Supports MCQ, True/False, Code Output Prediction, and Concept Interpretation.
 * Shows instant explanations, calculates score, supports retrying incorrect questions,
 * and saves attempts + mastery status (>=80% Mastered, <80% Needs Review).
 */
(function (global) {
  function getTypeLabel(type, lang) {
    const map = {
      mcq: { id: 'Pilihan Ganda', en: 'Multiple Choice' },
      tf: { id: 'Benar / Salah', en: 'True / False' },
      code_output: { id: 'Prediksi Output Kode', en: 'Code Output Prediction' },
      interpretation: { id: 'Interpretasi Konsep', en: 'Concept Interpretation' }
    };
    return (map[type] && map[type][lang]) || 'Quiz';
  }

  function renderQuiz(container, lesson, lang, progressRecord, onScoreSaved) {
    if (!container || !lesson || !Array.isArray(lesson.quiz)) return;
    const questions = lesson.quiz;
    let activeIndices = questions.map((_, i) => i);
    const selectedAnswers = {}; // qIndex -> chosen option index
    let submitted = false;

    function draw() {
      const totalQ = activeIndices.length;
      const allAnswered = activeIndices.every((idx) => selectedAnswers[idx] !== undefined);
      const bestScore = progressRecord && progressRecord.bestScore !== null && progressRecord.bestScore !== undefined
        ? `${progressRecord.bestScore}%`
        : (lang === 'id' ? 'Belum ada' : 'None yet');

      let html = `
        <div class="bg-white rounded-2xl border border-slate-200 shadow-xs p-4 space-y-4">
          <div class="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3">
            <div>
              <span class="text-[10px] font-extrabold uppercase tracking-wider text-blue-700 bg-blue-50 border border-blue-200 px-2 py-0.5 rounded-full">
                ${lang === 'id' ? 'Evaluasi Pemahaman' : 'Knowledge Check'}
              </span>
              <h4 class="text-sm font-extrabold text-slate-900 mt-1">
                ${lang === 'id' ? 'Kuis Interaktif (Target Mastered ≥ 80%)' : 'Interactive Quiz (Mastery Target ≥ 80%)'}
              </h4>
            </div>
            <div class="text-right text-xs">
              <span class="text-slate-500">${lang === 'id' ? 'Skor Terbaik:' : 'Best Score:'}</span>
              <span class="font-extrabold text-slate-900 ml-1">${bestScore}</span>
            </div>
          </div>
      `;

      activeIndices.forEach((qIdx, orderIdx) => {
        const q = questions[qIdx];
        const chosen = selectedAnswers[qIdx];
        const isCorrect = submitted && chosen === q.correctIndex;

        html += `
          <div class="p-3.5 rounded-xl border ${submitted ? (isCorrect ? 'border-emerald-200 bg-emerald-50/40' : 'border-orange-200 bg-orange-50/40') : 'border-slate-200 bg-slate-50/60'} space-y-2.5">
            <div class="flex items-center justify-between gap-2">
              <span class="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded bg-slate-200/80 text-slate-700">
                ${getTypeLabel(q.type, lang)}
              </span>
              <span class="text-[11px] font-bold text-slate-500">#${orderIdx + 1}</span>
            </div>
            <p class="text-sm font-bold text-slate-900 leading-snug">${q.question[lang]}</p>
            <div class="space-y-1.5">
        `;

        q.options.forEach((opt, optIdx) => {
          const isSelected = chosen === optIdx;
          let cls = 'bg-white border-slate-200 text-slate-800 hover:border-blue-400';
          if (submitted) {
            if (optIdx === q.correctIndex) {
              cls = 'bg-emerald-50 border-emerald-500 text-emerald-900 font-bold';
            } else if (isSelected && optIdx !== q.correctIndex) {
              cls = 'bg-rose-50 border-rose-400 text-rose-900';
            }
          } else if (isSelected) {
            cls = 'bg-blue-50 border-blue-600 text-blue-900 font-bold';
          }

          html += `
            <button data-q="${qIdx}" data-opt="${optIdx}" ${submitted ? 'disabled' : ''}
              class="quiz-opt-btn w-full text-left px-3 py-2 rounded-lg border text-xs transition-all flex items-center gap-2 ${cls}">
              <span class="w-5 h-5 rounded-full border flex items-center justify-center text-[10px] font-bold shrink-0 ${isSelected ? 'bg-blue-600 text-white border-blue-600' : 'border-slate-300 text-slate-500'}">
                ${String.fromCharCode(65 + optIdx)}
              </span>
              <span>${opt}</span>
            </button>
          `;
        });

        html += `</div>`;

        if (submitted) {
          html += `
            <div class="p-2.5 rounded-lg text-xs ${isCorrect ? 'bg-emerald-100/70 text-emerald-900' : 'bg-orange-100/80 text-orange-950'}">
              <strong>${isCorrect ? (lang === 'id' ? '✓ Tepat!' : '✓ Correct!') : (lang === 'id' ? '✗ Belum tepat.' : '✗ Incorrect.')}</strong>
              ${q.explanation[lang]}
            </div>
          `;
        }

        html += `</div>`;
      });

      // Summary / Action buttons
      if (!submitted) {
        html += `
          <div class="flex items-center justify-between pt-1">
            <span class="text-xs text-slate-500">${lang === 'id' ? `Jawab semua (${totalQ} soal) lalu periksa.` : `Answer all ${totalQ} questions to submit.`}</span>
            <button id="quiz-submit-btn" ${allAnswered ? '' : 'disabled'}
              class="px-4 py-2 rounded-xl text-xs font-bold transition-all ${allAnswered ? 'bg-blue-600 hover:bg-blue-700 text-white shadow-sm cursor-pointer' : 'bg-slate-200 text-slate-400 cursor-not-allowed'}">
              ${lang === 'id' ? 'Periksa Jawaban' : 'Check Answers'}
            </button>
          </div>
        `;
      } else {
        // Calculate score across full lesson quiz
        const correctTotal = questions.filter((q, idx) => selectedAnswers[idx] === q.correctIndex).length;
        const pct = Math.round((correctTotal / questions.length) * 100);
        const wrongIndices = questions
          .map((q, idx) => (selectedAnswers[idx] !== q.correctIndex ? idx : -1))
          .filter((idx) => idx !== -1);

        html += `
          <div class="p-3.5 rounded-xl border ${pct >= 80 ? 'bg-emerald-50 border-emerald-300 text-emerald-950' : 'bg-orange-50 border-orange-300 text-orange-950'} flex flex-wrap items-center justify-between gap-3">
            <div>
              <div class="text-sm font-extrabold">
                ${lang === 'id' ? `Skor Anda: ${pct}% (${correctTotal}/${questions.length} benar)` : `Your Score: ${pct}% (${correctTotal}/${questions.length} correct)`}
              </div>
              <div class="text-xs mt-0.5">
                ${pct >= 80
                  ? (lang === 'id' ? '🎉 Selamat! Status pelajaran meningkat menjadi MASTERED.' : '🎉 Great job! Lesson status updated to MASTERED.')
                  : (lang === 'id' ? '⚠️ Skor < 80% (Status: Needs Review). Coba ulangi soal yang salah!' : '⚠️ Score < 80% (Status: Needs Review). Retry the missed questions!')}
              </div>
            </div>
            <div class="flex gap-2">
              ${wrongIndices.length > 0 ? `
                <button id="quiz-retry-wrong-btn" class="px-3 py-1.5 rounded-lg text-xs font-bold bg-orange-600 hover:bg-orange-700 text-white">
                  ${lang === 'id' ? `Ulangi yang Salah (${wrongIndices.length})` : `Retry Incorrect (${wrongIndices.length})`}
                </button>
              ` : ''}
              <button id="quiz-reset-all-btn" class="px-3 py-1.5 rounded-lg text-xs font-bold bg-white border border-slate-300 text-slate-700 hover:bg-slate-100">
                ${lang === 'id' ? 'Ulangi Semua' : 'Retake All'}
              </button>
            </div>
          </div>
        `;
      }

      html += `</div>`;
      container.innerHTML = html;

      // Wire events
      container.querySelectorAll('.quiz-opt-btn').forEach((btn) => {
        btn.onclick = () => {
          if (submitted) return;
          const qIdx = Number(btn.getAttribute('data-q'));
          const optIdx = Number(btn.getAttribute('data-opt'));
          selectedAnswers[qIdx] = optIdx;
          draw();
        };
      });

      const subBtn = document.getElementById('quiz-submit-btn');
      if (subBtn) {
        subBtn.onclick = async () => {
          submitted = true;
          const correctTotal = questions.filter((q, idx) => selectedAnswers[idx] === q.correctIndex).length;
          const pct = Math.round((correctTotal / questions.length) * 100);
          if (typeof LearningEngine !== 'undefined') {
            progressRecord = await LearningEngine.recordQuizAttempt(lesson.id, lesson.title[lang], pct);
          }
          draw();
          if (typeof onScoreSaved === 'function') onScoreSaved(pct, progressRecord);
        };
      }

      const retryWrongBtn = document.getElementById('quiz-retry-wrong-btn');
      if (retryWrongBtn) {
        retryWrongBtn.onclick = () => {
          const wrong = questions
            .map((q, idx) => (selectedAnswers[idx] !== q.correctIndex ? idx : -1))
            .filter((idx) => idx !== -1);
          wrong.forEach((idx) => delete selectedAnswers[idx]);
          activeIndices = wrong;
          submitted = false;
          draw();
        };
      }

      const resetAllBtn = document.getElementById('quiz-reset-all-btn');
      if (resetAllBtn) {
        resetAllBtn.onclick = () => {
          Object.keys(selectedAnswers).forEach((k) => delete selectedAnswers[k]);
          activeIndices = questions.map((_, i) => i);
          submitted = false;
          draw();
        };
      }
    }

    draw();
  }

  global.QuizComponent = { renderQuiz };
})(window);

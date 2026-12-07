/**
 * DS Pocket — Learning Engine Service
 * Computes lesson statuses, mastery rules (>=80% mastered, <80% needs_review),
 * phase/module progress, recommended next lesson, and recently studied items.
 */
(function (global) {
  const STATUS = {
    NOT_STARTED: 'not_started',
    IN_PROGRESS: 'in_progress',
    COMPLETED: 'completed',
    MASTERED: 'mastered',
    NEEDS_REVIEW: 'needs_review'
  };

  const LearningEngine = {
    STATUS,

    getAllLessons(curriculum) {
      const list = [];
      if (!curriculum || !Array.isArray(curriculum.phases)) return list;
      curriculum.phases.forEach((phase) => {
        phase.modules.forEach((mod) => {
          mod.lessons.forEach((lesson) => {
            list.push({
              ...lesson,
              moduleId: mod.id,
              moduleCode: mod.code,
              moduleTitle: mod.title,
              phaseId: phase.id,
              phaseNumber: phase.number,
              phaseTitle: phase.title
            });
          });
        });
      });
      return list;
    },

    findLessonById(curriculum, lessonId) {
      const all = this.getAllLessons(curriculum);
      return all.find((l) => l.id === lessonId) || all[0] || null;
    },

    computeStatus(record) {
      if (!record || !record.status) return STATUS.NOT_STARTED;
      if (record.bestScore !== null && record.bestScore !== undefined) {
        if (record.bestScore >= 80 && (record.status === STATUS.COMPLETED || record.status === STATUS.MASTERED)) {
          return STATUS.MASTERED;
        }
        if (record.bestScore < 80 && record.attempts > 0) {
          return STATUS.NEEDS_REVIEW;
        }
      }
      return record.status;
    },

    isDoneStatus(status) {
      return status === STATUS.COMPLETED || status === STATUS.MASTERED;
    },

    async markLessonOpened(lessonId, lessonTitle) {
      const rec = await StorageService.getLessonProgress(lessonId);
      const next = {
        ...rec,
        lessonId,
        status: rec.status === STATUS.NOT_STARTED ? STATUS.IN_PROGRESS : rec.status,
        lastStudied: new Date().toISOString()
      };
      await StorageService.saveLessonProgress(next);
      StorageService.setPref(StorageService.PREF_KEYS.LAST_LESSON, lessonId);
      return next;
    },

    async toggleLessonComplete(lessonId, lessonTitle) {
      const rec = await StorageService.getLessonProgress(lessonId);
      const isCurrentlyDone = this.isDoneStatus(rec.status);
      let nextStatus;
      if (isCurrentlyDone) {
        nextStatus = rec.attempts > 0 && rec.bestScore < 80 ? STATUS.NEEDS_REVIEW : STATUS.IN_PROGRESS;
      } else {
        if (rec.bestScore !== null && rec.bestScore >= 80) {
          nextStatus = STATUS.MASTERED;
        } else if (rec.bestScore !== null && rec.bestScore < 80 && rec.attempts > 0) {
          nextStatus = STATUS.COMPLETED;
        } else {
          nextStatus = STATUS.COMPLETED;
        }
      }
      const activities = new Set(rec.completedActivities || []);
      if (!isCurrentlyDone) activities.add('reading');
      else activities.delete('reading');

      const updated = {
        ...rec,
        lessonId,
        status: nextStatus,
        completedActivities: Array.from(activities),
        lastStudied: new Date().toISOString()
      };
      await StorageService.saveLessonProgress(updated);
      if (!isCurrentlyDone) {
        await StorageService.addHistoryEvent('lesson_complete', lessonId, lessonTitle, `Status: ${nextStatus}`);
      }
      return updated;
    },

    async recordQuizAttempt(lessonId, lessonTitle, scorePercent) {
      const rec = await StorageService.getLessonProgress(lessonId);
      const bestScore = rec.bestScore === null || rec.bestScore === undefined
        ? scorePercent
        : Math.max(rec.bestScore, scorePercent);

      const activities = new Set(rec.completedActivities || []);
      activities.add('quiz');

      let nextStatus;
      if (bestScore >= 80) {
        nextStatus = STATUS.MASTERED;
        activities.add('reading');
      } else {
        nextStatus = STATUS.NEEDS_REVIEW;
      }

      const updated = {
        ...rec,
        lessonId,
        status: nextStatus,
        bestScore,
        attempts: (rec.attempts || 0) + 1,
        completedActivities: Array.from(activities),
        lastStudied: new Date().toISOString()
      };
      await StorageService.saveLessonProgress(updated);
      await StorageService.addHistoryEvent(
        'quiz_attempt',
        lessonId,
        lessonTitle,
        `Score: ${scorePercent}% (Best: ${bestScore}%)`
      );
      return updated;
    },

    async recordActivity(lessonId, activityName) {
      const rec = await StorageService.getLessonProgress(lessonId);
      const activities = new Set(rec.completedActivities || []);
      activities.add(activityName);
      const updated = {
        ...rec,
        lessonId,
        status: rec.status === STATUS.NOT_STARTED ? STATUS.IN_PROGRESS : rec.status,
        completedActivities: Array.from(activities),
        lastStudied: new Date().toISOString()
      };
      await StorageService.saveLessonProgress(updated);
      return updated;
    },

    getStats(curriculum, progressMap) {
      const allLessons = this.getAllLessons(curriculum);
      const total = allLessons.length;
      let completed = 0;
      let mastered = 0;
      let needsReview = 0;
      let inProgress = 0;
      const quizScores = [];

      allLessons.forEach((l) => {
        const rec = progressMap[l.id];
        const status = this.computeStatus(rec);
        if (status === STATUS.MASTERED) {
          mastered++;
          completed++;
        } else if (status === STATUS.COMPLETED) {
          completed++;
        } else if (status === STATUS.NEEDS_REVIEW) {
          needsReview++;
        } else if (status === STATUS.IN_PROGRESS) {
          inProgress++;
        }
        if (rec && rec.bestScore !== null && rec.bestScore !== undefined) {
          quizScores.push(rec.bestScore);
        }
      });

      const avgQuiz = quizScores.length > 0
        ? Math.round(quizScores.reduce((a, b) => a + b, 0) / quizScores.length)
        : 0;

      const phaseStats = curriculum.phases.map((phase) => {
        let pTotal = 0;
        let pDone = 0;
        let pMastered = 0;
        phase.modules.forEach((m) => {
          m.lessons.forEach((l) => {
            pTotal++;
            const st = this.computeStatus(progressMap[l.id]);
            if (st === STATUS.COMPLETED || st === STATUS.MASTERED) pDone++;
            if (st === STATUS.MASTERED) pMastered++;
          });
        });
        return {
          phaseId: phase.id,
          phaseNumber: phase.number,
          title: phase.title,
          total: pTotal,
          done: pDone,
          mastered: pMastered,
          percent: pTotal > 0 ? Math.round((pDone / pTotal) * 100) : 0
        };
      });

      // Current active phase = first phase not 100% done, else last phase
      const currentPhase = phaseStats.find((p) => p.percent < 100) || phaseStats[phaseStats.length - 1];

      // Recommended next lesson = first lesson not completed/mastered
      const recommendedNext = allLessons.find((l) => {
        const st = this.computeStatus(progressMap[l.id]);
        return st !== STATUS.COMPLETED && st !== STATUS.MASTERED;
      }) || allLessons[0];

      // Recently studied sorted desc
      const recentlyStudied = allLessons
        .filter((l) => progressMap[l.id] && progressMap[l.id].lastStudied)
        .sort((a, b) => new Date(progressMap[b.id].lastStudied) - new Date(progressMap[a.id].lastStudied))
        .slice(0, 4);

      // Lessons needing review
      const reviewList = allLessons.filter((l) => this.computeStatus(progressMap[l.id]) === STATUS.NEEDS_REVIEW);

      return {
        total,
        completed,
        mastered,
        needsReview,
        inProgress,
        percent: total > 0 ? Math.round((completed / total) * 100) : 0,
        avgQuiz,
        quizCount: quizScores.length,
        phaseStats,
        currentPhase,
        recommendedNext,
        recentlyStudied,
        reviewList
      };
    }
  };

  global.LearningEngine = LearningEngine;
})(window);

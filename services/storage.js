/**
 * DS Pocket — Local-First Storage Service (IndexedDB + localStorage)
 * Stores structured learning progress, quiz scores, bookmarks, notes,
 * project milestones, and learning history locally with graceful fallback.
 */
(function (global) {
  const DB_NAME = 'DS_POCKET_DB';
  const DB_VERSION = 1;
  const STORES = {
    LESSON_PROGRESS: 'lesson_progress',
    NOTES_BOOKMARKS: 'notes_bookmarks',
    PROJECT_PROGRESS: 'project_progress',
    LEARNING_HISTORY: 'learning_history'
  };

  const PREF_KEYS = {
    LANG: 'ds_lang',
    LAST_LESSON: 'ds_last_lesson',
    FONT_SIZE: 'ds_font_size',
    LEGACY_COMPLETED: 'ds_completed',
    MIGRATED: 'ds_idb_migrated_v1'
  };

  let dbInstance = null;
  let useMemoryFallback = false;
  const memoryStore = {
    lesson_progress: {},
    notes_bookmarks: {},
    project_progress: {},
    learning_history: []
  };

  function openDatabase() {
    if (dbInstance) return Promise.resolve(dbInstance);
    if (useMemoryFallback || typeof indexedDB === 'undefined') {
      useMemoryFallback = true;
      return Promise.resolve(null);
    }

    return new Promise((resolve) => {
      try {
        const req = indexedDB.open(DB_NAME, DB_VERSION);
        req.onupgradeneeded = (event) => {
          const db = event.target.result;
          if (!db.objectStoreNames.contains(STORES.LESSON_PROGRESS)) {
            db.createObjectStore(STORES.LESSON_PROGRESS, { keyPath: 'lessonId' });
          }
          if (!db.objectStoreNames.contains(STORES.NOTES_BOOKMARKS)) {
            db.createObjectStore(STORES.NOTES_BOOKMARKS, { keyPath: 'lessonId' });
          }
          if (!db.objectStoreNames.contains(STORES.PROJECT_PROGRESS)) {
            db.createObjectStore(STORES.PROJECT_PROGRESS, { keyPath: 'projectId' });
          }
          if (!db.objectStoreNames.contains(STORES.LEARNING_HISTORY)) {
            db.createObjectStore(STORES.LEARNING_HISTORY, { keyPath: 'id', autoIncrement: true });
          }
        };
        req.onsuccess = (event) => {
          dbInstance = event.target.result;
          resolve(dbInstance);
        };
        req.onerror = () => {
          console.warn('IndexedDB unavailable, falling back to localStorage/memory.');
          useMemoryFallback = true;
          resolve(null);
        };
      } catch (err) {
        console.warn('IndexedDB error:', err);
        useMemoryFallback = true;
        resolve(null);
      }
    });
  }

  function loadFallbackFromLS() {
    try {
      const raw = localStorage.getItem('ds_fallback_store');
      if (raw) {
        const parsed = JSON.parse(raw);
        Object.assign(memoryStore, parsed);
      }
    } catch (_) {}
  }

  function saveFallbackToLS() {
    try {
      localStorage.setItem('ds_fallback_store', JSON.stringify(memoryStore));
    } catch (_) {}
  }

  async function idbGetAll(storeName) {
    const db = await openDatabase();
    if (!db) {
      loadFallbackFromLS();
      if (storeName === STORES.LEARNING_HISTORY) return [...memoryStore.learning_history];
      return Object.values(memoryStore[storeName] || {});
    }
    return new Promise((resolve) => {
      try {
        const tx = db.transaction(storeName, 'readonly');
        const store = tx.objectStore(storeName);
        const req = store.getAll();
        req.onsuccess = () => resolve(req.result || []);
        req.onerror = () => resolve([]);
      } catch (_) {
        resolve([]);
      }
    });
  }

  async function idbGet(storeName, key) {
    const db = await openDatabase();
    if (!db) {
      loadFallbackFromLS();
      return (memoryStore[storeName] && memoryStore[storeName][key]) || null;
    }
    return new Promise((resolve) => {
      try {
        const tx = db.transaction(storeName, 'readonly');
        const req = tx.objectStore(storeName).get(key);
        req.onsuccess = () => resolve(req.result || null);
        req.onerror = () => resolve(null);
      } catch (_) {
        resolve(null);
      }
    });
  }

  async function idbPut(storeName, item) {
    const db = await openDatabase();
    if (!db) {
      loadFallbackFromLS();
      if (storeName === STORES.LEARNING_HISTORY) {
        memoryStore.learning_history.push({ ...item, id: Date.now() + Math.random() });
        if (memoryStore.learning_history.length > 200) {
          memoryStore.learning_history = memoryStore.learning_history.slice(-200);
        }
      } else {
        const key = item.lessonId || item.projectId;
        memoryStore[storeName][key] = item;
      }
      saveFallbackToLS();
      return item;
    }
    return new Promise((resolve) => {
      try {
        const tx = db.transaction(storeName, 'readwrite');
        const req = tx.objectStore(storeName).put(item);
        req.onsuccess = () => resolve(item);
        req.onerror = () => resolve(item);
      } catch (_) {
        resolve(item);
      }
    });
  }

  async function idbClearAll() {
    const db = await openDatabase();
    if (!db) {
      memoryStore.lesson_progress = {};
      memoryStore.notes_bookmarks = {};
      memoryStore.project_progress = {};
      memoryStore.learning_history = [];
      saveFallbackToLS();
      return;
    }
    const names = Object.values(STORES);
    return new Promise((resolve) => {
      try {
        const tx = db.transaction(names, 'readwrite');
        names.forEach((n) => tx.objectStore(n).clear());
        tx.oncomplete = () => resolve(true);
        tx.onerror = () => resolve(false);
      } catch (_) {
        resolve(false);
      }
    });
  }

  // Migrate legacy ds_completed IDs cleanly once
  async function migrateLegacyProgress(legacyIdMap) {
    try {
      if (localStorage.getItem(PREF_KEYS.MIGRATED)) return;
      const raw = localStorage.getItem(PREF_KEYS.LEGACY_COMPLETED);
      if (raw) {
        const oldIds = JSON.parse(raw);
        if (Array.isArray(oldIds) && oldIds.length > 0) {
          const now = new Date().toISOString();
          for (const oldId of oldIds) {
            const targetId = (legacyIdMap && legacyIdMap[oldId]) || oldId;
            const existing = await idbGet(STORES.LESSON_PROGRESS, targetId);
            if (!existing) {
              await idbPut(STORES.LESSON_PROGRESS, {
                lessonId: targetId,
                status: 'completed',
                bestScore: null,
                attempts: 0,
                completedActivities: ['reading'],
                lastStudied: now
              });
            }
          }
        }
      }
      localStorage.setItem(PREF_KEYS.MIGRATED, '1');
    } catch (e) {
      console.warn('Legacy migration skipped:', e);
    }
  }

  const StorageService = {
    STORES,
    PREF_KEYS,

    async init(legacyIdMap) {
      await openDatabase();
      await migrateLegacyProgress(legacyIdMap);
      return true;
    },

    getPref(key, fallback) {
      try {
        const val = localStorage.getItem(key);
        return val !== null ? val : fallback;
      } catch (_) {
        return fallback;
      }
    },

    setPref(key, value) {
      try {
        localStorage.setItem(key, value);
      } catch (_) {}
    },

    async getAllLessonProgress() {
      const list = await idbGetAll(STORES.LESSON_PROGRESS);
      const map = {};
      list.forEach((item) => { map[item.lessonId] = item; });
      return map;
    },

    async getLessonProgress(lessonId) {
      return (await idbGet(STORES.LESSON_PROGRESS, lessonId)) || {
        lessonId,
        status: 'not_started',
        bestScore: null,
        attempts: 0,
        completedActivities: [],
        lastStudied: null
      };
    },

    async saveLessonProgress(record) {
      const updated = {
        ...record,
        lastStudied: record.lastStudied || new Date().toISOString()
      };
      return await idbPut(STORES.LESSON_PROGRESS, updated);
    },

    async getAllNotesBookmarks() {
      const list = await idbGetAll(STORES.NOTES_BOOKMARKS);
      const map = {};
      list.forEach((item) => { map[item.lessonId] = item; });
      return map;
    },

    async getNoteBookmark(lessonId) {
      return (await idbGet(STORES.NOTES_BOOKMARKS, lessonId)) || {
        lessonId,
        bookmarked: false,
        note: '',
        updatedAt: null
      };
    },

    async saveNoteBookmark(lessonId, patch) {
      const existing = await this.getNoteBookmark(lessonId);
      const updated = {
        ...existing,
        ...patch,
        lessonId,
        updatedAt: new Date().toISOString()
      };
      return await idbPut(STORES.NOTES_BOOKMARKS, updated);
    },

    async getAllProjectProgress() {
      const list = await idbGetAll(STORES.PROJECT_PROGRESS);
      const map = {};
      list.forEach((item) => { map[item.projectId] = item; });
      return map;
    },

    async getProjectProgress(projectId) {
      return (await idbGet(STORES.PROJECT_PROGRESS, projectId)) || {
        projectId,
        completedMilestones: [],
        status: 'not_started',
        notes: '',
        lastUpdated: null
      };
    },

    async saveProjectProgress(projectId, patch) {
      const existing = await this.getProjectProgress(projectId);
      const updated = {
        ...existing,
        ...patch,
        projectId,
        lastUpdated: new Date().toISOString()
      };
      return await idbPut(STORES.PROJECT_PROGRESS, updated);
    },

    async addHistoryEvent(type, targetId, title, detail) {
      return await idbPut(STORES.LEARNING_HISTORY, {
        type,
        targetId,
        title,
        detail,
        timestamp: new Date().toISOString()
      });
    },

    async getHistory(limit = 50) {
      const all = await idbGetAll(STORES.LEARNING_HISTORY);
      return all.sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp)).slice(0, limit);
    },

    async verifyPersistence() {
      const db = await openDatabase();
      const idbOk = !!db && !useMemoryFallback;
      let lsOk = false;
      try {
        localStorage.setItem('__ds_test__', 'ok');
        lsOk = localStorage.getItem('__ds_test__') === 'ok';
        localStorage.removeItem('__ds_test__');
      } catch (_) {}
      return {
        indexedDB: idbOk,
        localStorage: lsOk,
        mode: idbOk ? 'IndexedDB + localStorage' : 'localStorage Fallback'
      };
    },

    async exportAllData() {
      const [lessons, notes, projects, history] = await Promise.all([
        idbGetAll(STORES.LESSON_PROGRESS),
        idbGetAll(STORES.NOTES_BOOKMARKS),
        idbGetAll(STORES.PROJECT_PROGRESS),
        idbGetAll(STORES.LEARNING_HISTORY)
      ]);
      return {
        exportedAt: new Date().toISOString(),
        app: 'DS Pocket Academy',
        prefs: {
          lang: this.getPref(PREF_KEYS.LANG, 'id'),
          fontSize: this.getPref(PREF_KEYS.FONT_SIZE, 'base')
        },
        lessons,
        notes,
        projects,
        history
      };
    },

    async importAllData(payload) {
      if (!payload || typeof payload !== 'object') throw new Error('Invalid backup JSON');
      await idbClearAll();
      if (Array.isArray(payload.lessons)) {
        for (const item of payload.lessons) await idbPut(STORES.LESSON_PROGRESS, item);
      }
      if (Array.isArray(payload.notes)) {
        for (const item of payload.notes) await idbPut(STORES.NOTES_BOOKMARKS, item);
      }
      if (Array.isArray(payload.projects)) {
        for (const item of payload.projects) await idbPut(STORES.PROJECT_PROGRESS, item);
      }
      if (Array.isArray(payload.history)) {
        for (const item of payload.history) await idbPut(STORES.LEARNING_HISTORY, item);
      }
      return true;
    },

    async resetAllProgress() {
      await idbClearAll();
      try {
        localStorage.removeItem(PREF_KEYS.LEGACY_COMPLETED);
        localStorage.removeItem(PREF_KEYS.LAST_LESSON);
      } catch (_) {}
      return true;
    }
  };

  global.StorageService = StorageService;
})(window);

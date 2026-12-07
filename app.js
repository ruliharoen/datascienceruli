/**
 * DS Pocket — Personal Data Science & Machine Learning Academy
 * Main Application Shell, Navigation Router & State Controller.
 */
(function (global) {
  const state = {
    lang: 'id',
    fontSize: 'base',
    currentView: 'home', // home | learning-path | lesson | playground | projects | progress | settings
    currentLessonId: 'm01-l1',
    progressMap: {},
    noteMap: {},
    projectMap: {},
    history: []
  };

  const NAV_ITEMS = [
    { id: 'home', icon: '🏠', label: { id: 'Beranda', en: 'Home' } },
    { id: 'learning-path', icon: '🗺️', label: { id: 'Jalur Belajar', en: 'Learning Path' } },
    { id: 'lesson', icon: '📖', label: { id: 'Materi Aktif', en: 'Current Lesson' } },
    { id: 'playground', icon: '🐍', label: { id: 'Playground', en: 'Playground' } },
    { id: 'projects', icon: '🛠️', label: { id: 'Proyek', en: 'Projects' } },
    { id: 'progress', icon: '📈', label: { id: 'Progres Saya', en: 'My Progress' } },
    { id: 'settings', icon: '⚙️', label: { id: 'Pengaturan', en: 'Settings' } }
  ];

  async function refreshAllState() {
    const [progressMap, noteMap, projectMap, history] = await Promise.all([
      StorageService.getAllLessonProgress(),
      StorageService.getAllNotesBookmarks(),
      StorageService.getAllProjectProgress(),
      StorageService.getHistory(40)
    ]);
    state.progressMap = progressMap;
    state.noteMap = noteMap;
    state.projectMap = projectMap;
    state.history = history;
    renderApp();
  }

  function navigateTo(viewId) {
    state.currentView = viewId;
    window.scrollTo({ top: 0, behavior: 'smooth' });
    renderApp();
  }

  async function openLesson(lessonId) {
    const lesson = LearningEngine.findLessonById(DS_CURRICULUM, lessonId);
    if (!lesson) return;
    state.currentLessonId = lesson.id;
    state.currentView = 'lesson';
    await LearningEngine.markLessonOpened(lesson.id, lesson.title[state.lang]);
    state.progressMap = await StorageService.getAllLessonProgress();
    window.scrollTo({ top: 0, behavior: 'smooth' });
    renderApp();
  }

  async function toggleLessonComplete(lessonId, lessonTitle) {
    await LearningEngine.toggleLessonComplete(lessonId, lessonTitle);
    await refreshAllState();
  }

  function openPlayground(opts) {
    PlaygroundComponent.openWithCode(opts);
    navigateTo('playground');
  }

  function openDataset(datasetId) {
    PlaygroundComponent.openDataset(datasetId);
    navigateTo('playground');
  }

  function openProject(projectId) {
    ProjectsViewComponent.selectProject(projectId);
    navigateTo('projects');
  }

  function setLanguage(lang) {
    state.lang = lang;
    StorageService.setPref(StorageService.PREF_KEYS.LANG, lang);
    renderApp();
  }

  function setFontSize(sz) {
    state.fontSize = sz;
    StorageService.setPref(StorageService.PREF_KEYS.FONT_SIZE, sz);
    renderApp();
  }

  function renderNav() {
    const stats = LearningEngine.getStats(DS_CURRICULUM, state.progressMap);
    const topNav = document.getElementById('desktop-top-nav');
    const mobileNav = document.getElementById('mobile-bottom-nav');

    if (topNav) {
      topNav.innerHTML = NAV_ITEMS.map((item) => {
        const active = state.currentView === item.id;
        return `
          <button data-nav="${item.id}" class="app-nav-btn px-3 py-1.5 rounded-xl text-xs font-bold transition-all whitespace-nowrap flex items-center gap-1.5 ${
            active
              ? 'bg-blue-600 text-white shadow-xs'
              : 'text-slate-300 hover:text-white hover:bg-slate-800'
          }">
            <span>${item.icon}</span>
            <span>${item.label[state.lang]}</span>
          </button>
        `;
      }).join('');
    }

    if (mobileNav) {
      const mobilePrimary = NAV_ITEMS.filter((n) => n.id !== 'lesson');
      mobileNav.innerHTML = mobilePrimary.map((item) => {
        const active = state.currentView === item.id;
        return `
          <button data-nav="${item.id}" class="app-nav-btn flex flex-col items-center justify-center py-1 px-1.5 rounded-lg ${active ? 'text-blue-700 font-extrabold' : 'text-slate-500 font-semibold'}">
            <span class="text-base leading-none">${item.icon}</span>
            <span class="text-[10px] mt-0.5 truncate max-w-[58px]">${item.label[state.lang]}</span>
          </button>
        `;
      }).join('');
    }

    const headerPct = document.getElementById('header-progress-pill');
    if (headerPct) {
      headerPct.textContent = `${stats.completed}/${stats.total} (${stats.percent}%)`;
    }

    const btnId = document.getElementById('lang-id-btn');
    const btnEn = document.getElementById('lang-en-btn');
    if (btnId && btnEn) {
      btnId.className = `px-2 py-1 text-[11px] font-bold rounded-md transition-colors ${state.lang === 'id' ? 'bg-blue-600 text-white' : 'text-slate-300 hover:text-white'}`;
      btnEn.className = `px-2 py-1 text-[11px] font-bold rounded-md transition-colors ${state.lang === 'en' ? 'bg-blue-600 text-white' : 'text-slate-300 hover:text-white'}`;
    }

    document.querySelectorAll('.app-nav-btn').forEach((btn) => {
      btn.onclick = () => navigateTo(btn.getAttribute('data-nav'));
    });
  }

  function renderApp() {
    renderNav();
    const root = document.getElementById('app-main-view');
    if (!root) return;

    const ctx = {
      curriculum: DS_CURRICULUM,
      currentLessonId: state.currentLessonId,
      progressMap: state.progressMap,
      noteMap: state.noteMap,
      projectMap: state.projectMap,
      history: state.history,
      lang: state.lang,
      fontSize: state.fontSize,
      onNavigate: navigateTo,
      onOpenLesson: openLesson,
      onToggleComplete: toggleLessonComplete,
      onOpenPlayground: openPlayground,
      onOpenDataset: openDataset,
      onOpenProject: openProject,
      onSetLanguage: setLanguage,
      onSetFontSize: setFontSize,
      onRefreshState: refreshAllState
    };

    if (state.currentView === 'home') {
      DashboardComponent.render(root, ctx);
    } else if (state.currentView === 'learning-path') {
      LearningPathComponent.render(root, ctx);
    } else if (state.currentView === 'lesson') {
      LessonViewerComponent.render(root, ctx);
    } else if (state.currentView === 'playground') {
      PlaygroundComponent.render(root, state.lang);
    } else if (state.currentView === 'projects') {
      ProjectsViewComponent.render(root, ctx);
    } else if (state.currentView === 'progress') {
      ProgressViewComponent.render(root, ctx);
    } else if (state.currentView === 'settings') {
      SettingsViewComponent.render(root, ctx);
    }
  }

  async function bootstrap() {
    await StorageService.init(global.LEGACY_ID_MAP);
    state.lang = StorageService.getPref(StorageService.PREF_KEYS.LANG, 'id');
    state.fontSize = StorageService.getPref(StorageService.PREF_KEYS.FONT_SIZE, 'base');
    const lastLesson = StorageService.getPref(StorageService.PREF_KEYS.LAST_LESSON, null);
    if (lastLesson) {
      const found = LearningEngine.findLessonById(DS_CURRICULUM, lastLesson);
      if (found) state.currentLessonId = found.id;
    }

    document.getElementById('lang-id-btn').onclick = () => setLanguage('id');
    document.getElementById('lang-en-btn').onclick = () => setLanguage('en');

    await refreshAllState();

    if ('serviceWorker' in navigator && window.location.protocol !== 'file:') {
      navigator.serviceWorker.register('./sw.js').catch(() => {});
    }
  }

  document.addEventListener('DOMContentLoaded', bootstrap);
  global.DSApp = { navigateTo, openLesson, openPlayground, openDataset };
})(window);

(() => {
  'use strict';

  const API = 'https://api.github.com/users/atepeee';
  let loadedRepos = null;

  const translations = {
    en: {
      'nav.about': 'About', 'nav.work': 'Work', 'nav.stack': 'Stack', 'nav.contact': 'Contact',
      'hero.eyebrow': 'Welcome to my corner of the web',
      'hero.greeting': "Hi, I'm",
      'hero.lead': 'Developer and creator building small, thoughtful things for the web. Always learning, always in progress.',
      'hero.quoteTranslation': 'So much still to do, and so little time left.',
      'hero.workBtn': 'Explore my work',
      'hero.status': 'Building at Atefezrf.ir',
      'stats.repos': 'Public repositories', 'stats.followers': 'Followers',
      'stats.following': 'Following', 'stats.languages': 'Languages here',
      'about.title': 'About me',
      'about.p1': 'I\'m Atepe (Atefe), the person behind <a href="https://atefezrf.ir" class="inline-link">Atefezrf.ir</a>. I enjoy turning ideas into simple, useful things and sharpening my craft with every project.',
      'about.p2': 'This site is my personal home on the internet — a place for my projects, notes, and everything I\'m working on next.',
      'about.factsTitle': 'Quick facts', 'about.factName': 'Name', 'about.factHandle': 'GitHub',
      'about.factSite': 'Website', 'about.factFocus': 'Focus',
      'about.factFocusValue': 'Web development & design',
      'work.title': 'Selected work', 'work.allRepos': 'All repositories ↗',
      'work.fallback': 'My GitHub profile and personal website at Atefezrf.ir.',
      'work.viewRepo': 'View repository ↗',
      'stack.title': 'Stack & tools', 'stack.frontend': 'Frontend', 'stack.other': 'Other & workflow',
      'contact.title': "Let's connect",
      'contact.heading': 'Have an idea or just want to say hello?',
      'contact.text': 'The easiest way to reach me is through GitHub. Drop a note, open an issue, or follow along with what I\'m building.',
      'contact.homeBtn': 'Back to home',
      'footer.made': 'Made with HTML, CSS & JavaScript.'
    },
    fa: {
      'nav.about': 'درباره من', 'nav.work': 'پروژه‌ها', 'nav.stack': 'مهارت‌ها', 'nav.contact': 'ارتباط',
      'hero.eyebrow': 'به گوشهٔ من در اینترنت خوش آمدید',
      'hero.greeting': 'سلام، من',
      'hero.lead': 'توسعه‌دهنده و سازندهٔ چیزهای ساده و کارآمد برای وب؛ همواره در حال یادگیری و پیشرفت.',
      'hero.quoteTranslation': 'هنوز کارهای زیادی هست که باید کرد، و زمانی که باقی مانده کم است.',
      'hero.workBtn': 'پروژه‌های من',
      'hero.status': 'در حال ساخت Atefezrf.ir',
      'stats.repos': 'مخزن عمومی', 'stats.followers': 'دنبال‌کننده',
      'stats.following': 'دنبال‌شده', 'stats.languages': 'زبان در این سایت',
      'about.title': 'درباره من',
      'about.p1': 'من عاطفه (Atepe) هستم، پشت <a href="https://atefezrf.ir" class="inline-link">Atefezrf.ir</a>. دوست دارم ایده‌ها را به چیزهای ساده و مفید تبدیل کنم و با هر پروژه مهارتم را بهبود دهم.',
      'about.p2': 'این سایت خانهٔ شخصی من در اینترنت است؛ جایی برای پروژه‌ها، یادداشت‌ها و آنچه بعداً می‌سازم.',
      'about.factsTitle': 'اطلاعات کوتاه', 'about.factName': 'نام', 'about.factHandle': 'گیت‌هاب',
      'about.factSite': 'وب‌سایت', 'about.factFocus': 'زمینهٔ فعالیت',
      'about.factFocusValue': 'توسعه و طراحی وب',
      'work.title': 'پروژه‌های منتخب', 'work.allRepos': 'همهٔ مخازن ↗',
      'work.fallback': 'پروفایل گیت‌هاب و وب‌سایت شخصی من در Atefezrf.ir.',
      'work.viewRepo': 'مشاهدهٔ مخزن ↗',
      'stack.title': 'ابزارها و مهارت‌ها', 'stack.frontend': 'فرانت‌اند', 'stack.other': 'دیگر ابزارها',
      'contact.title': 'با هم ارتباط بگیریم',
      'contact.heading': 'ایده‌ای دارید یا فقط می‌خواهید سلام کنید؟',
      'contact.text': 'ساده‌ترین راه برای ارتباط با من گیت‌هاب است. پیام بگذارید، ایشو باز کنید یا روند ساخت پروژه‌هایم را دنبال کنید.',
      'contact.homeBtn': 'بازگشت به بالا',
      'footer.made': 'ساخته‌شده با HTML، CSS و JavaScript.'
    },
    ru: {
      'nav.about': 'О себе', 'nav.work': 'Проекты', 'nav.stack': 'Стек', 'nav.contact': 'Контакты',
      'hero.eyebrow': 'Добро пожаловать в мой уголок сети',
      'hero.greeting': 'Привет, я',
      'hero.lead': 'Разработчик и создатель небольших, продуманных вещей для веба. Всегда учусь и двигаюсь вперёд.',
      'hero.quoteTranslation': 'Столько ещё надо сделать, а времени осталось так мало!',
      'hero.workBtn': 'Смотреть проекты',
      'hero.status': 'Создаю Atefezrf.ir',
      'stats.repos': 'Публичных репозиториев', 'stats.followers': 'Подписчиков',
      'stats.following': 'Подписок', 'stats.languages': 'Языков на сайте',
      'about.title': 'О себе',
      'about.p1': 'Я Атепе (Атефе), автор <a href="https://atefezrf.ir" class="inline-link">Atefezrf.ir</a>. Мне нравится превращать идеи в простые и полезные вещи и улучшать свои навыки в каждом проекте.',
      'about.p2': 'Этот сайт — мой личный дом в интернете: место для проектов, заметок и всего, что я планирую сделать дальше.',
      'about.factsTitle': 'Коротко', 'about.factName': 'Имя', 'about.factHandle': 'GitHub',
      'about.factSite': 'Сайт', 'about.factFocus': 'Направление',
      'about.factFocusValue': 'Веб-разработка и дизайн',
      'work.title': 'Избранные проекты', 'work.allRepos': 'Все репозитории ↗',
      'work.fallback': 'Мой профиль на GitHub и личный сайт Atefezrf.ir.',
      'work.viewRepo': 'Открыть репозиторий ↗',
      'stack.title': 'Стек и инструменты', 'stack.frontend': 'Фронтенд', 'stack.other': 'Другое и рабочий процесс',
      'contact.title': 'Свяжемся?',
      'contact.heading': 'Есть идея или просто хотите поздороваться?',
      'contact.text': 'Проще всего написать мне на GitHub: оставьте сообщение, откройте issue или следите за моими проектами.',
      'contact.homeBtn': 'Наверх',
      'footer.made': 'Сделано на HTML, CSS и JavaScript.'
    }
  };

  const html = document.documentElement;
  const themeBtn = document.getElementById('theme-toggle');

  function setTheme(theme) {
    html.dataset.theme = theme;
    try { localStorage.setItem('atepe-theme', theme); } catch (e) {}
    themeBtn.setAttribute('aria-label', theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme');
  }
  setTheme(html.dataset.theme === 'light' ? 'light' : 'dark');
  themeBtn.addEventListener('click', () => setTheme(html.dataset.theme === 'dark' ? 'light' : 'dark'));

  function applyLanguage(lang) {
    const dict = translations[lang] || translations.en;
    html.lang = lang;
    html.dir = lang === 'fa' ? 'rtl' : 'ltr';
    document.title = lang === 'fa' ? 'عاطفه — Atefezrf.ir' : lang === 'ru' ? 'Атепе — Atefezrf.ir' : 'Atepe — Atefezrf.ir';
    document.querySelectorAll('[data-i18n], [data-i18n-html]').forEach((el) => {
      const key = el.dataset.i18n || el.dataset.i18nHtml;
      const value = dict[key];
      if (value === undefined) return;
      if (el.dataset.i18nHtml !== undefined) el.innerHTML = value;
      else el.textContent = value;
    });
    document.querySelectorAll('.lang-btn').forEach((btn) => {
      btn.classList.toggle('is-active', btn.dataset.lang === lang);
    });
    try { localStorage.setItem('atepe-lang', lang); } catch (e) {}
    if (loadedRepos) renderRepos(loadedRepos);
  }

  let currentLang = 'en';
  try { currentLang = localStorage.getItem('atepe-lang') || 'en'; } catch (e) {}
  applyLanguage(translations[currentLang] ? currentLang : 'en');
  document.querySelectorAll('.lang-btn').forEach((btn) => {
    btn.addEventListener('click', () => applyLanguage(btn.dataset.lang));
  });

  document.getElementById('year').textContent = String(new Date().getFullYear());

  // Live GitHub profile data with graceful fallback
  function escapeHtml(value) {
    return String(value || '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  }

  function renderRepos(repos) {
    const dict = translations[html.lang] || translations.en;
    const grid = document.getElementById('repo-grid');
    grid.innerHTML = repos.map((repo) => `
      <article class="repo-card">
        <div class="repo-top">
          <h3>${escapeHtml(repo.name)}</h3>
          <span class="tag">${escapeHtml(repo.language || 'GitHub')}</span>
        </div>
        <p>${escapeHtml(repo.description || dict['work.fallback'])}</p>
        <a href="${escapeHtml(repo.html_url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(dict['work.viewRepo'])}</a>
      </article>
    `).join('');
  }

  async function loadGitHub() {
    try {
      const [profileRes, reposRes] = await Promise.all([
        fetch(API),
        fetch(API + '/repos?sort=updated&per_page=6')
      ]);
      if (!profileRes.ok || !reposRes.ok) return;
      const [profile, repos] = await Promise.all([profileRes.json(), reposRes.json()]);
      document.getElementById('stat-repos').textContent = profile.public_repos ?? '—';
      document.getElementById('stat-followers').textContent = profile.followers ?? '—';
      document.getElementById('stat-following').textContent = profile.following ?? '—';

      if (!Array.isArray(repos) || !repos.length) return;
      loadedRepos = repos;
      renderRepos(repos);
    } catch (e) {
      // Offline or rate-limited: keep the static fallback content
    }
  }
  loadGitHub();
})();

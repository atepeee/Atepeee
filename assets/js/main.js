(() => {
  'use strict';

  const API = 'https://api.github.com/users/atepeee';
  let loadedRepos = null;

  const translations = {
    en: {
      'nav.about': 'About', 'nav.work': 'Work', 'nav.stack': 'Stack', 'nav.contact': 'Contact',
      'hero.eyebrow': 'Welcome to my corner of the web',
      'hero.greeting': "Hi, I'm",
      'hero.roles': 'Vibe Coder · Product Manager · Digital Marketer',
      'hero.lead': 'I turn ideas into working products with AI-assisted vibe coding, shape them as a product manager, and help them grow through digital marketing.',
      'hero.quoteTranslation': 'So much still to do, and so little time left.',
      'hero.workBtn': 'Explore my work',
      'hero.status': 'Building at Atefezrf.ir',
      'stats.repos': 'Public repositories', 'stats.followers': 'Followers',
      'stats.following': 'Following', 'stats.languages': 'Site languages',
      'about.title': 'About me',
      'about.p1': 'I\'m Atepe (Atefe), the person behind <a href="https://atefezrf.ir" class="inline-link">Atefezrf.ir</a>. I work at the intersection of vibe coding, product management, and digital marketing — from the first prototype to getting it in front of people.',
      'about.p2': 'This site is my personal home on the internet — a place for my projects, notes, and everything I\'m working on next.',
      'about.factsTitle': 'Quick facts', 'about.factName': 'Name', 'about.factHandle': 'GitHub',
      'about.factSite': 'Website', 'about.factRole': 'Role', 'about.factRoleValue': 'Vibe Coder · PM · Digital Marketer',
      'about.factLanguages': 'Languages', 'about.factFocus': 'Focus', 'about.factFocusValue': 'Vibe coding, product & growth',
      'work.title': 'Selected work', 'work.allRepos': 'All repositories ↗',
      'work.fallback': 'My GitHub profile and personal website at Atefezrf.ir.',
      'work.viewRepo': 'View repository ↗',
      'stack.title': 'Stack & tools', 'stack.frontend': 'Frontend', 'stack.other': 'Other & workflow',
      'stack.pm': 'Product & marketing', 'stack.languages': 'Spoken languages',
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
      'hero.roles': 'Vibe Coder · مدیر محصول · بازاریاب دیجیتال',
      'hero.lead': 'ایده‌ها را با vibe coding و هوش مصنوعی به محصولی کارآمد تبدیل می‌کنم، به‌عنوان مدیر محصول مسیرش را شکل می‌دهم و با بازاریابی دیجیتال آن را رشد می‌دهم.',
      'hero.quoteTranslation': 'هنوز کارهای زیادی هست که باید کرد، و زمانی که باقی مانده کم است.',
      'hero.workBtn': 'پروژه‌های من',
      'hero.status': 'در حال ساخت Atefezrf.ir',
      'stats.repos': 'مخزن عمومی', 'stats.followers': 'دنبال‌کننده',
      'stats.following': 'دنبال‌شده', 'stats.languages': 'زبان‌های سایت',
      'about.title': 'درباره من',
      'about.p1': 'من عاطفه (Atepe) هستم، پشت <a href="https://atefezrf.ir" class="inline-link">Atefezrf.ir</a>. در تقاطع vibe coding، مدیریت محصول و بازاریابی دیجیتال کار می‌کنم؛ از نخستین نمونهٔ اولیه تا رساندن محصول به مخاطبان.',
      'about.p2': 'این سایت خانهٔ شخصی من در اینترنت است؛ جایی برای پروژه‌ها، یادداشت‌ها و آنچه بعداً می‌سازم.',
      'about.factsTitle': 'اطلاعات کوتاه', 'about.factName': 'نام', 'about.factHandle': 'گیت‌هاب',
      'about.factSite': 'وب‌سایت', 'about.factRole': 'نقش', 'about.factRoleValue': 'Vibe Coder · مدیر محصول · بازاریاب دیجیتال',
      'about.factLanguages': 'زبان‌ها', 'about.factFocus': 'زمینهٔ فعالیت', 'about.factFocusValue': 'Vibe coding، محصول و رشد',
      'work.title': 'پروژه‌های منتخب', 'work.allRepos': 'همهٔ مخازن ↗',
      'work.fallback': 'پروفایل گیت‌هاب و وب‌سایت شخصی من در Atefezrf.ir.',
      'work.viewRepo': 'مشاهدهٔ مخزن ↗',
      'stack.title': 'ابزارها و مهارت‌ها', 'stack.frontend': 'فرانت‌اند', 'stack.other': 'دیگر ابزارها',
      'stack.pm': 'محصول و بازاریابی', 'stack.languages': 'زبان‌های صحبت‌شده',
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
      'hero.roles': 'Vibe Coder · продакт-менеджер · цифровой маркетолог',
      'hero.lead': 'Превращаю идеи в работающие продукты через vibe coding, выстраиваю их как продакт-менеджер и развиваю с помощью цифрового маркетинга.',
      'hero.quoteTranslation': 'Столько ещё надо сделать, а времени осталось так мало!',
      'hero.workBtn': 'Смотреть проекты',
      'hero.status': 'Создаю Atefezrf.ir',
      'stats.repos': 'Публичных репозиториев', 'stats.followers': 'Подписчиков',
      'stats.following': 'Подписок', 'stats.languages': 'Языков на сайте',
      'about.title': 'О себе',
      'about.p1': 'Я Атепе (Атефе), автор <a href="https://atefezrf.ir" class="inline-link">Atefezrf.ir</a>. Работаю на стыке vibe coding, продакт-менеджмента и цифрового маркетинга — от первого прототипа до привлечения аудитории.',
      'about.p2': 'Этот сайт — мой личный дом в интернете: место для проектов, заметок и всего, что я планирую сделать дальше.',
      'about.factsTitle': 'Коротко', 'about.factName': 'Имя', 'about.factHandle': 'GitHub',
      'about.factSite': 'Сайт', 'about.factRole': 'Роль', 'about.factRoleValue': 'Vibe Coder · продакт-менеджер · цифровой маркетолог',
      'about.factLanguages': 'Языки', 'about.factFocus': 'Направление', 'about.factFocusValue': 'Vibe coding, продукт и рост',
      'work.title': 'Избранные проекты', 'work.allRepos': 'Все репозитории ↗',
      'work.fallback': 'Мой профиль на GitHub и личный сайт Atefezrf.ir.',
      'work.viewRepo': 'Открыть репозиторий ↗',
      'stack.title': 'Стек и инструменты', 'stack.frontend': 'Фронтенд', 'stack.other': 'Другое и рабочий процесс',
      'stack.pm': 'Продукт и маркетинг', 'stack.languages': 'Языки общения',
      'contact.title': 'Свяжемся?',
      'contact.heading': 'Есть идея или просто хотите поздороваться?',
      'contact.text': 'Проще всего написать мне на GitHub: оставьте сообщение, откройте issue или следите за моими проектами.',
      'contact.homeBtn': 'Наверх',
      'footer.made': 'Сделано на HTML, CSS и JavaScript.'
    },
    de: {
      'nav.about': 'Über mich', 'nav.work': 'Projekte', 'nav.stack': 'Stack', 'nav.contact': 'Kontakt',
      'hero.eyebrow': 'Willkommen in meiner Ecke im Netz',
      'hero.greeting': 'Hallo, ich bin',
      'hero.roles': 'Vibe Coder · Product Manager · Digital Marketer',
      'hero.lead': 'Ich verwandle Ideen mit KI-gestütztem Vibe Coding in funktionierende Produkte, gestalte sie als Product Manager und lasse sie durch Digital Marketing wachsen.',
      'hero.quoteTranslation': 'So viel bleibt noch zu tun, und so wenig Zeit ist übrig.',
      'hero.workBtn': 'Projekte entdecken',
      'hero.status': 'Baue an Atefezrf.ir',
      'stats.repos': 'Öffentliche Repositories', 'stats.followers': 'Follower',
      'stats.following': 'Folgt', 'stats.languages': 'Seitensprachen',
      'about.title': 'Über mich',
      'about.p1': 'Ich bin Atepe (Atefe), der Mensch hinter <a href="https://atefezrf.ir" class="inline-link">Atefezrf.ir</a>. Ich arbeite an der Schnittstelle von Vibe Coding, Produktmanagement und Digital Marketing — vom ersten Prototyp bis zum Publikum.',
      'about.p2': 'Diese Seite ist mein persönliches Zuhause im Internet: ein Ort für meine Projekte, Notizen und alles, was als Nächstes entsteht.',
      'about.factsTitle': 'Kurz gesagt', 'about.factName': 'Name', 'about.factHandle': 'GitHub',
      'about.factSite': 'Website', 'about.factRole': 'Rolle', 'about.factRoleValue': 'Vibe Coder · Product Manager · Digital Marketer',
      'about.factLanguages': 'Sprachen', 'about.factFocus': 'Fokus', 'about.factFocusValue': 'Vibe Coding, Produkt & Wachstum',
      'work.title': 'Ausgewählte Arbeiten', 'work.allRepos': 'Alle Repositories ↗',
      'work.fallback': 'Mein GitHub-Profil und meine persönliche Website Atefezrf.ir.',
      'work.viewRepo': 'Repository ansehen ↗',
      'stack.title': 'Stack & Werkzeuge', 'stack.frontend': 'Frontend', 'stack.other': 'Sonstiges & Workflow',
      'stack.pm': 'Produkt & Marketing', 'stack.languages': 'Gesprochene Sprachen',
      'contact.title': 'Lass uns verbinden',
      'contact.heading': 'Hast du eine Idee oder willst einfach Hallo sagen?',
      'contact.text': 'Am einfachsten erreichst du mich über GitHub. Schreib eine Nachricht, öffne ein Issue oder verfolge, was ich baue.',
      'contact.homeBtn': 'Nach oben',
      'footer.made': 'Gemacht mit HTML, CSS & JavaScript.'
    }
  };

  const pageTitles = {
    en: 'Atepe — Atefezrf.ir',
    fa: 'عاطفه — Atefezrf.ir',
    ru: 'Атепе — Atefezrf.ir',
    de: 'Atepe — Atefezrf.ir'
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
    document.title = pageTitles[lang] || pageTitles.en;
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

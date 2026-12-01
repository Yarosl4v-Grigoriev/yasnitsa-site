(() => {
  const aliases = ['www.yasnitsa.ru', 'xn--80apop1a4c.xn--p1ai', 'www.xn--80apop1a4c.xn--p1ai', 'ясница.рф', 'www.ясница.рф'];
  if (aliases.includes(location.hostname.toLowerCase())) {
    location.replace('https://yasnitsa.ru' + location.pathname + location.search + location.hash);
  }
  const root = document.documentElement;
  const browserLanguage = navigator.languages?.[0] || navigator.language || '';
  let language = /^ru(?:-|$)/i.test(browserLanguage) ? 'ru' : 'en';
  let theme;
  try {
    const savedLanguage = localStorage.getItem('yasnitsa-lang');
    if (savedLanguage === 'ru' || savedLanguage === 'en') language = savedLanguage;
    theme = localStorage.getItem('yasnitsa-theme');
  } catch { /* Use browser preferences when storage is disabled. */ }

  root.dataset.language = language;
  root.dataset.theme = ['light', 'dark'].includes(theme)
    ? theme : matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  if (language === 'en' && root.hasAttribute('data-bilingual-site')) {
    root.dataset.translating = '';
    setTimeout(() => delete root.dataset.translating, 2000);
  }
})();

(() => {
 const list = document.getElementById('news-list');
 if (!list) return;
 const de = document.documentElement.lang.startsWith('de');
 const lang = de ? 'de' : 'en';
 const localized = value => typeof value === 'string' ? value : value?.[lang] || value?.en || '';
 const node = (tag, text) => { const el = document.createElement(tag); el.textContent = text; return el; };
 fetch('content/culture-news.json', {cache:'no-store'}).then(response => {
  if (!response.ok) throw new Error('News unavailable');
  return response.json();
 }).then(data => {
  if (!Array.isArray(data.articles)) throw new Error('Invalid news file');
  const articles = data.articles.filter(a => a.published !== false && localized(a.title) && /^\d{4}-\d{2}-\d{2}$/.test(a.date)).sort((a,b) => b.date.localeCompare(a.date));
  const fragment = document.createDocumentFragment();
  for (const article of articles) {
   const card = node('article',''); card.className='news-card';
   const time = node('time',new Intl.DateTimeFormat(de?'de-CH':'en-GB',{dateStyle:'long',timeZone:'UTC'}).format(new Date(article.date+'T12:00:00Z'))); time.dateTime=article.date;
   card.append(time,node('h2',localized(article.title)),node('p',localized(article.summary)));
   try {
    const url = new URL(article.sourceUrl);
    if (['https:','http:'].includes(url.protocol)) {
     const link=node('a',(de?'Quelle: ':'Source: ')+(article.sourceName || url.hostname)+' ↗');
     link.href=url.href;link.target='_blank';link.rel='noopener noreferrer';card.append(link);
    }
   } catch (_) {}
   fragment.append(card);
  }
  if (articles.length) list.replaceChildren(fragment);
 }).catch(() => { list.replaceChildren(node('p',de?'Die Beiträge konnten nicht geladen werden. Bitte versuche es später erneut.':'The stories could not be loaded. Please try again later.')); });
})();

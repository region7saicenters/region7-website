(() => {
  const page = location.pathname.split('/').pop().replace(/\.html$/, '');
  const archivedPages = new Set([
    'devotion',
    'service',
    'sse',
    'young-adults',
    'womens-wing',
    'initiatives'
  ]);
  const anchor = decodeURIComponent(location.hash.slice(1));

  if (!anchor || !archivedPages.has(page) || document.getElementById(anchor)) return;

  location.replace('archive/' + page + '.html#' + encodeURIComponent(anchor));
})();

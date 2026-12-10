(() => {
  const legacyHosts = new Set([
    'region7saicenters.org',
    'www.region7saicenters.org',
    'us.sathyasai.org',
    'www.saispiritualeducation.us',
    'saispiritualeducation.us',
    'www.saispiritualeducation.net',
    'saispiritualeducation.net'
  ]);

  for (const link of document.querySelectorAll('main a[href], dialog a[href]')) {
    let url;
    try {
      url = new URL(link.href, location.href);
    } catch {
      continue;
    }
    const archivedForm =
      url.hostname === 'forms.gle' ||
      (url.hostname === 'docs.google.com' && url.pathname.startsWith('/forms/'));
    if (archivedForm) {
      link.removeAttribute('href');
      link.removeAttribute('target');
      link.setAttribute('aria-disabled', 'true');
      link.classList.add('archiveUnavailable');
      link.title = 'This archived form is no longer offered as a current action.';
    } else if (url.protocol === 'http:' || legacyHosts.has(url.hostname)) {
      link.classList.add('archiveLegacyLink');
      link.title = 'Archived link. Availability has not been confirmed.';
    }
  }
})();

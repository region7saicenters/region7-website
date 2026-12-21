(() => {
  const groups = [...document.querySelectorAll('#primary-nav .finderMenu')];
  for (const group of groups) {
  const disclosure = group.querySelector('details');
  const toggle = disclosure.querySelector('summary');
  const mainToggle = document.querySelector('.menu7');
  const hover = matchMedia('(min-width: 961px) and (hover: hover)');
  disclosure.addEventListener('toggle', () => {
    if (disclosure.open) for (const other of groups) if (other !== group) other.querySelector('details').open = false;
  });
  let leaveTimer;
  group.querySelector(':scope > a').addEventListener('pointerenter', e => {
    if (hover.matches && e.pointerType === 'mouse') disclosure.open = true;
  });
  group.addEventListener('pointerenter', () => clearTimeout(leaveTimer));
  group.addEventListener('pointerleave', () => {
    if (hover.matches && !group.contains(document.activeElement)) leaveTimer = setTimeout(() => disclosure.open = false, 180);
  });
  group.querySelector('.finderChildren')?.addEventListener('click', e => {
    if (e.target.closest('a')) disclosure.open = false;
  });
  group.addEventListener('focusout', e => {
    if (!group.contains(e.relatedTarget)) disclosure.open = false;
  });
  document.addEventListener('pointerdown', e => {
    if (!group.contains(e.target)) disclosure.open = false;
  });
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && disclosure.open) {
      disclosure.open = false;
      if (group.contains(document.activeElement)) toggle.focus();
      e.stopImmediatePropagation();
    }
  }, true);
  if (mainToggle) new MutationObserver(() => {
    if (mainToggle.getAttribute('aria-expanded') !== 'true') disclosure.open = false;
  }).observe(mainToggle, {attributes:true,attributeFilter:['aria-expanded']});
  }
})();

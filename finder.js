// The directory remains a readable list of native disclosures without scripts or tiles.
(function () {
  const data = window.R7_CENTERS;
  if (!data) return;
  const input = document.querySelector('#place-query');
  const list = document.querySelector('.place-list');
  const status = document.querySelector('#match-count');
  const buttons = Array.from(document.querySelectorAll('[data-frame]'));
  // Tri-Valley meets in a private home. Use the city reference point for discovery.
  const pleasanton = window.R7_GEO?.cities['Pleasanton, CA'];
  const byId = new Map(data.map(c => [c.id, c.id === 'tri-valley' && pleasanton
    ? { ...c, lat: pleasanton[0], lon: pleasanton[1] } : c]));
  const normalized = value => value.toLowerCase().normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]/g, '');
  const entries = Array.from(list.children, row => {
    const title = row.querySelector('summary strong').textContent;
    const city = row.querySelector('summary small').textContent.split(' · ')[0];
    return { row, center: byId.get(row.id), title: normalized(title), city: normalized(city.split(',')[0]) };
  });
  const geography = window.R7_GEO || { cities: {}, zips: {} };
  const places = new Map();
  for (const [label, point] of Object.entries(geography.cities)) {
    const [city, state] = label.split(', ');
    const item = { label, point };
    places.set(normalized(label), item);
    places.set(normalized(city + (state === 'CA' ? ' California' : ' Nevada')), item);
    if (!places.has(normalized(city)) || state === 'CA') places.set(normalized(city), item);
  }
  function miles([latitude, longitude], center) {
    const rad = Math.PI / 180;
    const a = Math.sin((center.lat - latitude) * rad / 2) ** 2 +
      Math.cos(latitude * rad) * Math.cos(center.lat * rad) * Math.sin((center.lon - longitude) * rad / 2) ** 2;
    return 7918 * Math.asin(Math.sqrt(a));
  }
  const areas = {
    all: () => true,
    bay: c => c.lat >= 37.27 && c.lat <= 37.89 && c.lon >= -122.51 && c.lon <= -121.74,
    valley: c => c.lat >= 36.8 && c.lat <= 38.66 && c.lon >= -121.6 && c.lon <= -119.7,
    reno: c => c.id === 'reno-nv'
  };
  let selected = entries;
  let searchOrigin;
  let active;
  let map;
  function display(results, message, area, origin) {
    selected = results;
    searchOrigin = origin;
    active = null;
    const visible = new Set(results.map(e => e.row.id));
    for (const {row} of entries) {
      row.open = false;
      row.hidden = !visible.has(row.id);
    }
    for (const {row, distance} of results) {
      row.querySelector('.miles').textContent = distance == null ? '' : distance < 1 ? '< 1 mi' : '~' + Math.round(distance) + ' mi';
      list.append(row);
    }
    list.scrollTop = 0;
    status.textContent = message;
    const clearButton = document.querySelector('.finderMapSide #clear-finder');
    if (clearButton) clearButton.hidden = !input.value && area === 'all';
    buttons.forEach(b => b.setAttribute('aria-pressed', String(b.dataset.frame === area)));
    map?.show(results.map(e => e.center), origin);
  }
  function filter(area = 'all') {
    const text = input.value.trim();
    const key = normalized(text);
    const zip = geography.zips[key];
    const origin = zip ? { label: (zip[0] ? zip[0] + ' ' : '') + key, point: zip.slice(1) } : places.get(key);
    if (!text) {
      const rows = entries.filter(e => areas[area](e.center));
      display(rows, rows.length === 1 ? '1 location' : rows.length + ' centers and groups', area);
    } else if (origin) {
      const ranked = entries.map(e => ({ ...e, distance: miles(origin.point, e.center) }))
        .sort((a,b) => a.distance - b.distance);
      const nearby = ranked.filter(e => e.distance <= 50 || e.title === key || e.city === key).slice(0, 5);
      const closest = nearby.length ? nearby : ranked.slice(0, 1);
      display(closest, (nearby.length ? 'Near ' : 'Closest in Region 7 to ') + origin.label, '', origin);
    } else {
      const found = entries.filter(e => key && (e.title.includes(key) || e.city.includes(key)));
      const note = /^\d{1,4}$/.test(text) ? 'Enter all five ZIP digits.' : 'No match. Try a nearby city or reset the list.';
      display(found, found.length ? found.length + (found.length === 1 ? ' match' : ' matches') : note, '');
    }
  }
  function select(id, scroll) {
    const entry = entries.find(e => e.row.id === id);
    if (!entry) return;
    if (entry.row.hidden) { input.value = ''; filter(); }
    if (active && active !== entry) active.row.open = false;
    active = entry;
    entry.row.open = true;
    const top = entry.row.getBoundingClientRect().top - list.getBoundingClientRect().top;
    list.scrollTop += top;
    if (scroll) {
      entry.row.querySelector('summary').focus({preventScroll:true});
      if (list.closest('.finder-layout')?.querySelector('.finderMapSide') || matchMedia('(max-width: 760px)').matches) entry.row.scrollIntoView({block:'start',behavior:'instant'});
      else if (list.getBoundingClientRect().top < 72 || list.getBoundingClientRect().top > innerHeight * .55)
        document.querySelector('.finder-layout').scrollIntoView({block:'start',behavior:'instant'});
    }
    map?.focus(entry.center);
    history.replaceState(null,'','#' + id);
  }
  function clearAnchor() {
    if (location.hash) history.replaceState(null,'',location.pathname + location.search);
  }
  list.addEventListener('click', event => {
    const summary = event.target.closest('.place-row > summary');
    if (!summary) return;
    const row = summary.parentElement;
    event.preventDefault();
    if (row.open) {
      row.open = false;
      active = null;
      clearAnchor();
      map?.show(selected.map(e => e.center), searchOrigin);
    } else select(row.id, false);
  });
  input.addEventListener('input', () => { clearAnchor(); filter(); });
  function reset(area) { input.value = ''; clearAnchor(); filter(area); }
  document.querySelector('#clear-finder').addEventListener('click', () => { reset('all'); input.focus(); });
  buttons.forEach(b => b.addEventListener('click', () => reset(b.dataset.frame)));
  document.querySelector('.finder-tools').hidden = false;
  window.R7Finder = {
    select: id => select(id, true),
    attach(adapter) {
      map = adapter;
      map.show(selected.map(e => e.center), searchOrigin);
      if (active) map.focus(active.center);
    }
  };
  function followLink() { select(location.hash.slice(1), true); }
  window.addEventListener('hashchange', followLink);
  followLink();
})();

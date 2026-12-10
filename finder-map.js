(function () {
  if (!window.L || !window.R7Finder) return;
  const figure = document.querySelector('#map');
  figure.hidden = false;
  const map = L.map('local-map', { zoomSnap: .1, scrollWheelZoom: false, maxZoom: 16 });
  const tiles = L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
    maxZoom: 19,
    attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
  });
  let loaded = false;
  tiles.on('tileload', () => { loaded = true; });
  tiles.on('load', () => { if (!loaded) figure.hidden = true; });
  const markers = L.layerGroup().addTo(map);
  let locations = [];
  let bounds;
  let focused;
  let origin;
  function draw() {
    markers.clearLayers();
    const groups = [];
    for (const c of locations) {
      const point = map.project([c.lat, c.lon]);
      const group = groups.find(g => g.point.distanceTo(point) < 34);
      if (group) group.items.push(c);
      else groups.push({ point, items: [c] });
    }
    for (const {point, items} of groups) {
      const count = items.length;
      const label = count === 1 ? items[0].name : count + ' nearby centers and groups';
      const icon = L.divIcon({ className: 'local-dot' + (items.includes(focused) ? ' chosen' : ''),
        iconSize: [32, 32], html: '<span>' + (count > 1 ? count : '') + '</span>' });
      const marker = L.marker(map.unproject(point), { icon, title: label }).addTo(markers);
      marker.getElement().setAttribute('aria-label', label);
      marker.getElement().addEventListener('keydown', event => {
        if (event.key === ' ') { event.preventDefault(); marker.fire('click'); }
      });
      if (count === 1) {
        marker.on('click', () => window.R7Finder.select(items[0].id));
        marker.bindTooltip(label, {direction:'top',offset:[0,-9]});
        if (items[0] === focused) marker.openTooltip();
      } else {
        const menu = document.createElement('div');
        menu.className = 'local-links';
        for (const c of items) {
          const link = document.createElement('a');
          link.href = '#' + c.id;
          link.textContent = c.name + ' →';
          link.addEventListener('click', event => {
            event.preventDefault();
            window.R7Finder.select(c.id);
          });
          menu.append(link);
        }
        marker.bindPopup(menu, { minWidth:165, maxHeight:185 });
      }
    }
    if (origin) L.circleMarker(origin.point, {radius:6,fillColor:'#a8670d',fillOpacity:1,color:'white',weight:2,interactive:false})
      .addTo(markers).bindTooltip(origin.label, {permanent:true, direction:'top'});
  }
  function fit() {
    if (bounds) {
      const overlay = figure.parentElement.querySelector('.finder-tools');
      const top = overlay ? Math.ceil(overlay.getBoundingClientRect().height) + 26 : 48;
      map.fitBounds(bounds, { maxZoom:12, paddingTopLeft:[32,top], paddingBottomRight:[32,26], animate:false });
    }
    draw();
  }
  window.R7Finder.attach({
    show(centers, start) {
      map.closePopup();
      locations = centers;
      focused = null;
      origin = start;
      bounds = L.latLngBounds((centers.length ? centers : window.R7_CENTERS).map(c=>[c.lat,c.lon]));
      if (origin) bounds.extend(origin.point);
      fit();
    },
    focus(c) {
      map.closePopup();
      focused = c;
      bounds = L.latLngBounds([[c.lat,c.lon]]);
      fit();
    }
  });
  map.on('zoomend', draw);
  map.on('resize', fit);
  tiles.addTo(map);
  if (location.hash === '#map') figure.scrollIntoView({ block: 'start' });
})();

// National finder preview, 9 Dec 2026. Group points to the nearest half degree.
// https://sathyasai.us/sites/default/files/pages/about-us/centers.json
(function () {
  if (!window.L) return;
  const figure = document.querySelector('.usa-preview');
  const points = [[41,-81.5],[37.5,-77.5],[38.5,-90],[38,-122.5],[40,-83],[42.5,-72.5],[39.5,-74.5],[34.5,-119],[42.5,-71.5],[40.5,-73.5],[35,-90],[42.5,-74],[34,-117.5],[37,-76],[33,-96.5],[40,-75.5],[42,-88],[33,-117],[40,-88.5],[43,-77.5],[34,-118],[32.5,-94.5],[38,-84.5],[40.5,-74],[47,-123],[41.5,-90.5],[37.5,-122],[34,-84],[45,-93],[31,-94],[41.5,-72.5],[36,-96],[29.5,-102.5],[29.5,-95.5],[42,-87.5],[34,-119],[41.5,-91.5],[41,-74],[34,-118.5],[40,-77],[41,-75.5],[33.5,-117.5],[42,-71],[42.5,-83.5],[40.5,-112],[40.5,-74.5],[28.5,-81.5],[41.5,-122.5],[40,-91.5],[39,-77.5],[39,-105],[35.5,-97.5],[26,-80],[38.5,-85.5],[30.5,-90],[42.5,-76.5],[41.5,-86],[40,-75],[39.5,-120],[35.5,-106],[39,-90.5],[58,-135.5],[38.5,-122.5],[30.5,-97.5],[38.5,-77],[40.5,-80],[37.5,-122.5],[33,-97],[41.5,-93.5],[35,-106.5],[43,-78.5],[42.5,-71],[36,-79],[43,-88],[47.5,-122],[29.5,-98.5],[40.5,-89.5],[38.5,-121.5],[36,-87],[41,-96],[41.5,-87.5],[47,-117],[41.5,-74],[26,-80.5],[40.5,-89],[39.5,-105],[34,-112],[38,-121.5],[35,-92.5],[45.5,-123],[30.5,-84],[38,-78.5],[38,-122],[28,-80.5],[41.5,-83.5],[41.5,-81.5],[40,-105],[32.5,-117],[36.5,-94],[43,-89.5],[41,-85.5],[39,-92.5],[28,-82.5],[37,-119.5],[41.5,-94],[30,-95.5],[41,-73],[39,-84.5],[32,-106.5],[30,-81.5]];
  function showPreview() {
    figure.hidden = false;
    const map = L.map('usa-map', {
      zoomControl: false, dragging: false, keyboard: false, touchZoom: false,
      scrollWheelZoom: false, doubleClickZoom: false, boxZoom: false, zoomSnap: 0.1
    });
    function fit() { map.fitBounds(points, { padding: [9, 14], animate: false }); }
    fit();
    map.on('resize', fit);
    map.attributionControl.setPrefix(false);
    const tiles = L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
    });
    let loaded = false;
    tiles.once('tileload', () => { loaded = true; });
    tiles.once('load', () => { if (!loaded) figure.hidden = true; });
    tiles.addTo(map);
    for (const point of points) L.circleMarker(point, {
      radius: 3.5, color: '#fff', weight: .8, fillColor: '#006159', fillOpacity: .95, interactive: false
    }).addTo(map);
  }
  if (!window.IntersectionObserver) return showPreview();
  const observer = new IntersectionObserver(entries => {
    if (!entries.some(e => e.isIntersecting)) return;
    observer.disconnect();
    showPreview();
  }, {rootMargin:'350px'});
  observer.observe(figure.parentElement);
})();

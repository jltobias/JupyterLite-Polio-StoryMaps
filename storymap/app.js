/* The tour and the annual case atlas have independent time controls. */
(() => {
  'use strict';
  const el = id => document.getElementById(id);
  const shortNames = {
    'early-description': 'Clinical description', heine: 'Heine’s study', virus: 'Viral cause',
    epidemic: 'U.S. epidemic', 'tissue-culture': 'Tissue culture', salk: 'IPV field trial',
    'oral-vaccine': 'Oral vaccine', epi: 'Routine immunization', gpei: 'Eradication initiative',
    americas: 'Americas', sear: 'South-East Asia', wpv2: 'Wild type 2', wpv3: 'Wild type 3',
    africa: 'African Region', malawi: 'Malawi', gaza: 'Gaza', 'western-pacific-bulletin': 'Western Pacific'
  };
  const references = {
    r1: 'https://www.cdc.gov/museum/online/story-of-cdc/polio/index.html',
    r2: 'https://polioeradication.org/about-polio/history-of-polio/',
    r3: 'https://www.who.int/news-room/fact-sheets/detail/poliomyelitis',
    r4: 'https://polioeradication.org/wp-content/uploads/2022/06/Polio-Eradication-Strategy-2022-2026-Delivering-on-a-Promise.pdf',
    r6: 'https://doi.org/10.1126/science.109.2822.85',
    r7: 'https://doi.org/10.1001/jama.1953.02940130001001',
    r8: 'https://doi.org/10.1001/jama.1955.02960140028004',
    r9: 'https://doi.org/10.1093/aje/kwq320',
    r10: 'https://doi.org/10.1146/annurev.micro.58.030603.123625',
    r11: 'https://iris.who.int/server/api/core/bitstreams/21921ce5-895e-404f-b6e4-dfb3008b1423/content'
  };
  const slider = el('tour-slider');
  const strip = el('tour-strip');
  const shell = el('tour-shell');
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
  let stops = [];
  let media = {};
  let current = 0;
  let worldTotals = new Map();
  let map;
  let activeLabel;
  const markerFor = new Map();
  const fallbackSiblings = new Set();

  function link(label, url) {
    const a = document.createElement('a');
    a.textContent = label;
    a.href = url;
    return a;
  }

  async function loadJSON(url) {
    const response = await fetch(url);
    if (!response.ok) throw new Error(`${url} returned ${response.status}`);
    return response.json();
  }

  function showImage(asset) {
    const img = el('tour-image');
    const figure = el('tour-photo');
    const credit = el('tour-credit');
    const imageLink = el('tour-image-link');
    figure.hidden = true;
    figure.classList.remove('portrait-media', 'wide-media');
    img.onload = null;
    img.onerror = null;
    if (!asset) {
      img.removeAttribute('src');
      img.alt = '';
      imageLink.removeAttribute('href');
      return;
    }
    img.onload = () => {
      figure.classList.toggle('portrait-media', img.naturalWidth < img.naturalHeight);
      figure.classList.toggle('wide-media', img.naturalWidth > img.naturalHeight * 2.2);
      figure.hidden = false;
    };
    img.alt = asset.alt;
    img.onerror = () => { figure.hidden = true; };
    imageLink.href = asset.src;
    imageLink.setAttribute('aria-label', `Open full-size image. ${asset.alt}`);
    img.src = asset.src;
    el('tour-caption').textContent = asset.caption;
    credit.textContent = asset.credit;
    if (asset.sourceUrl) credit.append(' · ', link('Image source', asset.sourceUrl));
    if (asset.licenseUrl) credit.append(' · ', link(asset.license, asset.licenseUrl));
    else if (asset.license) credit.append(` · ${asset.license}`);
  }

  function showWorldTotal(stop) {
    const count = worldTotals.get(Number(stop.year));
    const panel = el('stop-count-panel');
    panel.hidden = count === undefined;
    if (count === undefined) return;
    el('stop-count-year').textContent = stop.year;
    el('stop-world-total').textContent = count.toLocaleString('en');
  }

  function applyStop(index) {
    const stop = stops[index];
    const oldChip = strip.children[current];
    oldChip?.removeAttribute('aria-current');
    oldChip?.classList.remove('is-active');
    markerFor.get(current)?.getElement()?.classList.remove('is-active');
    current = index;
    const chip = strip.children[index];
    chip.classList.add('is-active');
    chip.setAttribute('aria-current', 'step');
    // Scroll only the chip strip; adjusting the year must never move page focus.
    const {left, right} = chip.getBoundingClientRect();
    const bounds = strip.getBoundingClientRect();
    if (left < bounds.left) strip.scrollLeft -= bounds.left - left;
    if (right > bounds.right) strip.scrollLeft += right - bounds.right;

    slider.value = index;
    slider.setAttribute('aria-valuetext', `${stop.year}, ${stop.title}, stop ${index+1} of ${stops.length}`);
    el('tour-year').textContent = stop.year;
    el('tour-current-title').textContent = stop.title;
    el('story-title').textContent = stop.title;
    el('stop-place').textContent = stop.place;
    el('stop-year').textContent = stop.year;
    el('stop-summary').textContent = stop.summary;
    el('stop-counter').textContent = `${String(index+1).padStart(2,'0')} / ${stops.length}`;
    el('tour-progress').textContent = `Stop ${index+1} of ${stops.length}`;
    el('tour-progress').setAttribute('aria-label', `Stop ${index+1} of ${stops.length}. ${stop.year}, ${stop.title}`);
    el('map-caption-place').textContent = stop.place;
    el('tour-previous').disabled = index === 0;
    el('tour-next').disabled = index === stops.length-1;
    const sources = el('stop-sources');
    sources.replaceChildren();
    for (const ref of stop.references) {
      const url = ref.url || references[ref.id.split('-')[0]] || `../REFERENCES.md#${ref.id}`;
      const a = link(ref.label, url);
      if (sources.matches('ul, ol')) {
        const item = document.createElement('li');
        item.append(a);
        sources.append(item);
      } else sources.append(a);
    }
    const year = Number(stop.year);
    const caseLink = el('stop-case-link');
    caseLink.hidden = !(year >= 1980 && year <= 2023);
    if (caseLink.hidden) caseLink.removeAttribute('href');
    else {
      caseLink.href = `?year=${year}#atlas`;
      caseLink.textContent = `Open the ${year} case map`;
    }
    showImage(media[stop.id]);
    showWorldTotal(stop);
    showSelectedPoint();
    const storyPanel = el('story-title').closest('.story-scroll');
    if (storyPanel) storyPanel.scrollTop = 0;
  }

  function showSelectedPoint() {
    const marker = markerFor.get(current);
    if (!map || !marker) return;
    marker.getElement().classList.add('is-active');
    map.closePopup();
    map.setView(marker.getLatLng(), 4, {animate: false});
    const label = document.createElement('span');
    label.textContent = `${stops[current].year} · ${shortNames[stops[current].id] || stops[current].title}`;
    activeLabel?.remove();
    activeLabel = L.tooltip({direction:'top', offset:[0,-13], className:'tour-point-label', permanent:true})
      .setLatLng(marker.getLatLng()).setContent(label).addTo(map);
  }

  function saveLocation() {
    const hash = `#stop-${stops[current].id}`;
    if (location.hash !== hash) history.pushState(null, '', hash);
  }

  function select(index) {
    applyStop(index);
    saveLocation();
  }

  async function restoreLocation() {
    if (['#atlas','#country-table','#sources'].includes(location.hash)) {
      if (document.fullscreenElement === shell) await document.exitFullscreen();
      shell.classList.remove('is-expanded');
      updateFullscreen();
      document.querySelector(location.hash)?.scrollIntoView({block:'start'});
      return;
    }
    const index = stops.findIndex(stop => location.hash === `#stop-${stop.id}`);
    if (index >= 0) {
      applyStop(index);
      el('milestones').scrollIntoView({block: 'start'});
    } else if (location.hash === '#milestones' || !location.hash) applyStop(0);
  }

  function worldView() {
    if (!map || !markerFor.size) return;
    map.closePopup();
    activeLabel?.remove();
    map.fitBounds(L.latLngBounds(stops.map(stop => [stop.lat, stop.lon])), {
      padding: [25, 25], maxZoom: 3, animate: !reducedMotion.matches
    });
    el('map-caption-place').textContent = 'All tour locations';
  }

  function addCountryLabels(collection, outlines) {
    const labels = L.layerGroup().addTo(outlines);
    const countries = collection.features.filter(f => f.properties.label);
    if (window.d3?.geoArea) countries.sort((a, b) => d3.geoArea(b) - d3.geoArea(a));
    function positionLabels() {
      labels.clearLayers();
      if (map.getZoom() < 3 || !map.hasLayer(outlines)) return;
      const screen = map.getSize();
      const occupied = [];
      const selected = map.latLngToContainerPoint(markerFor.get(current).getLatLng());
      occupied.push({left:selected.x-72, right:selected.x+72, top:selected.y-38, bottom:selected.y+16});
      for (const {properties} of countries) {
        const [lon, lat] = properties.label;
        const point = map.latLngToContainerPoint([lat,lon]);
        const halfWidth = properties.name.length * 3.45 + 7;
        const box = {left:point.x-halfWidth, right:point.x+halfWidth, top:point.y-9, bottom:point.y+9};
        if (box.left < 0 || box.right > screen.x || box.top < 0 || box.bottom > screen.y) continue;
        if (occupied.some(b => b.left < box.right && b.right > box.left && b.top < box.bottom && b.bottom > box.top)) continue;
        occupied.push(box);
        const label = document.createElement('span');
        label.textContent = properties.name;
        L.marker([lat,lon], {
          interactive:false, keyboard:false, pane:'tourNames', alt:'',
          icon:L.divIcon({html:label, className:'tour-country-label', iconSize:[halfWidth*2,18], iconAnchor:[halfWidth,9]})
        }).addTo(labels);
      }
    }
    map.createPane('tourNames').style.cssText = 'z-index:450; pointer-events:none';
    map.on('moveend zoomend resize baselayerchange', positionLabels);
    positionLabels();
  }

  function addPins() {
    // Several certifications share the same representative point in Geneva.
    const locations = new Map();
    stops.forEach((stop, index) => {
      const key = `${stop.lat},${stop.lon}`;
      if (!locations.has(key)) locations.set(key, []);
      locations.get(key).push(index);
    });
    for (const indexes of locations.values()) {
      const first = stops[indexes[0]];
      const group = indexes.length > 1;
      const name = indexes.map(i => `${stops[i].year} · ${stops[i].title}`).join(' / ');
      const dot = document.createElement('span');
      dot.className = 'pin-dot';
      dot.setAttribute('aria-hidden', 'true');
      if (group) dot.textContent = indexes.length;
      const marker = L.marker([first.lat, first.lon], {
        title: name, alt: name, keyboard: true, riseOnHover: true,
        icon: L.divIcon({className: `tour-pin${group ? ' is-group' : ''}`, html: dot, iconSize: [28,28], iconAnchor: [14,14]})
      }).addTo(map);
      marker.getElement().setAttribute('aria-label', name);
      indexes.forEach(i => markerFor.set(i, marker));
      if (!group) {
        marker.on('click', () => select(indexes[0]));
        continue;
      }
      const menu = document.createElement('div');
      menu.className = 'map-stop-menu';
      for (const i of indexes) {
        const choice = document.createElement('button');
        choice.type = 'button';
        choice.className = 'map-stop-choice';
        choice.textContent = `${stops[i].year} · ${shortNames[stops[i].id] || stops[i].title}`;
        choice.addEventListener('click', () => { select(i); marker.getElement().focus({preventScroll:true}); });
        menu.append(choice);
      }
      marker.bindPopup(menu, {autoPan: false});
      marker.on('popupopen', () => menu.querySelector('button').focus({preventScroll:true}));
    }
  }

  async function initializeMap() {
    if (!window.L) throw new Error('Map library unavailable');
    const bounds = [[-85.05112878,-180],[85.05112878,180]];
    map = L.map(el('map'), {minZoom: 1, maxZoom: 12, maxBounds:bounds, maxBoundsViscosity:1,
      fadeAnimation:!reducedMotion.matches, zoomAnimation:!reducedMotion.matches,
      zoomControl:false, scrollWheelZoom:false}).setView([20, 0], 2);
    L.control.zoom({position:'bottomright'}).addTo(map);
    const outlines = L.layerGroup().addTo(map);
    L.imageOverlay('../assets/tour-basemap.webp', bounds, {pane:'tilePane', interactive:false,
      attribution:'Made with <a href="https://www.naturalearthdata.com/downloads/50m-raster-data/50m-gray-earth/">Natural Earth</a>'}).addTo(outlines);
    const streets = L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
      maxZoom:19, noWrap:true, bounds, attribution:'© <a href="https://www.openstreetmap.org/copyright">OpenStreetMap contributors</a>'
    });
    L.control.layers({'Shaded relief': outlines, 'Street map (online)': streets}, {}, {position:'topright'}).addTo(map);
    addPins();
    showSelectedPoint();
    if (window.ResizeObserver) new ResizeObserver(() => map.invalidateSize({pan:false})).observe(el('map'));
    loadJSON('land-borders.geojson').then(borders => {
      L.geoJSON(borders, {interactive:false, style: {color:'#7b8578', opacity:.85, weight:.9}}).addTo(outlines);
    }).catch(() => { /* The relief remains readable without boundary lines. */ });
    loadJSON('countries.geojson').then(countries => {
      addCountryLabels(countries, outlines);
    }).catch(() => { /* Tour markers and tooltips supply their own place information. */ });
  }

  function updateFullscreen() {
    const active = document.fullscreenElement === shell || shell.classList.contains('is-expanded');
    // Keep keyboard focus inside the visible tour on browsers without native fullscreen.
    if (shell.classList.contains('is-expanded')) {
      for (let node = shell; node.parentElement && node !== document.body; node = node.parentElement) {
        for (const sibling of node.parentElement.children) {
          if (sibling !== node && !sibling.inert && sibling instanceof HTMLElement) {
            sibling.inert = true;
            fallbackSiblings.add(sibling);
          }
        }
      }
    } else {
      for (const sibling of fallbackSiblings) sibling.inert = false;
      fallbackSiblings.clear();
    }
    const control = el('tour-fullscreen');
    control.setAttribute('aria-pressed', String(active));
    control.textContent = active ? 'Exit full screen' : 'Full screen';
    control.setAttribute('aria-label', active ? 'Exit full screen' : 'View the tour in full screen');
    requestAnimationFrame(() => map?.invalidateSize({pan:false}));
  }

  async function toggleFullscreen() {
    try {
      if (document.fullscreenElement === shell) await document.exitFullscreen();
      else if (shell.classList.contains('is-expanded') || !shell.requestFullscreen) shell.classList.toggle('is-expanded');
      else await shell.requestFullscreen();
    } catch { shell.classList.toggle('is-expanded'); }
    updateFullscreen();
  }

  function attachControls() {
    slider.min = 0;
    slider.max = stops.length-1;
    slider.step = 1;
    for (const [i, stop] of stops.entries()) {
      const chip = document.createElement('button');
      chip.type = 'button';
      chip.className = 'event-chip';
      chip.setAttribute('aria-label', `${stop.year} · ${stop.title}`);
      const date = document.createElement('span');
      date.className = 'chip-year';
      date.textContent = stop.year;
      const title = document.createElement('span');
      title.className = 'chip-title';
      title.textContent = shortNames[stop.id] || stop.title;
      chip.append(date, title);
      chip.addEventListener('click', () => select(i));
      strip.append(chip);
    }
    el('tour-next').addEventListener('click', () => select(Math.min(current+1, stops.length-1)));
    el('tour-previous').addEventListener('click', () => select(Math.max(0, current-1)));
    slider.addEventListener('input', () => applyStop(+slider.value));
    slider.addEventListener('change', saveLocation);
    el('tour-overview').addEventListener('click', worldView);
    el('tour-fullscreen').addEventListener('click', toggleFullscreen);
    document.addEventListener('fullscreenchange', updateFullscreen);
    document.addEventListener('keydown', event => {
      if (event.key === 'Escape' && shell.classList.contains('is-expanded')) {
        shell.classList.remove('is-expanded');
        updateFullscreen();
        el('tour-fullscreen').focus();
      }
    });
    // A history traversal with a changed fragment fires hashchange as well.
    window.addEventListener('hashchange', restoreLocation);
  }

  async function load() {
    stops = await loadJSON('stops.json');
    if (!Array.isArray(stops) || !stops.length) throw new Error('No milestones are available');
    attachControls();
    applyStop(0);
    el('tour-status').textContent = '';
    restoreLocation();
    window.polioWorldSeries?.then(rows => {
      worldTotals = new Map(rows.map(row => [row.year, row.cases]));
      showWorldTotal(stops[current]);
    }, () => { /* The tour still runs without case evidence. */ });
    loadJSON('tour-media.json').then(result => {
      media = result;
      showImage(media[stops[current].id]);
    }).catch(() => { /* The narrative remains available without archival images. */ });
    initializeMap().catch(() => {
      el('tour-overview').disabled = true;
      el('tour-status').textContent = 'The map could not load. Use the timeline to explore the milestones.';
    });
  }

  load().catch(() => {
    el('tour-status').textContent = 'Could not load the tour. Serve the repository over HTTP and reload this page.';
  });
})();

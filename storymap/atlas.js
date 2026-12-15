/* Case counts and geometry are joined by country code; source zeros remain zeros. */
(() => {
  'use strict';
  const element = (id) => document.getElementById(id);
  const yearInput = element('case-year');
  const longitudeInput = element('longitude');
  const tiltInput = element('tilt');
  const ground = element('map-ground');
  const columns = element('map-columns');
  const mapCanvas = element('case-map');
  const fmt = new Intl.NumberFormat('en');
  const byYear = new Map();
  const world = [];
  const names = new Map();
  let features;
  let view = 'flat';
  let selected = null;
  let peak = 0;
  const sphere = {type: 'Sphere'};
  const bins = [
    {max: 0, label: '0 in series', color: '#faf4df'},
    {max: 9, label: '1–9', color: '#c1d9cf'},
    {max: 99, label: '10–99', color: '#83b8ad'},
    {max: 999, label: '100–999', color: '#438d89'},
    {max: 9999, label: '1,000–9,999', color: '#155e66'},
    {max: Infinity, label: '10,000+', color: '#0a303f'}
  ];
  function svgNode(tag, attributes, parent) {
    const node = document.createElementNS('http://www.w3.org/2000/svg', tag);
    for (const [key, value] of Object.entries(attributes)) node.setAttribute(key, value);
    parent.append(node);
    return node;
  }
  function drawLegend() {
    for (const bin of [...bins, {label: 'Unavailable'}]) {
      const item = document.createElement('li');
      const chip = document.createElement('i');
      if (bin.color) chip.style.backgroundColor = bin.color;
      else chip.className = 'hatch-chip';
      item.append(chip, bin.label);
      element('case-legend').append(item);
    }
  }
  function readout(feature) {
    const count = byYear.get(+yearInput.value).get(feature.properties.iso3);
    let value = 'value unavailable';
    if (count === 0) value = '0 in the published series';
    if (count > 0) value = `${fmt.format(count)} reported ${count === 1 ? 'case' : 'cases'}`;
    return `${names.get(feature.properties.iso3) || feature.properties.name} · ${yearInput.value} · ${value}`;
  }
  function inspect(feature, shape) {
    ground.querySelector('.is-selected')?.classList.remove('is-selected');
    shape.classList.add('is-selected');
    selected = feature;
    element('map-inspect').textContent = readout(feature);
  }
  function drawMap() {
    const year = +yearInput.value;
    const counts = byYear.get(year);
    const globe = view === 'globe';
    const relief = view === 'columns';
    const angle = +tiltInput.value * Math.PI / 180;
    const yScale = relief ? Math.cos(angle) : 1;
    const yOffset = relief ? 225 - 196 * yScale : 0;
    const projection = globe
      ? d3.geoOrthographic().rotate([-longitudeInput.value, -12]).scale(173).translate([400, 193])
      : d3.geoEqualEarth().fitExtent([[10, 10], [790, 376]], sphere);
    const path = d3.geoPath(projection);
    ground.replaceChildren();
    columns.replaceChildren();
    ground.setAttribute('transform', `translate(0 ${yOffset}) scale(1 ${yScale})`);
    svgNode('path', {d: path(sphere), fill: 'url(#ocean)', stroke: '#8ea8a7'}, ground);
    svgNode('path', {d: path(d3.geoGraticule().step([30, 30])()), fill: 'none', stroke: '#9db5b2', 'stroke-width': 0.7}, ground);
    const stems = [];
    for (const feature of features) {
      const outline = path(feature);
      if (!outline) continue;
      const count = counts.get(feature.properties.iso3);
      const color = count === undefined ? 'url(#hatch)' : bins.find(bin => count <= bin.max).color;
      const shape = svgNode('path', {d: outline, fill: color, class: 'country-shape'}, ground);
      if (feature === selected) shape.classList.add('is-selected');
      shape.addEventListener('click', () => inspect(feature, shape));
      svgNode('title', {}, shape).textContent = readout(feature);
      if (relief && count > 0) {
        const [x, y] = projection(feature.properties.label);
        stems.push({x, y: y * yScale + yOffset, count, feature, shape});
      }
    }
    for (const stem of stems.sort((a, b) => a.y - b.y)) {
      const height = 136 * Math.sqrt(stem.count / peak) * Math.sin(angle);
      const group = svgNode('g', {class: 'case-column'}, columns);
      // Project a unit-width isometric column at Natural Earth's label point.
      const {x, y} = stem;
      const top = y - height;
      svgNode('path', {d: `M${x-2},${y-1}v${-height}l2,1v${height}Z`, fill: '#914b2c'}, group);
      svgNode('path', {d: `M${x},${y}v${-height}l2,-1v${height}Z`, fill: '#bb764c'}, group);
      svgNode('path', {d: `M${x-2},${top-1}l2,-1 2,1 -2,1Z`, fill: '#e8b38b'}, group);
      svgNode('title', {}, group).textContent = readout(stem.feature);
      group.addEventListener('click', () => inspect(stem.feature, stem.shape));
    }
    mapCanvas.setAttribute('aria-label', `${year} reported paralytic polio cases by country, ${{flat: 'Equal Earth projection', columns: 'oblique column map', globe: 'orthographic globe'}[view]}. Values are available in the country table.`);
    if (selected) element('map-inspect').textContent = readout(selected);
  }
  function drawTrend() {
    const chart = element('trend-chart');
    chart.replaceChildren();
    const year = +yearInput.value;
    const [start, end] = [world[0].year, world.at(-1).year];
    const high = Math.max(...world.map(row => row.cases));
    const xy = (row) => [4 + (row.year - start) * 290 / (end - start), 78 - 69 * row.cases / high];
    const line = world.map(row => xy(row).join(',')).join(' L');
    const current = world.find(row => row.year === year);
    svgNode('path', {d: `M${line} L294,80 L4,80 Z`, fill: '#d7e5de'}, chart);
    svgNode('path', {d: `M${line}`, fill: 'none', stroke: '#176d72', 'stroke-width': 2.4}, chart);
    if (current) {
      const [x, y] = xy(current);
      svgNode('line', {x1: x, x2: x, y1: y, y2: 80, stroke: '#924c2b', 'stroke-dasharray': '2 3'}, chart);
      svgNode('circle', {cx: x, cy: y, r: 4.5, fill: '#924c2b', stroke: '#f7f3eb', 'stroke-width': 2}, chart);
    }
    element('world-total').textContent = current ? fmt.format(current.cases) : 'Unavailable';
    element('world-year').textContent = `in ${year}`;
    chart.setAttribute('aria-label', `Worldwide reported cases, ${start} to ${end}, linear scale. Selected year ${year}, ${current ? fmt.format(current.cases) : 'unavailable'}.`);
  }
  function drawTable() {
    const counts = byYear.get(+yearInput.value);
    const rows = document.createDocumentFragment();
    for (const [code, name] of [...names].sort((a, b) => a[1].localeCompare(b[1], 'en'))) {
      const tr = document.createElement('tr');
      const th = document.createElement('th');
      th.scope = 'row';
      th.textContent = name;
      const cell = document.createElement('td');
      cell.textContent = counts.has(code) ? fmt.format(counts.get(code)) : 'Unavailable';
      tr.append(th, cell);
      rows.append(tr);
    }
    element('country-rows').replaceChildren(rows);
    element('table-caption').textContent = `Reported cases by country or territory, ${yearInput.value}`;
  }
  function updateYear() {
    element('year-label').value = yearInput.value;
    drawTrend();
    drawMap();
    drawTable();
  }
  function changeView(next) {
    view = next;
    for (const btn of document.querySelectorAll('[data-view]')) btn.setAttribute('aria-pressed', String(btn.dataset.view === view));
    element('rotation-controls').hidden = view !== 'globe';
    element('tilt-controls').hidden = view !== 'columns';
    element('column-note').hidden = view !== 'columns';
    drawMap();
  }
  async function loadCaseData() {
    const dataResponse = await fetch('../data/polio_cases.csv');
    if (!dataResponse.ok) throw new Error('The case series is unavailable.');
    const records = d3.csvParse(await dataResponse.text());
    for (const record of records) {
      if (!record.cases.trim()) continue;
      const year = Number(record.year);
      const cases = Number(record.cases);
      if (record.iso3 === 'OWID_WRL') {
        world.push({year, cases});
      } else {
        if (!byYear.has(year)) byYear.set(year, new Map());
        byYear.get(year).set(record.iso3, cases);
        names.set(record.iso3, record.country);
        peak = Math.max(peak, cases);
      }
    }
    world.sort((a, b) => a.year - b.year);
    return world;
  }
  // The tour uses the same published World rows, independently of map readiness.
  window.polioWorldSeries = loadCaseData();
  async function load() {
    const [mapResponse] = await Promise.all([fetch('countries.geojson'), window.polioWorldSeries]);
    if (!mapResponse.ok) throw new Error('The map boundaries are unavailable.');
    features = (await mapResponse.json()).features;
    yearInput.min = Math.min(...byYear.keys());
    yearInput.max = Math.max(...byYear.keys());
    const params = new URLSearchParams(location.search);
    if (byYear.has(Number(params.get('year')))) yearInput.value = params.get('year');
    drawLegend();
    updateYear();
    if (['columns', 'globe'].includes(params.get('view'))) changeView(params.get('view'));
    element('atlas-status').hidden = true;
    yearInput.addEventListener('input', updateYear);
    for (const btn of document.querySelectorAll('[data-view]')) btn.addEventListener('click', () => changeView(btn.dataset.view));
    longitudeInput.addEventListener('input', () => {
      const value = +longitudeInput.value;
      element('longitude-label').value = `${Math.abs(value)}°${value ? (value > 0 ? ' E' : ' W') : ''}`;
      drawMap();
    });
    tiltInput.addEventListener('input', () => {
      element('tilt-label').value = `${tiltInput.value}°`;
      drawMap();
    });
  }
  load().catch(error => {
    element('atlas-status').textContent = `Could not load the case atlas. ${error.message} Serve the repository root over HTTP and reload.`;
    for (const ctl of document.querySelectorAll('.atlas-panel button, .atlas-panel input')) ctl.disabled = true;
  });
})();

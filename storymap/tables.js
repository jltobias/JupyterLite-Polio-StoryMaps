(() => {
  'use strict';

  const get = id => document.getElementById(id);
  const whoIndicator = 'https://www.who.int/data/gho/data/indicators/indicator-details/GHO/poliomyelitis---number-of-reported-cases';
  const whoTerms = 'https://www.who.int/about/policies/publishing/data-policy/terms-and-conditions';
  const series = {
    paralytic: {
      title: 'Reported paralytic polio', period: '1980–2023', unit: 'Reported paralytic cases',
      definition: 'Annual reported paralytic polio cases compiled by WHO from national surveillance and processed by Our World in Data. The series includes wild and circulating vaccine-derived poliovirus cases.',
      note: 'World uses the published aggregate. An unavailable year has no observation for the selected place. From 2001, OWID treats some missing component counts as zero when combining available records.',
      file: 'polio_cases.csv', source: 'https://ourworldindata.org/grapher/the-number-of-reported-paralytic-polio-cases',
      sourceLabel: 'WHO via Our World in Data', terms: 'https://creativecommons.org/licenses/by-nc-sa/4.0/', termsLabel: 'Adaptation license (CC BY-NC-SA 4.0)'
    },
    'us-notifications': {
      title: 'U.S. polio notifications', period: '1940–1976 · selected years', place: 'United States', unit: 'Polio notifications',
      definition: 'Polio notifications compiled from state health departments and published in Health, United States, 1978, table 65.',
      note: 'The table lists every fifth year from 1940 through 1960, then each year through 1976. It gives no breakdown by paralytic status.',
      file: 'us_polio_cases.csv', source: 'https://www.cdc.gov/nchs/data/hus/hus78.pdf#page=256', sourceLabel: 'CDC table 65 (PDF)',
      terms: 'https://www.cdc.gov/nchs/products/citations.htm', termsLabel: 'NCHS public-domain and citation terms'
    },
    'us-reported': {
      title: 'U.S. reported poliomyelitis', period: '1980–2018', place: 'United States', unit: 'Reported cases',
      definition: 'Annual U.S. cases published in the WHO Global Health Observatory table for poliomyelitis (indicator WHS3_49).',
      note: 'The U.S. supplied the underlying counts. These records are dated September 2019 and do not identify a virus type.',
      file: 'who_gho_usa.json', source: whoIndicator, sourceLabel: 'WHO indicator and definitions',
      terms: whoTerms, termsLabel: 'WHO data-compilation terms'
    },
    'wild-global': {
      title: 'Global wild poliovirus type 1', period: '2016–2023', place: 'World', unit: 'Reported WPV1 cases',
      definition: 'Worldwide reported cases of laboratory-confirmed wild poliovirus type 1, compiled by WHO from national surveillance (indicator VACCINEPREVENTABLE_WILDPOLIO).',
      note: 'This series counts WPV1 only. Its 2023 value is 12. The broader WHO/OWID series, which also includes circulating vaccine-derived cases, reports 536 that year.',
      file: 'who_gho_global_wild_polio.json', source: whoIndicator, sourceLabel: 'WHO indicator and definitions',
      terms: whoTerms, termsLabel: 'WHO data-compilation terms'
    }
  };
  const cache = new Map();
  const navLinks = document.querySelectorAll('#series-nav a[data-series]');
  const entity = get('entity-select');
  const format = new Intl.NumberFormat('en');
  let revision = 0;

  function numericCount(raw) {
    if (raw == null || String(raw).trim() === '') return null;
    const count = Number(raw);
    return Number.isFinite(count) ? count : null;
  }

  async function fetchRows(config) {
    const response = await fetch('../data/' + config.file);
    if (!response.ok) throw new Error('Data request failed');
    if (config.file.endsWith('.json')) {
      const data = await response.json();
      return data.value.map(record => ({year: record.TimeDim, count: numericCount(record.NumericValue)}));
    }
    return d3.csvParse(await response.text(), row => ({
      code: row.iso3, name: row.country, year: Number(row.year), count: numericCount(row.cases)
    }));
  }

  function loadRows(config) {
    if (!cache.has(config.file)) {
      const request = fetchRows(config).then(rows => {
        if (!rows.length || !rows.every(row => Number.isInteger(row.year) && row.year > 0)) {
          throw new Error('Invalid year data');
        }
        return rows.sort((a, b) => a.year - b.year);
      }).catch(error => {
        cache.delete(config.file);
        throw error;
      });
      cache.set(config.file, request);
    }
    return cache.get(config.file);
  }

  function selectEntity(rows, requestedCode) {
    if (!entity.querySelector('option[value="OWID_WRL"]')) {
      const names = new Map(rows.map(row => [row.code, row.name]));
      const countries = [...names].filter(([code]) => code !== 'OWID_WRL');
      countries.sort((a, b) => a[1].localeCompare(b[1], 'en'));
      entity.replaceChildren();
      entity.add(new Option(names.get('OWID_WRL'), 'OWID_WRL'));
      for (const [code, name] of countries) entity.add(new Option(name, code));
    }
    entity.value = requestedCode || 'OWID_WRL';
    if (entity.selectedIndex < 0) entity.value = 'OWID_WRL';
    const counts = new Map(rows.filter(row => row.code === entity.value).map(row => [row.year, row.count]));
    // Use the published world series as the calendar; preserve missing and zero separately.
    return rows.filter(row => row.code === 'OWID_WRL').map(row => ({
      year: row.year, count: counts.get(row.year) ?? null
    }));
  }

  function setLink(id, label, href) {
    const link = get(id);
    link.textContent = label;
    link.href = href;
  }

  function renderTable(rows, config, place) {
    const body = document.createDocumentFragment();
    const highest = Math.max(0, ...rows.map(row => row.count ?? 0));
    let available = 0;
    for (const {year, count} of rows) {
      const tr = document.createElement('tr');
      const th = document.createElement('th');
      th.scope = 'row';
      th.textContent = year;
      const cell = document.createElement('td');
      if (count !== null) {
        available++;
        const bar = document.createElement('span');
        bar.className = 'count-bar';
        bar.setAttribute('aria-hidden', 'true');
        bar.style.setProperty('--share', (highest ? count / highest * 100 : 0) + '%');
        cell.append(bar);
      }
      const value = document.createElement('span');
      value.className = 'count-value';
      value.textContent = count === null ? 'Unavailable' : format.format(count);
      cell.append(value);
      tr.append(th, cell);
      body.append(tr);
    }
    get('history-rows').replaceChildren(body);
    get('history-caption').textContent = place + ' · ' + config.unit;
    get('table-status').textContent = available === rows.length
      ? rows.length + ' annual observations'
      : available + ' observed years · ' + (rows.length - available) + ' unavailable';
    get('table-region').hidden = false;
  }

  async function showSeries() {
    const version = ++revision;
    const params = new URLSearchParams(location.search);
    const requested = params.get('series');
    const key = Object.hasOwn(series, requested) ? requested : 'paralytic';
    const config = series[key];
    for (const link of navLinks) {
      if (link.dataset.series === key) link.setAttribute('aria-current', 'page');
      else link.removeAttribute('aria-current');
    }
    get('series-title').textContent = config.title;
    get('series-period').textContent = config.period;
    get('series-definition').textContent = config.definition;
    get('series-note').textContent = config.note;
    setLink('series-source', config.sourceLabel, config.source);
    setLink('series-terms', config.termsLabel, config.terms);
    const extension = config.file.split('.').pop().toUpperCase();
    setLink('series-download', 'Download full ' + extension, '../data/' + config.file);
    get('series-download').download = config.file;
    get('value-heading').textContent = config.unit;
    get('entity-control').hidden = key !== 'paralytic';
    entity.disabled = !entity.options.length;
    get('table-region').hidden = true;
    get('table-status').textContent = 'Loading records…';
    get('table-retry').hidden = true;
    try {
      let rows = await loadRows(config);
      if (version !== revision) return;
      let place = config.place;
      if (key === 'paralytic') {
        rows = selectEntity(rows, params.get('entity'));
        place = entity.selectedOptions[0].text;
        entity.disabled = false;
      }
      renderTable(rows, config, place);
    } catch {
      if (version !== revision) return;
      get('table-status').textContent = 'The records could not be loaded. Retry or select another series.';
      get('table-retry').hidden = false;
    }
  }

  for (const link of navLinks) {
    link.addEventListener('click', event => {
      if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      if (link.href !== location.href) history.pushState(null, '', link.href);
      showSeries();
    });
  }
  entity.addEventListener('change', () => {
    const url = new URL(location.href);
    url.searchParams.set('series', 'paralytic');
    url.searchParams.set('entity', entity.value);
    history.pushState(null, '', url);
    showSeries();
  });
  get('table-retry').addEventListener('click', showSeries);
  window.addEventListener('popstate', showSeries);
  showSeries();
})();

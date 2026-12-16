(() => {
  'use strict';

  const get = id => document.getElementById(id);
  const format = new Intl.NumberFormat('en-US');
  const stateSeries = 'us-states';
  const stateFields = ['cases', 'paralytic', 'nonparalytic', 'unspecified'];
  const series = {
    [stateSeries]: {
      title: 'Cases by state', period: '1956 and 1957',
      definition: 'The National Office of Vital Statistics recorded case counts by paralytic status for the 48 states then in the Union and the District of Columbia.',
      note: 'The source places Alaska, Hawaii and Puerto Rico outside these totals. “Unspecified” means the report gave no paralytic status. For example, Kansas recorded all its 1956 cases in that category.',
      file: 'us_state_polio_cases.csv', download: 'Download full state CSV',
      source: 'https://stacks.cdc.gov/view/cdc/73206/cdc_73206_DS1.pdf#page=6',
      citation: 'Thrupp, Forester & Brody (1959), table 2, p. 540',
      terms: 'https://stacks.cdc.gov/view/cdc/73206',
      headings: ['Reporting area', 'All reported', 'Paralytic', 'Nonparalytic', 'Unspecified']
    },
    'us-notifications': {
      title: 'U.S. polio notifications', period: '1940–1976 · selected years',
      definition: 'The National Center for Health Statistics and the National Center for Health Services Research published these national notifications in Health, United States, 1978. Table 65 covers every fifth year through 1960, then every year through 1976.',
      note: 'The published table combines all reported statuses. It marks 1955 as the year immunization became generally available. Omitted years have no observation in this series.',
      file: 'us_polio_cases.csv', download: 'Download national CSV',
      source: 'https://stacks.cdc.gov/view/cdc/52070/cdc_52070_DS1.pdf#page=260',
      citation: 'Health, United States, 1978, table 65, p. 249',
      terms: 'https://stacks.cdc.gov/view/cdc/52070', headings: ['Year', 'Polio notifications']
    }
  };
  const international = {
    paralytic: {label: 'Reported paralytic polio', publisher: 'Our World in Data', url: 'https://ourworldindata.org/grapher/the-number-of-reported-paralytic-polio-cases'},
    'us-reported': {label: 'U.S. reported poliomyelitis', publisher: 'WHO', url: 'https://www.who.int/data/gho/data/indicators/indicator-details/GHO/poliomyelitis---number-of-reported-cases'},
    'wild-global': {label: 'Global wild poliovirus type 1', publisher: 'WHO', url: 'https://www.who.int/data/gho/data/indicators/indicator-details/GHO/poliomyelitis---number-of-reported-cases'}
  };
  const yearSelect = get('year-select');
  const cache = new Map();
  let revision = 0;

  function loadRows(file) {
    if (!cache.has(file)) {
      const request = fetch('../data/' + file).then(async response => {
        if (!response.ok) throw new Error('Records unavailable');
        const rows = d3.csvParse(await response.text());
        if (!rows.length) throw new Error('Empty table');
        return rows;
      }).catch(error => {
        cache.delete(file);
        throw error;
      });
      cache.set(file, request);
    }
    return cache.get(file);
  }

  function tableCell(tag, value, scope) {
    const cell = document.createElement(tag);
    cell.textContent = value;
    if (scope) cell.scope = scope;
    return cell;
  }

  function caseCount(raw) {
    if (!/^\d+$/.test(raw)) throw new Error('Invalid case count');
    return Number(raw);
  }

  function fillTable(key, data, year) {
    const byState = key === stateSeries;
    const rows = byState ? data.filter(row => row.year === year) : data;
    if (!rows.length) throw new Error('No observations');
    const fields = byState ? stateFields : ['cases'];
    const fragment = document.createDocumentFragment();
    let total = 0;
    for (const row of rows) {
      const tr = document.createElement('tr');
      tr.append(tableCell('th', byState ? row.state : row.year, 'row'));
      for (const field of fields) {
        const count = caseCount(row[field]);
        if (field === 'cases') total += count;
        tr.append(tableCell('td', format.format(count)));
      }
      fragment.append(tr);
    }
    get('history-rows').replaceChildren(fragment);
    get('history-caption').textContent = byState
      ? 'Reported poliomyelitis by reporting area, ' + year
      : 'Reported poliomyelitis, United States';
    get('table-status').textContent = byState
      ? rows.length + ' reporting areas · ' + format.format(total) + ' cases in ' + year
      : rows.length + ' annual observations';
    get('table-region').hidden = false;
    get('table-region').scrollTop = 0;
  }

  function archivedSeries(requested) {
    const notice = get('archive-notice');
    notice.hidden = !Object.hasOwn(international, requested);
    if (notice.hidden) return;
    const {label, publisher, url} = international[requested];
    const link = document.createElement('a');
    link.href = url;
    link.textContent = 'Open the series at ' + publisher;
    notice.replaceChildren(label + ' is available directly from its publisher. ', link, '.');
  }

  async function showSeries() {
    const current = ++revision;
    const params = new URLSearchParams(location.search);
    const requested = params.get('series');
    const key = Object.hasOwn(series, requested) ? requested : stateSeries;
    const config = series[key];
    const year = params.get('year') === '1957' ? '1957' : '1956';
    archivedSeries(requested);
    for (const link of document.querySelectorAll('#series-nav [data-series]')) {
      if (link.dataset.series === key) link.setAttribute('aria-current', 'page');
      else link.removeAttribute('aria-current');
    }
    get('series-title').textContent = config.title;
    get('series-period').textContent = config.period;
    get('series-definition').textContent = config.definition;
    get('series-note').textContent = config.note;
    get('series-source').href = config.source;
    get('series-source').textContent = config.citation;
    get('series-terms').href = config.terms;
    const download = get('series-download');
    download.textContent = config.download;
    download.href = '../data/' + config.file;
    download.download = config.file;
    get('year-control').hidden = key !== stateSeries;
    yearSelect.value = year;
    get('column-headings').replaceChildren(...config.headings.map(heading => tableCell('th', heading, 'col')));
    get('table-region').hidden = true;
    get('table-retry').hidden = true;
    get('table-status').textContent = 'Loading records…';
    try {
      const rows = await loadRows(config.file);
      if (current === revision) fillTable(key, rows, year);
    } catch {
      if (current !== revision) return;
      get('table-status').textContent = 'The records could not be loaded. Retry or use a CSV download.';
      get('table-retry').hidden = false;
    }
  }

  function navigate(url) {
    if (url.href !== location.href) history.pushState(null, '', url);
    showSeries();
  }

  for (const link of document.querySelectorAll('#series-nav [data-series]')) {
    link.addEventListener('click', event => {
      if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      navigate(new URL(link.href));
    });
  }
  yearSelect.addEventListener('change', () => {
    const url = new URL(location.href);
    url.search = new URLSearchParams({series: stateSeries, year: yearSelect.value});
    navigate(url);
  });
  get('table-retry').addEventListener('click', showSeries);
  window.addEventListener('popstate', showSeries);
  showSeries();
})();

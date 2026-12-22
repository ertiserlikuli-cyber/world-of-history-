const $ = (selector) => document.querySelector(selector);
const page = document.body.dataset.page;
const store = {
  get(key) { try { return JSON.parse(localStorage.getItem(key)); } catch { return null; } },
  set(key, value) { try { localStorage.setItem(key, JSON.stringify(value)); } catch { /* storage may be unavailable */ } }
};
const yearLabel = (year) => year < 0 ? `${Math.abs(year)} BCE` : `${year} CE`;
const PAGES = [['index', 'Home'], ['events', 'Events & AI'], ['figures', 'Figures'], ['map', 'Map'], ['about', 'About']];
const navLinks = () => PAGES.map(([file, label]) => `<a href="${file}.html"${page === `${file}.html` ? ' class="on" aria-current="page"' : ''}>${label}</a>`).join('');

$('header').innerHTML = `<a class="logo" href="index.html"><span class="logo-mark" aria-hidden="true">⌛</span><span>World of History</span></a><nav aria-label="Main navigation">${navLinks()}<button id="theme" class="theme-toggle" aria-label="Switch to dark theme" title="Change theme">☾</button></nav>`;
$('footer').innerHTML = `<div><h3>World of History</h3><p>An interactive student encyclopedia connecting historical events, people and places.</p><p class="footer-author"><b>Author:</b> Yerlikuly Yertis</p></div><div><h3>Course Information</h3><p>ICT — Information and Communication Technologies<br>Narxoz University · School of Digital Technologies</p><h3 class="degree-heading">Degree Programs</h3><p>B 045 BBA in Accounting</p></div><div><h3>Explore the website</h3>${navLinks()}</div><p class="footer-bottom">© 2026 Yerlikuly Yertis · ICT Project</p>`;

document.documentElement.dataset.theme = store.get('theme') || 'light';
$('#theme').textContent = document.documentElement.dataset.theme === 'dark' ? '☀' : '☾';
$('#theme').setAttribute('aria-label', document.documentElement.dataset.theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme');
$('#theme').onclick = () => {
  const next = document.documentElement.dataset.theme === 'light' ? 'dark' : 'light';
  document.documentElement.dataset.theme = next;
  store.set('theme', next);
  $('#theme').textContent = next === 'dark' ? '☀' : '☾';
  $('#theme').setAttribute('aria-label', next === 'dark' ? 'Switch to light theme' : 'Switch to dark theme');
};

document.body.insertAdjacentHTML('beforeend', `<button id="up" aria-label="Return to beginning">↑ Return to beginning</button><button id="open" aria-expanded="false" aria-controls="chat">HistoryBot</button><section id="chat" hidden aria-label="History chatbot"><div class="chat-head"><b>HistoryBot</b><button id="close-chat" aria-label="Close chat">×</button></div><div id="log" aria-live="polite"><p class="bot">Ask about an event, a person or a year. Try “1465”, “Abai” or “Berlin Wall”.</p></div><input id="msg" placeholder="Type a history question and press Enter" aria-label="History question"></section>`);
$('#up').onclick = () => window.scrollTo({ top: 0, behavior: 'smooth' });
$('#open').onclick = () => { $('#chat').hidden = !$('#chat').hidden; $('#open').setAttribute('aria-expanded', String(!$('#chat').hidden)); if (!$('#chat').hidden) $('#msg').focus(); };
$('#close-chat').onclick = () => { $('#chat').hidden = true; $('#open').setAttribute('aria-expanded', 'false'); };

function chatbotAnswer(question) {
  const q = question.toLowerCase().trim();
  const yearMatch = q.match(/-?\d{1,4}/);
  const tokens = q.split(/[^a-zа-яё0-9-]+/).filter(word => word.length > 2);
  const records = [
    ...EVENTS.map(event => ({ title: event.title, searchable: `${event.title} ${event.era} ${event.region} ${event.text}`, answer: `${yearLabel(event.year)} — ${event.title}. ${event.text}` })),
    ...PEOPLE.map(person => ({ title: person.name, searchable: `${person.name} ${person.role} ${person.region} ${person.summary} ${person.impact}`, answer: `${person.name} (${person.dates}) — ${person.role}. ${person.summary} ${person.impact}` }))
  ];
  let best = null, bestScore = 0;
  for (const record of records) {
    const text = record.searchable.toLowerCase();
    let score = tokens.reduce((sum, token) => sum + (text.includes(token) ? (token.length > 5 ? 2 : 1) : 0), 0);
    if (yearMatch && record.answer.includes(yearMatch[0])) score += 6;
    if (q.includes(record.title.toLowerCase())) score += 8;
    if (score > bestScore) { bestScore = score; best = record; }
  }
  return best && bestScore > 0 ? best.answer : 'I could not find an exact match in this project database. Try a person, a historical event, a place or a year shown on the Events page.';
}
$('#msg').onkeydown = (event) => {
  if (event.key !== 'Enter' || !event.target.value.trim()) return;
  const log = $('#log'), question = event.target.value.trim();
  for (const [kind, message] of [['me', question], ['bot', chatbotAnswer(question)]]) {
    const p = document.createElement('p'); p.className = kind; p.textContent = message; log.append(p);
  }
  event.target.value = ''; log.scrollTop = log.scrollHeight;
};

function centuryOf(year) { return year < 0 ? -Math.ceil(Math.abs(year) / 100) : Math.ceil(year / 100); }
function centuryName(value) {
  const n = Math.abs(value), suffix = n % 100 >= 11 && n % 100 <= 13 ? 'th' : ({1:'st',2:'nd',3:'rd'}[n % 10] || 'th');
  return `${n}${suffix} century${value < 0 ? ' BCE' : ''}`;
}

if (page === 'events.html') {
  const saved = store.get('events-progress') || {};
  const select = $('#agentCentury');
  const centuryValues = [...new Set(EVENTS.map(event => centuryOf(event.year)))].sort((a, b) => a - b);
  select.add(new Option('All periods', 'all'));
  centuryValues.forEach(value => select.add(new Option(centuryName(value), String(value))));

  const updateAgent = () => {
    const value = select.value;
    const group = value === 'all' ? EVENTS : EVENTS.filter(event => centuryOf(event.year) === Number(value));
    const regions = [...new Set(group.map(event => event.region))];
    const byRegion = regions.map(region => [region, group.filter(event => event.region === region).length]).sort((a, b) => b[1] - a[1]);
    const first = [...group].sort((a, b) => a.year - b.year)[0];
    const last = [...group].sort((a, b) => b.year - a.year)[0];
    $('#agent-summary').textContent = group.length
      ? `${value === 'all' ? 'The full timeline' : centuryName(Number(value))} includes ${group.length} selected milestones across ${regions.length} regions. The earliest record is ${yearLabel(first.year)} (${first.title}); the latest is ${yearLabel(last.year)} (${last.title}). ${byRegion[0][0]} has the largest number of entries in this selection.`
      : 'There are no events in this period yet.';
    $('#agent-stats').innerHTML = [[group.length, 'events'], [regions.length, 'regions'], [byRegion[0]?.[0] || '—', 'most represented']]
      .map(([number, label]) => `<div class="agent-stat"><b>${number}</b><span>${label}</span></div>`).join('');
    $('#agent-tip').textContent = group.length > 1
      ? `Study tip: compare the causes and consequences of ${first.title} and ${last.title}. Dates show when events happened, while the notes in the table explain why they mattered.`
      : 'Study tip: choose another period to compare more events.';
  };
  $('#runAgent').onclick = updateAgent;
  select.onchange = updateAgent;
  updateAgent();

  const eraSelect = $('#era'), regionSelect = $('#region');
  ['era', 'region'].forEach(key => {
    const target = key === 'era' ? eraSelect : regionSelect;
    [...new Set(EVENTS.map(event => event[key]))].sort().forEach(value => target.add(new Option(value, value)));
  });
  let ascending = true;
  const drawTable = () => {
    const query = $('#q').value.trim().toLowerCase();
    const filtered = EVENTS.filter(event =>
      `${event.title} ${event.text} ${event.year} ${event.era} ${event.region}`.toLowerCase().includes(query) &&
      (!eraSelect.value || event.era === eraSelect.value) && (!regionSelect.value || event.region === regionSelect.value)
    ).sort((a, b) => ascending ? a.year - b.year : b.year - a.year);
    const rows = $('#rows'); rows.textContent = '';
    filtered.forEach(event => {
      const row = rows.insertRow();
      const dateCell = row.insertCell(); dateCell.textContent = yearLabel(event.year);
      const titleCell = row.insertCell();
      const strong = document.createElement('strong'); strong.textContent = event.title; titleCell.append(strong);
      const detail = document.createElement('small'); detail.textContent = event.text; titleCell.append(detail);
      row.insertCell().textContent = event.era;
      row.insertCell().textContent = event.region;
      const noteCell = row.insertCell(); const note = document.createElement('input'); note.type = 'text'; note.placeholder = 'Add a note'; note.setAttribute('aria-label', `Note for ${event.title}`); note.value = saved[event.title]?.note || ''; noteCell.append(note);
      const studiedCell = row.insertCell(); studiedCell.className = 'status-cell'; const studied = document.createElement('input'); studied.type = 'checkbox'; studied.checked = !!saved[event.title]?.done; studied.setAttribute('aria-label', `Mark ${event.title} as studied`); const status = document.createElement('span'); status.className = `status-pill ${studied.checked ? 'is-done' : 'is-pending'}`; status.textContent = studied.checked ? 'Studied' : 'To review'; studiedCell.append(status, studied);
      const save = () => { saved[event.title] = { note: note.value, done: studied.checked }; status.className = `status-pill ${studied.checked ? 'is-done' : 'is-pending'}`; status.textContent = studied.checked ? 'Studied' : 'To review'; store.set('events-progress', saved); updateCount(filtered.length); };
      note.addEventListener('input', save); studied.addEventListener('change', save);
    });
    updateCount(filtered.length);
  };
  function updateCount(visible) {
    const studied = Object.values(saved).filter(item => item.done).length;
    $('#count').textContent = `Showing ${visible} of ${EVENTS.length} milestones · ${studied} marked as studied. Your notes are saved in this browser.`;
  }
  $('#q').oninput = eraSelect.onchange = regionSelect.onchange = drawTable;
  $('#sort').onclick = () => { ascending = !ascending; $('#sort').textContent = ascending ? 'Year ↑' : 'Year ↓'; drawTable(); };
  drawTable();
}

if (page === 'figures.html') {
  $('#people').innerHTML = PEOPLE.filter(person => !person.name.includes('Gagarin')).map(person => `
    <article class="card person-card">
      <div class="person-top"><div class="ava" aria-hidden="true">${person.name.split(' ').map(part => part[0]).slice(0, 2).join('')}</div><div><h3>${person.name}</h3><p class="muted">${person.dates} · ${person.region}</p></div></div>
      <p class="person-role">${person.role}</p><p>${person.summary}</p>
      <div class="impact"><b>Historical impact</b><p>${person.impact}</p></div>
      <p class="fact"><b>Did you know?</b> ${person.fact}</p>
    </article>`).join('');
}

if (page === 'map.html') {
  const formatLocation = event => `${yearLabel(event.year)} · ${event.title} (${event.region}). ${event.text}`;
  const showEvent = event => { $('#info').textContent = formatLocation(event); };
  const drawEvents = (era = '') => {
    const list = EVENTS.filter(event => !era || event.era === era);
    const dots = $('#dots'); dots.textContent = '';
    $('#places').textContent = '';
    list.forEach(event => {
      const circle = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
      circle.setAttribute('cx', (event.lon + 180) / 360 * 1000);
      circle.setAttribute('cy', (90 - event.lat) / 180 * 500);
      circle.setAttribute('r', 6.2); circle.setAttribute('tabindex', '0'); circle.setAttribute('role', 'button');
      circle.setAttribute('aria-label', `${event.title}, ${yearLabel(event.year)}`);
      const title = document.createElementNS('http://www.w3.org/2000/svg', 'title'); title.textContent = `${yearLabel(event.year)} — ${event.title}`; circle.append(title);
      circle.addEventListener('click', () => showEvent(event));
      circle.addEventListener('keydown', key => { if (key.key === 'Enter' || key.key === ' ') { key.preventDefault(); showEvent(event); } });
      dots.append(circle);
      const button = document.createElement('button'); button.className = 'place-pill'; button.textContent = `${yearLabel(event.year)} · ${event.title}`; button.onclick = () => showEvent(event); $('#places').append(button);
    });
    if (list[0]) showEvent(list[0]);
  };
  const eraButtons = $('#eras');
  ['', ...new Set(EVENTS.map(event => event.era))].forEach(era => {
    const button = document.createElement('button'); button.className = 'filter-pill'; button.textContent = era || 'All periods';
    button.onclick = () => { eraButtons.querySelectorAll('button').forEach(item => item.classList.toggle('selected', item === button)); drawEvents(era); };
    eraButtons.append(button);
    if (!era) button.classList.add('selected');
  });
  $('#regions').innerHTML = [...new Set(EVENTS.map(event => event.region))].sort().map(region => `
    <article class="card region-card"><h3>${region}</h3><p>${EVENTS.filter(event => event.region === region).length} milestones in this region.</p><ul>${EVENTS.filter(event => event.region === region).map(event => `<li><b>${yearLabel(event.year)}:</b> ${event.title}</li>`).join('')}</ul></article>`).join('');
  drawEvents('');
}

if (page === 'about.html' && $('#feedbackForm')) {
  $('#feedbackForm').addEventListener('submit', (event) => {
    event.preventDefault();
    const name = $('#feedbackName').value.trim();
    const email = $('#feedbackEmail').value.trim();
    const message = $('#feedbackMessage').value.trim();
    if (!name || !email || !message) return;
    const inbox = store.get('history-feedback') || [];
    inbox.push({ name, email, message, createdAt: new Date().toISOString() });
    store.set('history-feedback', inbox.slice(-25));
    $('#feedbackStatus').textContent = `Thank you, ${name}. Your message has been saved in this browser as a project demo. It has not been emailed.`;
    $('#feedbackForm').reset();
  });
}

// Reveal content as it enters the viewport; keep everything visible when reduced motion is preferred.
const revealTargets = document.querySelectorAll('main > section, main > article');
revealTargets.forEach((element) => element.classList.add('reveal'));
if ('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const observer = new IntersectionObserver((entries, activeObserver) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        activeObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.08 });
  revealTargets.forEach((element) => observer.observe(element));
} else {
  revealTargets.forEach((element) => element.classList.add('is-visible'));
}

if (page === 'events.html') {
  const sorted = [...EVENTS].sort((a, b) => a.year - b.year);
  const leaders = key => {
    const counts = {};
    EVENTS.forEach(event => { const k = key(event); counts[k] = (counts[k] || 0) + 1; });
    const max = Math.max(...Object.values(counts));
    return [Object.keys(counts).filter(k => counts[k] === max), max];
  };
  const answers = {
    region: () => { const [names, n] = leaders(e => e.region); return `${names.join(' and ')}: ${n} of ${EVENTS.length} events.`; },
    first: () => `${yearLabel(sorted[0].year)}: ${sorted[0].title}. ${sorted[0].text}`,
    century: () => { const [values, n] = leaders(e => centuryOf(e.year)); return `${values.map(v => centuryName(Number(v))).join(' and ')}: ${n} events each.`.replace(/^([^ ]+ century( BCE)?: \d+ events) each/, '$1'); },
    gap: () => { let best = 1; for (let i = 2; i < sorted.length; i++) if (sorted[i].year - sorted[i - 1].year > sorted[best].year - sorted[best - 1].year) best = i; const x = sorted[best - 1], y = sorted[best]; return `About ${y.year - x.year} years, between ${x.title} (${yearLabel(x.year)}) and ${y.title} (${yearLabel(y.year)}).`; }
  };
  document.querySelectorAll('.agent-questions button').forEach(button => { button.onclick = () => { $('#agent-answer').textContent = answers[button.dataset.q](); }; });
}

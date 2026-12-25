/* ============================================================
   WORLD OF HISTORY — SHARED JAVASCRIPT
   This file connects the five HTML pages to the project data.

   CONTENTS
   1. Shared helpers, current page and browser storage
   2. Navigation, footer and HistoryBot interface
   3. HistoryBot keyword search
   4. Date and century helpers
   5. Events Analysis Agent and dynamic study table
   6. Historical Figures cards
   7. Map markers and territory profiles
   8. About feedback demonstration
   9. Scroll-reveal effect
   10. Quick answers for the Events Analysis Agent
   ============================================================ */

// 1. Shared helpers, page information and browser storage.
// Select an element from the current page.
const $ = (selector) => document.querySelector(selector);
const page = document.body.dataset.page;
// Small wrapper around localStorage: the website can continue if storage is blocked.
const store = {
    get(key) {
        try {
            return JSON.parse(localStorage.getItem(key));
        } catch {
            return null;
        }
    },
    set(key, value) {
        try {
            localStorage.setItem(key, JSON.stringify(value));
        } catch {
            // Browser storage may be unavailable or full.
        }
    }
};
const yearLabel = (year) => year < 0 ? `${Math.abs(year)} BCE` : `${year} CE`;
// One list controls the links in both the header and the footer.
const PAGES = [
    ['index', 'Home'],
    ['events', 'Events & AI'],
    ['figures', 'Figures'],
    ['map', 'Map'],
    ['about', 'About']
];
const navLinks = () => PAGES
    .map(([file, label]) => {
        const isCurrentPage = page === `${file}.html`;
        const activeAttributes = isCurrentPage ? ' class="on" aria-current="page"' : '';

        return `<a href="${file}.html"${activeAttributes}>${label}</a>`;
    })
    .join('');
// 2. Build the same navigation and footer on every page.
// Insert the shared site header and footer before page-specific features run.
$('header').innerHTML = `
    <a class="logo" href="index.html">
        <span class="logo-mark" aria-hidden="true">⌛</span><span>World of History</span>
    </a>
    <nav aria-label="Main navigation">${navLinks()}</nav>
`;
$('footer').innerHTML = `
    <div>
        <h3>World of History</h3>
        <p>An interactive student encyclopedia connecting historical events, people and places.</p>
        <p class="footer-author"><b>Author:</b> Yerlikuly Yertis</p>
    </div>
    <div>
        <h3>Course Information</h3>
        <p>ICT — Information and Communication Technologies<br>Narxoz University · School of Digital Technologies</p>
        <h3 class="degree-heading">Degree Programs</h3>
        <p>B 045 BBA in Accounting</p>
    </div>
    <div>
        <h3>Explore the website</h3>
        ${navLinks()}
    </div>
    <p class="footer-bottom">© 2026 Yerlikuly Yertis · ICT Project</p>
`;
// Add the HistoryBot panel and the two floating navigation controls.
document.body.insertAdjacentHTML('beforeend', `
    <button id="up" aria-label="Return to beginning">↑ Return to beginning</button>
    <button id="open" aria-expanded="false" aria-controls="chat">HistoryBot</button>
    <section id="chat" hidden aria-label="History chatbot">
        <div class="chat-head">
            <b>HistoryBot</b>
            <button id="close-chat" aria-label="Close chat">×</button>
        </div>
        <div id="log" aria-live="polite">
            <p class="bot">👋 Hello! I am HistoryBot. Ask me about an event, a person or a year, or choose a question below.</p>
        </div>
        <div class="chat-chips"><button type="button">Who was Napoleon?</button><button type="button">Who was Einstein?</button><button type="button">What was the Silk Road?</button><button type="button">Who was Abai?</button><button type="button">1465</button><button type="button">What can you do?</button></div>
        <div class="chat-row"><input id="msg" placeholder="Type a question" aria-label="History question"><button type="button" id="send">Send</button></div>
    </section>
`);
$('#up').onclick = () => window.scrollTo({ top: 0, behavior: 'smooth' });
$('#open').onclick = () => {
    $('#chat').hidden = !$('#chat').hidden;
    $('#open').setAttribute('aria-expanded', String(!$('#chat').hidden));

    if (!$('#chat').hidden) {
        $('#msg').focus();
    }
};
$('#close-chat').onclick = () => {
    $('#chat').hidden = true;
    $('#open').setAttribute('aria-expanded', 'false');
};
// 3. HistoryBot: find matching events and people in the local dataset.
// Compare a question with the local event and biography data.
function chatbotAnswer(question) {
    const q = question.toLowerCase().trim();
    // First check the prepared answers: the longest matching keyword wins.
    const clean = ` ${q.replace(/[^a-z0-9]+/g, ' ').trim()} `;
    let faqAnswer = '', faqLength = 0;
    for (const [, keys, answer] of BOT_FAQ) {
        for (const key of keys.split('|')) {
            if (key.length > faqLength && clean.includes(` ${key} `)) {
                faqAnswer = answer;
                faqLength = key.length;
            }
        }
    }
    if (faqAnswer) return faqAnswer;
    const yearMatch = q.match(/-?\d{1,4}/);
    // Compare whole words only and ignore common question words.
    const stop = new Set('who what when where why how was were the and did does about tell happened happen with from for that this are his her'.split(' '));
    const words = value => value.toLowerCase().split(/[^a-z0-9]+/).filter(word => word.length > 2).map(word => word.replace(/s$/, ''));
    const tokens = words(q).filter(word => !stop.has(word) && !stop.has(word + 's'));
    const records = [
        ...EVENTS.map(event => ({
            title: event.title,
            searchable: `${event.title} ${event.era} ${event.region} ${event.text}`,
            answer: `${yearLabel(event.year)} — ${event.title}. ${event.text}`
        })),
        ...PEOPLE.map(person => ({
            title: person.name,
            searchable: `${person.name} ${person.role} ${person.region} ${person.summary} ${person.impact}`,
            answer: `${person.name} (${person.dates}) — ${person.role}. ${person.summary} ${person.impact}`
        }))
    ];
    let best = null;
    let bestScore = 0;
    for (const record of records) {
        const text = new Set(words(record.searchable));
        const title = new Set(words(record.title));
        let score = tokens.reduce((sum, token) => sum + (title.has(token) ? 4 : text.has(token) ? 1 : 0), 0);
        if (yearMatch && new RegExp(`\\b${yearMatch[0].replace('-', '')}\\b`).test(record.answer))
            score += 6;
        if (q.includes(record.title.toLowerCase()))
            score += 8;
        if (score > bestScore) {
            bestScore = score;
            best = record;
        }
    }
    if (best && bestScore > 0) {
        return best.answer;
    }

    return 'I could not find an exact match in this project database. Try a person, a historical event, a place or a year shown on the Events page.';
}
function askBot(question) {
    if (!question) return;
    const log = $('#log');
    for (const [kind, message] of [['me', question], ['bot', chatbotAnswer(question)]]) {
        const p = document.createElement('p');
        p.className = kind;
        p.textContent = message;
        log.append(p);
    }
    $('#msg').value = '';
    log.scrollTop = log.scrollHeight;
}
$('#msg').onkeydown = event => { if (event.key === 'Enter') askBot(event.target.value.trim()); };
$('#send').onclick = () => askBot($('#msg').value.trim());
document.querySelectorAll('.chat-chips button').forEach(button => button.onclick = () => askBot(button.textContent));
// 4. Date helpers used by the Events page and its analysis tool.
// Convert a year into its century number; negative years are BCE.
function centuryOf(year) {
    return year < 0
        ? -Math.ceil(Math.abs(year) / 100)
        : Math.ceil(year / 100);
}

function centuryName(value) {
    const n = Math.abs(value);
    const suffix = n % 100 >= 11 && n % 100 <= 13
        ? 'th'
        : ({ 1: 'st', 2: 'nd', 3: 'rd' }[n % 10] || 'th');

    return `${n}${suffix} century${value < 0 ? ' BCE' : ''}`;
}
// 5. Events page: Event Analysis Agent and dynamic study table.
// EVENTS: analyse the dataset, then build the searchable study table.
if (page === 'events.html') {
    const saved = store.get('events-progress') || {};
    // Fill the century selector using the same event data as the timeline.
    const select = $('#agentCentury');
    const centuryValues = [...new Set(EVENTS.map(event => centuryOf(event.year)))].sort((a, b) => a - b);
    select.add(new Option('All periods', 'all'));
    centuryValues.forEach(value => select.add(new Option(centuryName(value), String(value))));
    // Recalculate the summary and statistics when the selected period changes.
    const updateAgent = () => {
        const value = select.value;
        const group = value === 'all' ? EVENTS : EVENTS.filter(event => centuryOf(event.year) === Number(value));
        const regions = [...new Set(group.map(event => event.region))];
        const byRegion = regions
            .map(region => [region, group.filter(event => event.region === region).length])
            .sort((a, b) => b[1] - a[1]);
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

    // Render the visible table rows after a search, filter or sort change.
    const drawTable = () => {
        const query = $('#q').value.trim().toLowerCase();
        const filtered = EVENTS
            .filter(event => {
                const searchableText = `${event.title} ${event.text} ${event.year} ${event.era} ${event.region}`.toLowerCase();
                const matchesSearch = searchableText.includes(query);
                const matchesEra = !eraSelect.value || event.era === eraSelect.value;
                const matchesRegion = !regionSelect.value || event.region === regionSelect.value;
                return matchesSearch && matchesEra && matchesRegion;
            })
            .sort((a, b) => ascending ? a.year - b.year : b.year - a.year);
        const rows = $('#rows');
        rows.textContent = '';
        filtered.forEach(event => {
            const row = rows.insertRow();
            const dateCell = row.insertCell();
            dateCell.textContent = yearLabel(event.year);
            const titleCell = row.insertCell();
            const strong = document.createElement('strong');
            strong.textContent = event.title;
            titleCell.append(strong);
            const detail = document.createElement('small');
            detail.textContent = event.text;
            titleCell.append(detail);
            row.insertCell().textContent = event.era;
            row.insertCell().textContent = event.region;
            const noteCell = row.insertCell();
            const note = document.createElement('input');
            note.type = 'text';
            note.placeholder = 'Add a note';
            note.setAttribute('aria-label', `Note for ${event.title}`);
            note.value = saved[event.title]?.note || '';
            noteCell.append(note);
            const studiedCell = row.insertCell();
            studiedCell.className = 'status-cell';
            const studied = document.createElement('input');
            studied.type = 'checkbox';
            studied.checked = !!saved[event.title]?.done;
            studied.setAttribute('aria-label', `Mark ${event.title} as studied`);
            const status = document.createElement('span');
            status.className = `status-pill ${studied.checked ? 'is-done' : 'is-pending'}`;
            status.textContent = studied.checked ? 'Studied' : 'To review';
            studiedCell.append(status, studied);
            const save = () => {
                saved[event.title] = {
                    note: note.value,
                    done: studied.checked
                };
                status.className = `status-pill ${studied.checked ? 'is-done' : 'is-pending'}`;
                status.textContent = studied.checked ? 'Studied' : 'To review';
                store.set('events-progress', saved);
                updateCount(filtered.length);
            };
            note.addEventListener('input', save);
            studied.addEventListener('change', save);
        });
        updateCount(filtered.length);
    };
    // Keep the visible-record count and study-progress total in sync.
    function updateCount(visible) {
        const studied = Object.values(saved).filter(item => item.done).length;
        $('#count').textContent = `Showing ${visible} of ${EVENTS.length} milestones · ${studied} marked as studied. Your notes are saved in this browser.`;
    }
    $('#q').oninput = eraSelect.onchange = regionSelect.onchange = drawTable;
    $('#sort').onclick = () => {
        ascending = !ascending;
        $('#sort').textContent = ascending ? 'Year ↑' : 'Year ↓';
        drawTable();
    };
    drawTable();
}
// 6. Figures page: create biography cards from PEOPLE.
// FIGURES: create biography cards from the PEOPLE data array.
if (page === 'figures.html') {
    $('#people').innerHTML = PEOPLE.filter(person => !person.name.includes('Gagarin')).map(person => `
    <article class="card person-card">
      <div class="person-top"><div class="ava" aria-hidden="true">${person.name.split(' ').map(part => part[0]).slice(0, 2).join('')}</div><div><h3>${person.name}</h3><p class="muted">${person.dates} · ${person.region}</p></div></div>
      <p class="person-role">${person.role}</p><p>${person.summary}</p>
      <div class="impact"><b>Historical impact</b><p>${person.impact}</p></div>
      <p class="fact"><b>Did you know?</b> ${person.fact}</p>
    </article>`).join('');
}
// 7. Map page: render territory profiles and selectable event markers.
// MAP: draw event markers and show the matching territory profile.
if (page === 'map.html') {
    const info = $('#info');
    const safe = value => String(value ?? '').replace(/[&<>"']/g, char => ({
        '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
    }[char]));
    const maxArea = 24000000;
    // Build the information card for the selected historical event.
    const renderTerritory = (event) => {
        const data = TERRITORY_DATA[event.title] || {
            polity: 'Historical context not yet documented',
            peak: 'No verified peak-period record is attached to this event.',
            areaLabel: 'No reliable area estimate',
            extent: 'The marker indicates the approximate location of the event, not a complete territorial boundary.',
            modernPlaces: 'See the event sources for further context.',
            note: 'The project avoids assigning a modern national boundary to a historical event where that would be misleading.',
            sources: []
        };
        const areaBlock = data.areaKm2
            ? `<strong class="area-number">${safe(data.areaLabel)}</strong>
         <div class="area-meter" role="img" aria-label="Approximate area comparison: ${safe(data.areaLabel)}">
           <span style="width:${Math.max(1, Math.min(100, data.areaKm2 / maxArea * 100)).toFixed(1)}%"></span>
         </div>
         <p class="area-scale-note">Scale bar is illustrative only. Comparisons are not strictly like-for-like: historical imperial control, modern state territory, land area and water area use different definitions.</p>`
            : `<strong class="area-number area-unavailable">${safe(data.areaLabel || 'No reliable area estimate')}</strong>
         <p class="area-scale-note">A single figure is not shown where borders, effective control or historical measurement are too uncertain. The geographical description and sources are provided instead.</p>`;
        const sourceLinks = (data.sources || []).map(source => `<li><a href="${safe(source.url)}" target="_blank" rel="noopener noreferrer">${safe(source.label)} ↗</a></li>`).join('');
        const mapLink = data.mapUrl
            ? `<a class="territory-map-link" href="${safe(data.mapUrl)}" target="_blank" rel="noopener noreferrer">${safe(data.mapLabel || 'Open historical map')} ↗</a>`
            : '';
        const mapPreview = data.mapImageUrl
            ? `<figure class="territory-map-figure"><a href="${safe(data.mapUrl || data.mapImageCreditUrl || data.mapImageUrl)}" target="_blank" rel="noopener noreferrer"><img class="territory-map-image" src="${safe(data.mapImageUrl)}" alt="${safe(data.mapImageAlt || 'Historical territory map')}" loading="lazy"></a><figcaption>${safe(data.mapImageCredit || 'Historical map; see the source page for attribution and licence.')}${data.mapImageCreditUrl ? ` <a href="${safe(data.mapImageCreditUrl)}" target="_blank" rel="noopener noreferrer">Source and licence ↗</a>` : ''}</figcaption></figure>`
            : '';
        info.innerHTML = `
      <article class="territory-panel">
        <div class="territory-heading">
          <div><p class="territory-eyebrow">SELECTED HISTORICAL MILESTONE</p>
            <h3>${safe(event.title)}</h3>
            <p class="territory-date">${safe(yearLabel(event.year))} <span>·</span> ${safe(event.region)} <span>·</span> ${safe(event.era)}</p>
          </div>
          <span class="territory-stamp">${safe(data.shortLabel || 'TERRITORY FILE')}</span>
        </div>
        <p class="territory-event-text">${safe(event.text)}</p>
        <div class="territory-data-grid">
          <section class="territory-data-block">
            <span class="territory-label">STATE / POLITY</span>
            <h4>${safe(data.polity)}</h4>
            <p>${safe(data.peak)}</p>
          </section>
          <section class="territory-data-block area-block">
            <span class="territory-label">LATER TERRITORIAL PEAK</span>
            ${areaBlock}
          </section>
        </div>
        <section class="territory-description">
          <h4>Geographical extent</h4>
          <p>${safe(data.extent)}</p>
        </section>
        ${data.modernPlaces ? `<section class="territory-description"><h4>Modern geographical reference</h4><p>${safe(data.modernPlaces)}</p></section>` : ''}
        ${data.note ? `<p class="territory-caveat"><b>Historical note:</b> ${safe(data.note)}</p>` : ''}
        ${mapPreview}
        <div class="territory-links">
          ${mapLink}
          ${sourceLinks ? `<div class="territory-sources"><h4>Sources and further reading</h4><ul>${sourceLinks}</ul></div>` : '<p class="territory-no-source">No external reference has been attached to this entry yet.</p>'}
        </div>
      </article>`;
        const mapImage = info.querySelector('.territory-map-image');
        if (mapImage)
            mapImage.addEventListener('error', () => {
                const figure = mapImage.closest('.territory-map-figure');
                if (figure)
                    figure.remove();
            }, { once: true });
    };
    const showEvent = (event, marker = null, button = null) => {
        renderTerritory(event);
        document.querySelectorAll('#dots circle').forEach(dot => dot.classList.toggle('is-selected', dot === marker));
        document.querySelectorAll('#places .place-pill').forEach(item => item.classList.toggle('is-selected', item === button));
    };
    // Draw map markers and the matching list for the selected historical period.
    const drawEvents = (era = '') => {
        const list = EVENTS.filter(event => !era || event.era === era);
        const dots = $('#dots');
        dots.textContent = '';
        $('#places').textContent = '';
        list.forEach(event => {
            const circle = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
            circle.setAttribute('cx', (event.lon + 180) / 360 * 1000);
            circle.setAttribute('cy', (90 - event.lat) / 180 * 500);
            circle.setAttribute('r', 6.8);
            circle.setAttribute('tabindex', '0');
            circle.setAttribute('role', 'button');
            circle.setAttribute('aria-label', `${event.title}, ${yearLabel(event.year)}`);
            const title = document.createElementNS('http://www.w3.org/2000/svg', 'title');
            title.textContent = `${yearLabel(event.year)} — ${event.title}`;
            circle.append(title);
            circle.addEventListener('click', () => showEvent(event, circle, button));
            circle.addEventListener('keydown', key => { if (key.key === 'Enter' || key.key === ' ') {
                key.preventDefault();
                showEvent(event, circle, button);
            } });
            dots.append(circle);
            const button = document.createElement('button');
            button.className = 'place-pill';
            button.type = 'button';
            button.textContent = `${yearLabel(event.year)} · ${event.title}`;
            button.addEventListener('click', () => showEvent(event, circle, button));
            $('#places').append(button);
            if (list[0] === event)
                showEvent(event, circle, button);
        });
        if (!list.length)
            info.textContent = 'There are no milestones in this period.';
    };
    const eraButtons = $('#eras');
    ['', ...new Set(EVENTS.map(event => event.era))].forEach(era => {
        const button = document.createElement('button');
        button.className = 'filter-pill';
        button.type = 'button';
        button.textContent = era || 'All periods';
        button.addEventListener('click', () => { eraButtons.querySelectorAll('button').forEach(item => item.classList.toggle('selected', item === button)); drawEvents(era); });
        eraButtons.append(button);
        if (!era)
            button.classList.add('selected');
    });
    $('#regions').innerHTML = [...new Set(EVENTS.map(event => event.region))].sort().map(region => `
    <article class="card region-card"><h3>${safe(region)}</h3><p>${EVENTS.filter(event => event.region === region).length} milestones in this region.</p><ul>${EVENTS.filter(event => event.region === region).map(event => `<li><b>${safe(yearLabel(event.year))}:</b> ${safe(event.title)}</li>`).join('')}</ul></article>`).join('');
    drawEvents('');
}
// 8. About page: save the demonstration feedback form in this browser.
if (page === 'about.html' && $('#feedbackForm')) {
    $('#feedbackForm').addEventListener('submit', (event) => {
        event.preventDefault();
        const name = $('#feedbackName').value.trim();
        const email = $('#feedbackEmail').value.trim();
        const message = $('#feedbackMessage').value.trim();
        if (!name || !email || !message)
            return;
        const inbox = store.get('history-feedback') || [];
        inbox.push({ name, email, message, createdAt: new Date().toISOString() });
        store.set('history-feedback', inbox.slice(-25));
        $('#feedbackStatus').textContent = `Thank you, ${name}. Your message has been saved in this browser as a project demo. It has not been emailed.`;
        $('#feedbackForm').reset();
    });
}
// 9. Shared scroll-reveal effect with reduced-motion support.
// Keep content visible if the browser does not support the observer or reduced motion is preferred.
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
}
else {
    revealTargets.forEach((element) => element.classList.add('is-visible'));
}
// 10. Optional quick-question buttons for the Events Analysis Agent.
// Each button runs one small calculation against the same EVENTS dataset.
if (page === 'events.html') {
    const sortedEvents = [...EVENTS].sort((a, b) => a.year - b.year);

    // Count the values returned by a selector, such as event.region or event century.
    const findMostCommonValues = (getValue) => {
        const counts = {};

        EVENTS.forEach((event) => {
            const value = getValue(event);
            counts[value] = (counts[value] || 0) + 1;
        });

        const highestCount = Math.max(...Object.values(counts));
        const mostCommon = Object.keys(counts)
            .filter((value) => counts[value] === highestCount);

        return [mostCommon, highestCount];
    };

    // These functions provide the short answers shown by the four preset buttons.
    const quickAnswers = {
        region: () => {
            const [regions, count] = findMostCommonValues((event) => event.region);
            return `${regions.join(' and ')}: ${count} of ${EVENTS.length} events.`;
        },

        first: () => {
            const firstEvent = sortedEvents[0];
            return `${yearLabel(firstEvent.year)}: ${firstEvent.title}. ${firstEvent.text}`;
        },

        century: () => {
            const [centuries, count] = findMostCommonValues((event) => centuryOf(event.year));
            return `${centuries.map((value) => centuryName(Number(value))).join(' and ')}: ${count} events each.`
                .replace(/^([^ ]+ century( BCE)?: \d+ events) each/, '$1');
        },

        gap: () => {
            let largestGapIndex = 1;

            for (let index = 2; index < sortedEvents.length; index += 1) {
                const currentGap = sortedEvents[index].year - sortedEvents[index - 1].year;
                const largestGap = sortedEvents[largestGapIndex].year - sortedEvents[largestGapIndex - 1].year;

                if (currentGap > largestGap) {
                    largestGapIndex = index;
                }
            }

            const previousEvent = sortedEvents[largestGapIndex - 1];
            const nextEvent = sortedEvents[largestGapIndex];
            const yearsBetween = nextEvent.year - previousEvent.year;

            return `About ${yearsBetween} years, between ${previousEvent.title} (${yearLabel(previousEvent.year)}) and ${nextEvent.title} (${yearLabel(nextEvent.year)}).`;
        }
    };

    document.querySelectorAll('.agent-questions button').forEach((button) => {
        button.addEventListener('click', () => {
            const answer = quickAnswers[button.dataset.q];
            if (answer) {
                $('#agent-answer').textContent = answer();
            }
        });
    });
}

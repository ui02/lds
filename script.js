/*
 * My Journal — YAML-powered tab content
 *
 * Edit data.yml to update the contents of each index tab.
 * The calendar is generated automatically from year/month, so weekdays
 * and date positions stay correct when you change the month.
 */

const pages = {
  schedule: {
    title: 'Schedule',
    subtitle: 'little moments, written down together',
    number: '01',
    kind: 'schedule'
  },
  calendar: {
    title: 'Calendar',
    subtitle: 'days to look forward to',
    number: '02',
    kind: 'calendar'
  },
  memories: {
    title: 'Memories',
    subtitle: 'the people who make every day brighter',
    number: '03',
    kind: 'memories'
  },
  notes: {
    title: 'Little Notes',
    subtitle: 'a tiny corner for thoughts and wishes',
    number: '04',
    kind: 'notes'
  }
};

const title = document.getElementById('page-title');
const subtitle = document.getElementById('page-subtitle');
const content = document.getElementById('page-content');
const scrollArea = document.getElementById('paper-scroll');
const pageNumber = document.getElementById('page-number');

let tabData = {};
let activeKey = 'schedule';

function makeElement(tag, className, text) {
  const element = document.createElement(tag);
  if (className) element.className = className;
  if (text !== undefined && text !== null) element.textContent = String(text);
  return element;
}

function makeMemoryCard(entry = {}) {
  const card = makeElement('section', 'memory-card');
  card.appendChild(makeElement('h3', '', entry.title ?? entry.date ?? ''));
  card.appendChild(makeElement('p', '', entry.text ?? ''));
  return card;
}

function makeScheduleCard(entry = {}, index = 0) {
  const classes = ['schedule-card'];
  if (index === 1) classes.push('second-card');
  if (index === 2) classes.push('third-card');

  const card = makeElement('article', classes.join(' '));
  card.appendChild(makeElement('span', 'time-badge', entry.date ?? ''));
  card.appendChild(makeElement('div', 'card-flower', '✿'));
  card.appendChild(makeElement('p', '', entry.text ?? ''));
  card.appendChild(makeElement('span', 'card-spark', index % 2 === 0 ? '✧' : '✦'));
  return card;
}

function makeIntro(text) {
  return makeElement('p', 'section-intro', text);
}

function renderSchedule(data = {}) {
  const entries = Array.isArray(data.entries) ? data.entries : [];
  entries.forEach((entry, index) => content.appendChild(makeScheduleCard(entry || {}, index)));

  const panels = makeElement('div', 'bottom-panels');

  const notePanel = makeElement('section', 'note-panel');
  notePanel.appendChild(makeElement('h2', '', data.note?.title ?? 'Note'));
  notePanel.appendChild(makeElement('p', '', data.note?.text ?? ''));
  notePanel.appendChild(makeElement('div', 'tape'));

  const todoPanel = makeElement('section', 'todo-panel');
  todoPanel.appendChild(makeElement('h2', '', data.todo?.title ?? 'To do list'));
  (Array.isArray(data.todo?.items) ? data.todo.items : []).forEach(item => {
    const label = document.createElement('label');
    const checkbox = document.createElement('input');
    checkbox.type = 'checkbox';
    checkbox.checked = Boolean(item.checked);
    const span = makeElement('span', '', item.text ?? '');
    label.append(checkbox, span);
    todoPanel.appendChild(label);
  });

  panels.append(notePanel, todoPanel);
  content.appendChild(panels);
}

function renderCalendar(data = {}) {
  const year = Number(data.year) || new Date().getFullYear();
  const month = Math.min(12, Math.max(1, Number(data.month) || (new Date().getMonth() + 1)));
  const monthNames = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'
  ];
  const markedDates = new Set(
    (Array.isArray(data.markedDates) ? data.markedDates : [])
      .map(Number)
      .filter(day => Number.isInteger(day) && day >= 1 && day <= new Date(year, month, 0).getDate())
  );

  const page = makeElement('div', 'simple-page');
  page.appendChild(makeIntro(data.intro ?? 'a month full of little plans ♡'));

  const monthCard = makeElement('section', 'month-card');
  monthCard.appendChild(makeElement('h2', 'month-title', monthNames[month - 1]));

  const grid = makeElement('div', 'calendar-grid');
  ['S', 'M', 'T', 'W', 'T', 'F', 'S'].forEach(day => {
    grid.appendChild(makeElement('span', 'weekday', day));
  });

  const firstWeekday = new Date(year, month - 1, 1).getDay();
  const daysInMonth = new Date(year, month, 0).getDate();
  const totalCells = Math.ceil((firstWeekday + daysInMonth) / 7) * 7;

  for (let cell = 0; cell < totalCells; cell++) {
    const day = cell - firstWeekday + 1;
    if (day < 1 || day > daysInMonth) {
      grid.appendChild(makeElement('span', ''));
      continue;
    }
    const dateCell = makeElement('span', markedDates.has(day) ? 'marked' : '', day);
    grid.appendChild(dateCell);
  }

  monthCard.appendChild(grid);
  page.appendChild(monthCard);

  const upcoming = makeElement('section', 'memory-card');
  upcoming.appendChild(makeElement('h3', '', data.comingUpTitle ?? 'Coming up ✧'));
  const upcomingText = makeElement('p', '');
  (Array.isArray(data.comingUp) ? data.comingUp : []).forEach((item, index) => {
    if (index > 0) upcomingText.appendChild(document.createElement('br'));
    upcomingText.appendChild(document.createTextNode(
      `${item.date ?? ''}${item.date ? ' — ' : ''}${item.text ?? ''}`
    ));
  });
  upcoming.appendChild(upcomingText);
  page.appendChild(upcoming);

  content.appendChild(page);
}

function renderMemories(data = {}) {
  const page = makeElement('div', 'simple-page');
  page.appendChild(makeIntro(data.intro ?? 'little moments worth keeping ♡'));
  (Array.isArray(data.entries) ? data.entries : []).forEach(entry => {
    page.appendChild(makeMemoryCard(entry || {}));
  });
  content.appendChild(page);
}

function renderNotes(data = {}) {
  const page = makeElement('div', 'simple-page');
  page.appendChild(makeIntro(data.intro ?? "don't forget the small things ✧"));

  if (data.diary) {
    const diary = makeElement('section', 'lined-note');
    const paragraph = makeElement('p', '');
    paragraph.textContent = data.diary;
    diary.appendChild(paragraph);
    page.appendChild(diary);
  }

  (Array.isArray(data.entries) ? data.entries : []).forEach(entry => {
    page.appendChild(makeMemoryCard(entry || {}));
  });
  content.appendChild(page);
}

function renderPage(key) {
  const page = pages[key];
  if (!page) return;

  activeKey = key;
  document.querySelectorAll('.index-tab').forEach(tab => {
    const active = tab.dataset.page === key;
    tab.classList.toggle('active', active);
    tab.setAttribute('aria-selected', String(active));
  });

  title.textContent = page.title;
  subtitle.textContent = page.subtitle;
  pageNumber.textContent = page.number;
  content.replaceChildren();

  const data = tabData[key] || {};

  if (page.kind === 'schedule') renderSchedule(data);
  if (page.kind === 'calendar') renderCalendar(data);
  if (page.kind === 'memories') renderMemories(data);
  if (page.kind === 'notes') renderNotes(data);

  scrollArea.scrollTop = 0;
}

async function initPlanner() {
  try {
    if (!window.jsyaml) throw new Error('YAML parser did not load.');

    const response = await fetch('./data.yml', { cache: 'no-store' });
    if (!response.ok) throw new Error(`Could not load data.yml (${response.status}).`);

    const yamlText = await response.text();
    const parsed = window.jsyaml.load(yamlText) || {};
    tabData = parsed.tabs || {};
    renderPage(activeKey);
  } catch (error) {
    console.error('[My Journal]', error);
    content.textContent =
      'Could not load data.yml. Please check that the file is in the same folder as index.html.';
  }
}

document.querySelectorAll('.index-tab').forEach(tab => {
  tab.addEventListener('click', () => renderPage(tab.dataset.page));
});

initPlanner();

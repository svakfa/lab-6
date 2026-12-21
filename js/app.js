const tabs = document.querySelectorAll('.tabs button');
const labels = document.querySelectorAll('.fields span');
const places = document.querySelector('#places');
const country = document.querySelector('#country');
const saved = document.querySelector('#saved');
const empty = document.querySelector('#empty');
const fields = [
  ['Заезд', 'Выезд', 'Гости'],
  ['Туда', 'Обратно', 'Пассажиры'],
  ['Начало тура', 'Конец тура', 'Туристы'],
  ['Получение', 'Возврат', 'Водители']
];

function chooseTab(index) {
  tabs.forEach((tab, i) => tab.setAttribute('aria-pressed', index === i));
  labels.forEach((label, i) => label.textContent = fields[index][i]);
}
tabs.forEach((tab, index) => tab.addEventListener('click', () => chooseTab(index)));
document.querySelectorAll('[data-tab]').forEach(link => {
  link.addEventListener('click', () => chooseTab(Number(link.dataset.tab)));
});

const start = document.querySelector('#start');
const end = document.querySelector('#end');
start.addEventListener('change', () => end.min = start.value);

function filterPlaces(onlySaved = false) {
  const query = country.value.trim().toLowerCase();
  saved.setAttribute('aria-pressed', onlySaved);
  for (const card of places.querySelectorAll('.card')) {
    const name = card.querySelector('h3').textContent + ' ' + card.querySelector('p').textContent;
    card.hidden = onlySaved ? !card.querySelector('[aria-pressed="true"]') : !name.toLowerCase().includes(query);
  }
  empty.hidden = Boolean(places.querySelector('.card:not([hidden])'));
  empty.textContent = onlySaved ? 'В избранном пока нет направлений.' : 'Направление не найдено. Попробуйте другую страну или город.';
}
document.querySelector('#search').addEventListener('submit', event => {
  event.preventDefault();
  filterPlaces();
  places.scrollIntoView();
});
saved.addEventListener('click', () => {
  country.value = '';
  filterPlaces(saved.getAttribute('aria-pressed') !== 'true');
  places.scrollIntoView();
});
document.querySelector('#all').addEventListener('click', () => {
  country.value = '';
  filterPlaces();
});
document.querySelectorAll('.heart').forEach(button => {
  button.addEventListener('click', () => {
    const active = button.getAttribute('aria-pressed') !== 'true';
    button.setAttribute('aria-pressed', active);
    button.firstElementChild.className = active ? 'bi bi-heart-fill' : 'bi bi-heart';
    if (saved.getAttribute('aria-pressed') === 'true') filterPlaces(true);
  });
});

const dialog = document.querySelector('dialog');
document.querySelectorAll('.book').forEach(button => {
  button.addEventListener('click', () => {
    const card = button.closest('article');
    dialog.querySelector('h2').textContent = card.querySelector('h3').textContent;
    dialog.querySelector('p').textContent = card.querySelector('p').textContent + ', ' +
      card.querySelector('strong').textContent + ' за человека. Скидка включена в стоимость.';
    dialog.showModal();
  });
});
document.querySelector('#news form').addEventListener('submit', event => {
  event.preventDefault();
  document.querySelector('output').textContent = 'Учебная форма. Адрес проверен, данные не отправлены.';
});

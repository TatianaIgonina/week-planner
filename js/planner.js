// Планировщик недели: добавление, отметка и удаление задач

const DAYS = ['Понедельник', 'Вторник', 'Среда', 'Четверг', 'Пятница', 'Суббота', 'Воскресенье'];
const KEY = 'week-planner';

// Номер сегодняшнего дня: 0 – понедельник, 6 – воскресенье
// (getDay() считает неделю с воскресенья, поэтому сдвигаем)
const today = (new Date().getDay() + 6) % 7;

// Дата нужного дня текущей недели
function getDate(dayNumber) {
  const date = new Date();
  date.setDate(date.getDate() - today + dayNumber);
  return date;
}

// Задачи для первого открытия сайта
function exampleTasks() {
  return [
    { id: 1, text: 'Сдать отчёт по практике', day: 0, done: true },
    { id: 2, text: 'Записаться к врачу', day: 1, done: true },
    { id: 3, text: 'Подготовиться к зачёту по базам данных', day: 2, done: false },
    { id: 4, text: 'Купить подарок маме', day: 4, done: false },
    { id: 5, text: 'Оплатить интернет', day: 4, done: false },
    { id: 6, text: 'Уборка в квартире', day: 5, done: false },
    { id: 7, text: 'Составить план на следующую неделю', day: 6, done: false }
  ];
}

// Чтение задач из памяти браузера
function loadTasks() {
  const saved = localStorage.getItem(KEY);
  if (saved) {
    return JSON.parse(saved);
  }
  return exampleTasks();
}

// Запись задач в память браузера
function saveTasks() {
  localStorage.setItem(KEY, JSON.stringify(tasks));
}

let tasks = loadTasks();

const form = document.getElementById('addForm');
const textInput = document.getElementById('taskText');
const daySelect = document.getElementById('taskDay');
const error = document.getElementById('error');
const week = document.getElementById('week');
const clearButton = document.getElementById('clearDone');

// Диапазон дат недели под заголовком
const options = { day: 'numeric', month: 'long' };
document.getElementById('weekRange').textContent =
  'Неделя с ' + getDate(0).toLocaleDateString('ru-RU', options) +
  ' по ' + getDate(6).toLocaleDateString('ru-RU', options) + ' ' + getDate(6).getFullYear() + ' г.';

// В списке дней сразу выбран сегодняшний день
daySelect.value = today;

// Вывод недели на страницу
function showWeek() {
  week.innerHTML = '';

  for (let i = 0; i < 7; i++) {
    const card = document.createElement('section');
    card.className = 'day';
    if (i === today) {
      card.classList.add('today');
    }

    const title = document.createElement('h3');
    title.textContent = DAYS[i];
    const date = document.createElement('span');
    date.className = 'date';
    date.textContent = getDate(i).toLocaleDateString('ru-RU', options);
    title.append(date);
    card.append(title);

    const dayTasks = tasks.filter(task => task.day === i);

    if (dayTasks.length === 0) {
      const empty = document.createElement('p');
      empty.className = 'empty';
      empty.textContent = 'Свободный день';
      card.append(empty);
    } else {
      const list = document.createElement('ul');
      for (const task of dayTasks) {
        const item = document.createElement('li');
        item.dataset.id = task.id;
        if (task.done) {
          item.classList.add('done');
        }
        item.innerHTML =
          '<input type="checkbox"' + (task.done ? ' checked' : '') + '>' +
          '<span></span>' +
          '<button type="button" class="delete" title="Удалить">×</button>';
        item.querySelector('span').textContent = task.text;
        list.append(item);
      }
      card.append(list);
    }

    week.append(card);
  }

  // Сводка по задачам
  const doneCount = tasks.filter(task => task.done).length;
  const leftCount = tasks.length - doneCount;
  document.getElementById('statAll').textContent = tasks.length;
  document.getElementById('statDone').textContent = doneCount;
  document.getElementById('statLeft').textContent = leftCount;
  clearButton.disabled = doneCount === 0;
}

// Добавление новой задачи
form.addEventListener('submit', function (event) {
  event.preventDefault();
  const text = textInput.value.trim();

  if (text === '') {
    error.hidden = false;
    textInput.classList.add('wrong');
    return;
  }

  tasks.push({
    id: Date.now(),
    text: text,
    day: Number(daySelect.value),
    done: false
  });
  saveTasks();
  showWeek();
  textInput.value = '';
  textInput.focus();
});

// Ошибка исчезает, как только начали вводить текст
textInput.addEventListener('input', function () {
  error.hidden = true;
  textInput.classList.remove('wrong');
});

// Галочка «выполнено» и кнопка удаления
week.addEventListener('click', function (event) {
  const item = event.target.closest('li');
  if (!item) {
    return;
  }
  const id = Number(item.dataset.id);

  if (event.target.type === 'checkbox') {
    const task = tasks.find(task => task.id === id);
    task.done = event.target.checked;
  } else if (event.target.classList.contains('delete')) {
    tasks = tasks.filter(task => task.id !== id);
  } else {
    return;
  }
  saveTasks();
  showWeek();
});

// Удаление всех выполненных задач
clearButton.addEventListener('click', function () {
  tasks = tasks.filter(task => !task.done);
  saveTasks();
  showWeek();
});

showWeek();

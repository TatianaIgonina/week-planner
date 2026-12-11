// Страница советов: совет дня и сколько дней осталось до конца недели

const tips = [
  'Составляйте план на неделю в воскресенье вечером — так понедельник начнётся спокойно.',
  'Большую задачу разбейте на несколько маленьких шагов и распределите их по дням.',
  'Оставляйте в плане свободное время: что-нибудь обязательно пойдёт не так, как задумано.',
  'Записывайте задачу сразу, как только о ней вспомнили, — держать всё в голове тяжело.',
  'Похожие дела удобно делать подряд: например, все звонки в один день.',
  'Отмечайте выполненные задачи — видно, сколько уже сделано, и это придаёт сил.',
  'Если задача переносится уже третий раз, подумайте, нужна ли она вообще.',
  'В конце недели посмотрите, что не успели, и перенесите это в новый план.'
];

const tipText = document.getElementById('tipText');
const tipNum = document.getElementById('tipNum');
let current = -1;

// Показать случайный совет, не повторяя предыдущий
function showTip() {
  let number;
  do {
    number = Math.floor(Math.random() * tips.length);
  } while (number === current);

  current = number;
  tipText.textContent = tips[number];
  tipNum.textContent = 'Совет ' + (number + 1) + ' из ' + tips.length;
}

document.getElementById('nextTip').addEventListener('click', showTip);
showTip();

// Сколько дней осталось до конца недели
const dayNames = ['понедельник', 'вторник', 'среда', 'четверг', 'пятница', 'суббота', 'воскресенье'];
const today = (new Date().getDay() + 6) % 7;
const left = 6 - today;

// Слово «день» в нужной форме: 1 день, 2 дня, 5 дней
function daysWord(n) {
  if (n === 1) return 'день';
  if (n >= 2 && n <= 4) return 'дня';
  return 'дней';
}

const info = document.getElementById('weekInfo');
if (left === 0) {
  info.textContent = 'Сегодня воскресенье — самое время составить план на новую неделю.';
} else {
  info.textContent = 'Сегодня ' + dayNames[today] + ', до конца недели осталось ' + left + ' ' + daysWord(left) + '.';
}

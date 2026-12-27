// НАСТРОЙКИ САЙТА. Меняй только текст между кавычками, кавычки и запятые не удаляй.

const NASTROIKI = {

  // Фамилия, имя и отчество полностью. Появится внизу всех страниц и в документах.
  fio: "Макарова Ольга Андреевна",

  // Ссылки на оплату из Продамуса. Начинаются с https://
  ssylkaBazovyi: "",      // тариф "Базовый", 1 990 руб.
  ssylkaSProverkoi: "",   // тариф "С разбором", 2 990 руб.
  ssylkaDoplata: "",      // доплата за разбор, 1 000 руб.

  // Ссылка на Telegram-канал. Пока пусто, блок с каналом в статье скрыт.
  telegramKanal: "",

  // Ссылка на сообщество ВКонтакте, начинается с https://vk.ru/ . Пока пусто, в статье не показывается.
  vkSoobshestvo: "https://vk.ru/olgamakarovacoach",

  // Страница "Консультация": куда тебе пишут. Пустая строка = кнопки нет.
  telegramLichnyi: "olgamakarovacoach",    // твой личный ник без @, например olga_makarova
  maxSsylka: "",          // ссылка на твой профиль в MAX, начинается с https://max.ru/
  vkSsylka: "https://vk.me/olgamakarovacoach",           // ссылка вида https://vk.me/твой_ник
  cenaKonsultacii: "5 900 ₽",
  cenaPosleKonstruktora: "",  // цена консультации для тех, кто купил конструктор. Пусто = без скидки
  dlitelnost: "2 встречи по 45 минут"          // например "60 минут". Пока пусто, не показывается

};

// Показывает ник Telegram из настроек в подвале каждой страницы.
(function () {
  if (typeof document === 'undefined') return;
  const nick = String(NASTROIKI.telegramLichnyi || '').trim()
    .replace(/^https?:\/\/t\.me\//i, '')
    .replace(/^@/, '')
    .replace(/\/$/, '');
  if (!/^[A-Za-z0-9_]{4,}$/.test(nick)) return;

  document.querySelectorAll('footer').forEach(function (footer) {
    const line = document.createElement('span');
    line.className = 'footer-telegram';
    line.appendChild(document.createTextNode('Telegram: '));
    const link = document.createElement('a');
    link.href = 'https://t.me/' + nick;
    link.target = '_blank';
    link.rel = 'noopener';
    link.textContent = '@' + nick;
    line.appendChild(link);
    footer.appendChild(document.createElement('br'));
    footer.appendChild(line);
  });
})();

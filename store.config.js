/* ============================================================
   Настройки магазина. Для нового клиента меняется только этот файл
   (и фото в папке img/, если они не в таблице).
   ============================================================ */
window.STORE_CONFIG = {
  id: 'jakosh',                 // латиницей, без пробелов: ключ кэша в браузере
  name: 'Jakosh Collection',
  city: 'Актобе',
  country: 'Казахстан',
  currency: '₸',

  // --- данные ---
  // URL веб-приложения Apps Script (…/exec). Пусто — сайт покажет демо-каталог.
  sheetApiUrl: '',
  cacheMinutes: 5,                // сколько минут браузер помнит каталог (потом тихо обновит)
  timeoutSeconds: 20,
  demoCatalog: true,             // true — показывать демо, если таблица не подключена или недоступна
  saveOrdersToSheet: false,        // записывать заказы на лист «Заказы»
  photoBase: '',              // для фото, указанных просто именем файла: trench.jpg

  // --- каталог ---
  sizes: ['XS', 'S', 'M', 'L', 'XL'], // порядок кнопок размеров
  soldOut: 'end',                 // товары без остатка: 'end' — в конец, 'hide' — скрыть, 'show' — как есть
  lowStock: 2,                    // «Осталось 2 шт.» при остатке не больше этого числа
  newCollection: '',              // название новой коллекции; пусто — первая коллекция в таблице
  categoryOrder: ['Верхняя одежда', 'Пиджаки', 'Трикотаж', 'Водолазки и футболки', 'Блузки', 'Брюки и юбки'],

  // --- связь и заказ ---
  whatsapp: '',                 // номер менеджера только цифрами: 77011234567
  instagram: 'jakosh_collection',
  orderPrefix: 'JC',
  replyTime: 'в течение 15 минут в рабочее время',
  address: 'Актобе · точный адрес уточняется',
  hours: '',
  links: [
    { label: 'Instagram', text: '@jakosh_collection →', href: 'https://instagram.com/jakosh_collection' },
    { label: 'Direct', text: 'Написать в Direct →', href: 'https://ig.me/m/jakosh_collection' }
  ],
  delivery: [
    { id: 'pick', label: 'Самовывоз из бутика', note: 'Бутик Jakosh Collection в Актобе', price: 0 },
    { id: 'courier', label: 'Курьер по Актобе', note: 'Стоимость и сроки — пример для демо', price: 1500, address: true }
  ],

  // --- внешний вид ---
  colors: { ink: '#141210', muted: '#77706a', line: '#e6e1dc', sand: '#efe6dc', accent: '#4a3426', sale: '#9b2a1f' },
  fonts: { display: 'Prata', text: 'Inter Tight' },   // любые шрифты Google Fonts

  // --- тексты и блоки (пустой блок не показывается) ---
  hero: {
    images: ['jc13.jpg', 'jc01.jpg'],
    kicker: 'Jakosh Collection · Актобе',
    title: 'Новая зимняя\nпремиум-коллекция',
    cta: 'Смотреть коллекцию'
  },
  feature: {
    image: 'jc06.jpg', kicker: 'Образ недели', title: 'Бархат\nи вельвет',
    text: 'Бархатный пиджак и широкие вельветовые брюки — тёплый образ на зиму. Весь образ в наличии в бутике.',
    skus: ['JC-003', 'JC-016']
  },
  quote: {
    images: ['jc18.jpg', 'jc19.jpg'], kicker: 'Трикотаж',
    text: 'Яркие цвета — лучший способ добавить настроения в обычный день', link: 'Весь трикотаж', category: 'Трикотаж'
  },
  looks: {
    title: 'Готовые луки', subtitle: 'Нажмите на образ, чтобы выбрать размеры',
    items: [
      { title: 'Твид и чёрный', image: 'jc04.jpg', skus: ['JC-002', 'JC-015'] },
      { title: 'Бархат и деним', image: 'jc03.jpg', skus: ['JC-003', 'JC-014'] },
      { title: 'Лёгкий и тёплый', image: 'jc12.jpg', skus: ['JC-001'] },
      { title: 'Жёлтый и синий', image: 'jc11.jpg', skus: ['JC-005', 'JC-019'] },
      { title: 'Нарядный образ', image: 'jc08.jpg', skus: ['JC-013', 'JC-018'] },
      { title: 'Casual chic', image: 'jc09.jpg', skus: ['JC-012', 'JC-015'] },
      { title: 'Терракот', image: 'jc07.jpg', skus: ['JC-007', 'JC-017'] },
      { title: 'Красный акцент', image: 'jc19.jpg', skus: ['JC-006', 'JC-017'] }
    ]
  },
  sale: { kicker: 'Sale', text: 'В распродаже — вещи прошлых коллекций, количество ограничено.' }, // товар берётся сам: самая большая скидка
  reviews: null, // настоящие отзывы магазина — добавить после согласования
  visit: { image: 'jc15.jpg', kicker: 'Бутик в Актобе', title: 'Ждём вас\nна примерку' },
  footer: { note: 'Подробности и размеры — в Direct', copyright: '© 2026 Jakosh Collection · демо-версия сайта' },
  consent: 'Согласен(на) на обработку имени, телефона и адреса (если нужна доставка) для оформления заказа и связи со мной по нему.'
};

// Города и викторина для главной. Числа посчитаны по docs/data: главы, вопросы, факты, легенды, задания.
window.CITIES = [
 {
  "id": "gatchina",
  "name": "Гатчина",
  "ask": "Как подводная лодка плавала на педалях?",
  "alt": "Гатчинский дворец с высоты, вечерняя подсветка",
  "photo": ["Вадим Разумов (Usadboved)", "CC BY-SA 4.0", "https://commons.wikimedia.org/wiki/File:Vadimrazumov_copter_-_Gatchina_4.jpg"],
  "ch": 5,
  "q": 6,
  "v": 10,
  "l": 4,
  "f": 12
 },
 {
  "id": "vyborg",
  "name": "Выборг",
  "ask": "Как крепостная башня превратилась в ресторан?",
  "alt": "Выборгский замок",
  "ch": 5,
  "q": 12,
  "v": 11,
  "l": 4,
  "f": 14,
  "photo": [
   "A.Savin",
   "CC BY-SA 3.0",
   "https://commons.wikimedia.org/wiki/File:Vyborg_06-2012_Castle_01.jpg"
  ]
 },
 {
  "id": "pushkin",
  "name": "Пушкин",
  "ask": "Почему в Лицее боялись заговорить по-русски?",
  "alt": "Екатерининский дворец в Пушкине",
  "ch": 6,
  "q": 10,
  "v": 10,
  "l": 4,
  "f": 14,
  "photo": [
   "Florstein (WikiPhoto.Space)",
   "CC BY-SA 4.0",
   "https://commons.wikimedia.org/wiki/File:Catherine_Palace_in_Tsarskoe_Selo.jpg"
  ]
 },
 {
  "id": "peterhof",
  "name": "Петергоф",
  "ask": "Как накрыть стол, если он стоит этажом ниже?",
  "alt": "Большой каскад в Петергофе",
  "ch": 5,
  "q": 11,
  "v": 12,
  "l": 4,
  "f": 16,
  "photo": [
   "Florstein (WikiPhoto.Space)",
   "CC BY-SA 4.0",
   "https://commons.wikimedia.org/wiki/File:Grand_Cascade_of_Peterhof_01.jpg"
  ]
 },
 {
  "id": "kronstadt",
  "name": "Кронштадт",
  "ask": "Зачем корабельные повара сходили на берег, чтобы сварить обед?",
  "alt": "Морской Никольский собор в Кронштадте",
  "ch": 5,
  "q": 8,
  "v": 13,
  "l": 4,
  "f": 16,
  "photo": [
   "Florstein (WikiPhoto.Space)",
   "CC BY-SA 4.0",
   "https://commons.wikimedia.org/wiki/File:Naval_Cathedral_of_St_Nicholas_in_Kronstadt_01.jpg"
  ]
 },
 {
  "id": "lomonosov",
  "name": "Ломоносов",
  "ask": "Как кататься с горки посреди лета?",
  "alt": "Большой Меншиковский дворец в Ломоносове",
  "ch": 5,
  "q": 12,
  "v": 12,
  "l": 4,
  "f": 12,
  "photo": [
   "Chezenatiko",
   "CC BY-SA 3.0",
   "https://commons.wikimedia.org/wiki/File:Menshikov_palace_Oranienbaum.JPG"
  ]
 },
 {
  "id": "strelna",
  "name": "Стрельна",
  "ask": "Кто из хозяев Стрельны отказался стать императором?",
  "alt": "Константиновский дворец в Стрельне",
  "ch": 6,
  "q": 10,
  "v": 10,
  "l": 9,
  "f": 12,
  "photo": [
   "Alexander Nikiforov",
   "CC BY-SA 3.0",
   "https://commons.wikimedia.org/wiki/File:%D0%9A%D0%BE%D0%BD%D1%81%D1%82%D0%B0%D0%BD%D1%82%D0%B8%D0%BD%D0%BE%D0%B2%D1%81%D0%BA%D0%B8%D0%B9_%D0%B4%D0%B2%D0%BE%D1%80%D0%B5%D1%86.jpg"
  ]
 },
 {
  "id": "sestroretsk",
  "name": "Сестрорецк",
  "ask": "Почему рубль здесь весил почти килограмм?",
  "alt": "Берег Финского залива в Сестрорецке",
  "ch": 5,
  "q": 12,
  "v": 12,
  "l": 8,
  "f": 12,
  "photo": [
   "GAlexandrova",
   "CC BY-SA 4.0",
   "https://commons.wikimedia.org/wiki/File:6709.2._Sestroretsk._Dubky_Park.jpg"
  ]
 },
 {
  "id": "shlisselburg",
  "name": "Шлиссельбург",
  "ask": "Откуда у узников крепости десять тысяч книг?",
  "alt": "Крепость Орешек у Шлиссельбурга",
  "ch": 5,
  "q": 12,
  "v": 12,
  "l": 6,
  "f": 12,
  "photo": [
   "Veikia",
   "CC BY-SA 3.0",
   "https://commons.wikimedia.org/wiki/File:Fortress_Oreshek.jpg"
  ]
 },
 {
  "id": "priozersk",
  "name": "Приозерск",
  "ask": "Как в северный город попали Маугли и Багира?",
  "alt": "Крепость Корела в Приозерске",
  "ch": 5,
  "q": 10,
  "v": 12,
  "l": 7,
  "f": 12,
  "photo": [
   "Tommi Nummelin",
   "CC BY-SA 4.0",
   "https://commons.wikimedia.org/wiki/File:K%C3%A4kisalmi_Fortress.JPG"
  ]
 },
 {
  "id": "tikhvin",
  "name": "Тихвин",
  "ask": "Почему автор «Полёта шмеля» сначала стал моряком?",
  "alt": "Тихвинский Успенский монастырь",
  "ch": 5,
  "q": 10,
  "v": 12,
  "l": 7,
  "f": 12,
  "photo": [
   "Tsyganov Sergey",
   "CC BY-SA 4.0",
   "https://commons.wikimedia.org/wiki/File:%D0%A2%D0%B8%D1%85%D0%B2%D0%B8%D0%BD%D1%81%D0%BA%D0%B8%D0%B9_%D0%BC%D0%BE%D0%BD%D0%B0%D1%81%D1%82%D1%8B%D1%80%D1%8C_%D0%9F%D0%B0%D0%BD%D0%BE%D1%80%D0%B0%D0%BC%D0%B0_02.jpg"
  ]
 },
 {
  "id": "ivangorod",
  "name": "Ивангород",
  "ask": "Зачем крепость построили в 150 метрах от чужого замка?",
  "alt": "Ивангородская крепость",
  "ch": 5,
  "q": 8,
  "v": 8,
  "l": 6,
  "f": 8,
  "photo": [
   "KalervoK",
   "CC0 1.0",
   "https://commons.wikimedia.org/wiki/File:Ivangorod_fortress.jpg"
  ]
 }
];
// Викторина составлена по docs/data: pushkin, peterhof, strelna.
// Ответы взяты из глав и фактов: peterhof, gatchina, pushkin, ivangorod.
window.QUIZ = [
 {
  "q": "Сколько насосов поднимают воду в фонтан «Самсон» в Петергофе?",
  "options": [
   "Один, но огромный",
   "Больше двадцати",
   "Ни одного"
  ],
  "correct": 2,
  "explain": "Фонтаны Петергофа работают без насосов. Вода сама бежит к ним с Ропшинских высот, которые лежат выше парка."
 },
 {
  "q": "Как царская семья слушала столичную оперу, не выезжая из Гатчины?",
  "options": [
   "По телефону",
   "По радио",
   "С пластинок"
  ],
  "correct": 0,
  "explain": "Когда Гатчину соединили с Петербургом телефонной линией, музыку из столичных театров можно было слушать прямо во дворце."
 },
 {
  "q": "В Банном корпусе Петергофа есть нарядная люстра с виноградными гроздьями. Что это на самом деле?",
  "options": [
   "Тайник для драгоценностей",
   "Душ",
   "Музыкальный механизм"
  ],
  "correct": 1,
  "explain": "Под бронзово-стеклянную люстру замаскировали душ."
 },
 {
  "q": "В каком городе площадь у дворца осветили электричеством ещё в 1881 году?",
  "options": [
   "В Пушкине",
   "В Ломоносове",
   "В Гатчине"
  ],
  "correct": 2,
  "explain": "Вместо масляных фонарей у Гатчинского дворца зажглись электрические. В Царском Селе, нынешнем Пушкине, такие фонари появились на улицах в 1887 году."
 },
 {
  "q": "Что случилось в тот же год, когда построили Ивангородскую крепость?",
  "options": [
   "Колумб доплыл до Америки",
   "Пётр I основал Петербург",
   "Наполеон вошёл в Москву"
  ],
  "correct": 0,
  "explain": "Это был 1492 год. Колумб достиг островов Карибского моря, а на берегу Нарвы появилась крепость."
 }
];

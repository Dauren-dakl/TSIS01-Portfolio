
const keys='name skip education learning projects plans contact language intro view university faculty school city subjects campus money goal privacy portfolio sections budget'.split(' ');
const catalog={
ru:['Дәурен Шалдарбек','К содержимому','Образование','Учёба','Проекты','Профессиональные планы','Контакт','Язык','Учусь на третьем курсе КБТУ на специальности «Информационные системы».','Посмотреть проекты','Казахстанско-Британский технический университет','Школа информационных технологий и инженерии · Информационные системы · 3-й курс','Общеобразовательная школа №182','Алматы, Казахстан','Изучаю алгоритмы и структуры данных, веб-разработку и программную инженерию. В учебных проектах практикую проверку требований, тестирование и работу с данными.','Учебный сервис проверяет доступность аудитории. Сравнил реализацию на React и TypeScript с визуальным рабочим процессом в Node-RED.','Приложение для учёта семейных доходов и расходов. В нём можно просматривать отчёты, фильтровать операции и сравнивать расходы за разные месяцы.','После выпуска планирую работать в разработке ПО и углубить знания в проектировании баз данных и тестировании. В долгосрочной перспективе намерен основать IT-компанию и самому участвовать в разработке продуктов для малого бизнеса. Открытие автомойки и продажи на маркетплейсах помогли мне понять, какие задачи малого бизнеса можно упростить с помощью автоматизации.','Сайт хранит только выбранный язык в браузере.','Портфолио','Разделы','Семейный бюджет'],
kk:['Дәурен Шалдарбек','Мазмұнға өту','Білім','Оқу','Жобалар','Кәсіби жоспарлар','Байланыс','Тіл','ҚБТУ-да «Ақпараттық жүйелер» мамандығы бойынша үшінші курста оқимын.','Жобаларды көру','Қазақстан-Британ техникалық университеті','Ақпараттық технологиялар және инженерия мектебі · Ақпараттық жүйелер · 3-курс','№182 жалпы білім беретін мектеп','Алматы, Қазақстан','Алгоритмдер мен деректер құрылымдарын, веб-әзірлеуді және бағдарламалық инженерияны оқимын. Оқу жобаларында талаптарды тексеру, тестілеу және деректермен жұмыс істеу дағдыларын дамытамын.','Аудиторияның бос екенін тексеретін оқу жобасы. React пен TypeScript арқылы жасалған нұсқаны Node-RED визуалды жұмыс процесімен салыстырдым.','Отбасының кірісі мен шығысын есепке алуға арналған қосымша. Онда есептерді қарап, операцияларды сүзуге және әр айдағы шығындарды салыстыруға болады.','Оқуды аяқтаған соң бағдарламалық жасақтама әзірлеу саласында жұмыс істеп, дерекқорды жобалау және тестілеу бойынша білімімді тереңдетуді жоспарлап отырмын. Ұзақ мерзімді мақсатым — IT компания құрып, шағын бизнеске арналған өнімдерді әзірлеуге тікелей қатысу. Көлік жуу орнын ашу және маркетплейстерде тауар сату шағын бизнестегі қандай міндеттерді автоматтандыру арқылы жеңілдетуге болатынын түсінуге көмектесті.','Сайт браузерде тек таңдалған тілді сақтайды.','Портфолио','Бөлімдер','Отбасылық бюджет'],
en:['Dauren Shaldarbek','Skip to content','Education','Coursework','Projects','Career plans','Contact','Language','I am a third-year Information Systems student at KBTU.','View projects','Kazakh-British Technical University','School of Information Technology and Engineering · Information Systems · Year 3','General Education School No. 182','Almaty, Kazakhstan','I study algorithms and data structures, web development, and software engineering. My coursework gives me practice with requirements, testing, and data.','A coursework app for checking classroom availability. I compared a React and TypeScript implementation with a visual Node-RED workflow.','An app for tracking household income and expenses. It lets users view reports, filter transactions, and compare spending across months.','After graduation, I plan to work in software development and deepen my skills in database design and testing. My long-term goal is to start an IT company and take an active role in building software for small businesses. Starting a car wash and selling products on online marketplaces helped me identify small business tasks that automation can simplify.','This site stores only your language preference in your browser.','Portfolio','Sections','Family Budget']
};
const additions = {
  "ru": {
    "filmTitle": "Кино",
    "filmBody": "Люблю смотреть фильмы.",
    "musicTitle": "Музыка",
    "musicBody": "Люблю слушать музыку.",
    "mountainTitle": "Горы",
    "mountainBody": "Люблю бывать в горах и проводить время на природе.",
    "studyTitle": "Учёба",
    "studyBody": "В КБТУ изучаю информационные системы и применяю знания в учебных проектах.",
    "businessTitle": "Бизнес",
    "businessBody": "Интересуюсь предпринимательством и тем, как устроен малый бизнес.",
    "profile": "О себе",
    "profileUniversity": "Университет",
    "profileProgram": "Специальность",
    "profileDegree": "Информационные системы",
    "home": "Главная",
    "interests": "Интересы",
    "explore": "Разделы портфолио",
  },
  "kk": {
    "filmTitle": "Кино",
    "filmBody": "Фильм көргенді ұнатамын.",
    "musicTitle": "Музыка",
    "musicBody": "Музыка тыңдағанды ұнатамын.",
    "mountainTitle": "Таулар",
    "mountainBody": "Тауға барып, табиғат аясында уақыт өткізгенді ұнатамын.",
    "studyTitle": "Оқу",
    "studyBody": "ҚБТУ-да ақпараттық жүйелерді оқып, білімімді оқу жобаларында қолданамын.",
    "businessTitle": "Бизнес",
    "businessBody": "Кәсіпкерлікке және шағын бизнестің қалай жұмыс істейтініне қызығамын.",
    "profile": "Өзім туралы",
    "profileUniversity": "Университет",
    "profileProgram": "Мамандық",
    "profileDegree": "Ақпараттық жүйелер",
    "home": "Басты бет",
    "interests": "Қызығушылықтар",
    "explore": "Портфолио бөлімдері",
  },
  "en": {
    "filmTitle": "Film",
    "filmBody": "I enjoy watching films.",
    "musicTitle": "Music",
    "musicBody": "I enjoy listening to music.",
    "mountainTitle": "Mountains",
    "mountainBody": "I enjoy visiting the mountains and spending time outdoors.",
    "studyTitle": "Studies",
    "studyBody": "I study Information Systems at KBTU and apply what I learn in coursework projects.",
    "businessTitle": "Business",
    "businessBody": "I am interested in entrepreneurship and how small businesses operate.",
    "profile": "About me",
    "profileUniversity": "University",
    "profileProgram": "Program",
    "profileDegree": "Information Systems",
    "home": "Home",
    "interests": "Interests",
    "explore": "Explore the portfolio",
  }
};

const page = document.body.dataset.page;
const selector = document.querySelector('#language');
function setLanguage(locale) {
  const labels = Object.fromEntries(keys.map((key, i) => [key, catalog[locale][i]]));
  Object.assign(labels, additions[locale]);
  document.documentElement.lang = locale;
  document.title = labels[page] + ' · ' + labels.name;
  document.querySelector('nav').setAttribute('aria-label', labels.sections);
  for (const el of document.querySelectorAll('[data-t]')) el.textContent = labels[el.dataset.t];
  for (const link of document.querySelectorAll('a[data-page]')) {
    const destination = new URL(link.getAttribute('href'), location.href);
    destination.searchParams.set('lang', locale);
    link.href = destination.href;
  }
  const portrait = document.querySelector('img[data-portrait]');
  if (portrait) portrait.alt = labels.name;
  selector.value = locale;
}
function validLanguage(value) {
  return Object.prototype.hasOwnProperty.call(catalog, value);
}
const requested = new URLSearchParams(location.search).get('lang');
let saved;
try { saved = localStorage.getItem('tsis01-language'); } catch {}
setLanguage(validLanguage(requested) ? requested : validLanguage(saved) ? saved : 'ru');
selector.addEventListener('change', () => {
  setLanguage(selector.value);
  try { localStorage.setItem('tsis01-language', selector.value); } catch {}
  try {
    const url = new URL(location.href);
    url.searchParams.set('lang', selector.value);
    history.replaceState(null, '', url.href);
  } catch {}
});

// TSIS language buttons
{
  const controls = document.querySelector('.tsis-languages');
  const languageSelect = document.querySelector('#language');
  if (controls && languageSelect) {
    const buttons = controls.querySelectorAll('button[lang]');
    const updateButtons = () => {
      controls.setAttribute('aria-label', languageSelect.labels[0].textContent.trim());
      for (const button of buttons) {
        button.setAttribute('aria-pressed', String(button.lang === languageSelect.value));
      }
    };
    for (const button of buttons) {
      button.addEventListener('click', () => {
        languageSelect.value = button.lang;
        languageSelect.dispatchEvent(new Event('change', { bubbles: true }));
      });
    }
    languageSelect.addEventListener('change', updateButtons);
    updateButtons();
    languageSelect.labels[0].hidden = true;
    controls.hidden = false;
  }
}

// Arystan Motion портфолиосы: үш тіл (kk/ru/en), жұмыстар мен код жобаларының тізімі.
// Видеолар media/-да: motion/tools/site_media.sh (Freelance Ops репосында) жасайды.

const UI = {
  kk: {
    nav_works: "Жұмыстар", nav_prices: "Баға", nav_code: "Бот пен сайт", nav_contact: "Байланыс",
    hero_eyebrow: "Монтаж · анимация · моушн",
    hero_title: "Идеяңыз қозғалысқа келсін",
    hero_lead: "Reels пен эксперттік видео монтажы, логотип анимациясы, моушн видео. Бизнеске, блогерге, эксперттерге.",
    cta_wa: "WhatsApp-қа жазу", cta_tg: "Telegram-ға жазу", cta_channel: "Арна · @arystan_motion",
    hero_note: "Алдымен «төленбеген» деген жазуы бар нұсқаны көресіз, ұнаса төлейсіз, сосын таза файл.",
    works_title: "Жұмыстар", works_sub: "Видеоны басыңыз — дыбысымен ойнайды.",
    sec_reels: "Reels және тік видео", sec_logo: "Логотип анимациясы", sec_motion: "Моушн және түсіндірме видео", sec_design: "Дизайн", sec_film: "Деректі фильм және ұзын видео", open_live: "Тірі бетті ашу", open_case: "Кейсті ашу", watch_youtube: "YouTube-та көру", theme_light: "Жарық режим", theme_dark: "Қараңғы режим",
    prices_title: "Баға",
    p1_name: "Reels / эксперттік видео монтажы", p1_price: "3 000 ₸-ден",
    p1_text: "Instagram, TikTok, YouTube Shorts үшін: кесу, субтитр, музыка, эффект.",
    p2_name: "Reels пакеті, 10 ролик", p2_price: "25 000 ₸", p2_text: "Бір роликке 2 500 ₸ шығады, бөлек тапсырыстан арзан.",
    p3_name: "Логотип анимациясы", p3_price: "10 000 ₸-ден",
    p3_text: "6–7 секунд, дыбысымен. Reels, жарнама, видеоның басы мен соңы үшін.",
    p4_name: "Моушн видео, 1 минут", p4_price: "15 000 ₸-ден",
    p4_text: "Мәтін, сурет, логотип қозғалатын видео: жарнама, түсіндіру, презентация.",
    p5_name: "Telegram бот, сайт", p5_price: "тапсырмаға қарай",
    p5_text: "Не керек екенін жазыңыз — мерзімі мен бағасын нақты айтамын.",
    step1: "Не керек екенін жазасыз, материал жібересіз",
    step2: "Баға мен мерзімді келісеміз",
    step3: "«Төленбеген» деген жазуы бар нұсқаны көресіз, түзету айтасыз",
    step4: "Ұнаса төлейсіз, сосын таза файл",
    code_title: "Бот пен сайт",
    code_sub: "Қайталанатын жұмысты бағдарламаға беремін. Әр жүйе автотестпен және нақты өлшеммен тапсырылады.",
    contact_title: "Жазыңыз", contact_sub: "Қазақша, орысша, ағылшынша. Жауап беру уақыты: 09:00–22:00.",
    copyright: "© Arystan Motion. Автордың жазбаша келісімінсіз видеоларды көшіруге және пайдалануға болмайды.",
    stack: "Технологиялар",
    page_title: "Arystan Motion — монтаж және анимация",
  },
  ru: {
    nav_works: "Работы", nav_prices: "Цены", nav_code: "Боты и сайты", nav_contact: "Контакты",
    hero_eyebrow: "Монтаж · анимация · моушн",
    hero_title: "Ваша идея — в движении",
    hero_lead: "Монтаж reels и экспертных видео, анимация логотипа, моушн-видео. Для бизнеса, блогеров и экспертов.",
    cta_wa: "Написать в WhatsApp", cta_tg: "Написать в Telegram", cta_channel: "Канал · @arystan_motion",
    hero_note: "Сначала вы видите версию с надписью «не оплачено», если нравится — оплачиваете и получаете чистый файл.",
    works_title: "Работы", works_sub: "Нажмите на видео — оно включится со звуком.",
    sec_reels: "Reels и вертикальные видео", sec_logo: "Анимация логотипа", sec_motion: "Моушн и объясняющие видео", sec_design: "Дизайн", sec_film: "Документальное кино и длинные видео", open_live: "Открыть страницу", open_case: "Открыть кейс", watch_youtube: "Смотреть на YouTube", theme_light: "Светлая тема", theme_dark: "Тёмная тема",
    prices_title: "Цены",
    p1_name: "Монтаж reels / экспертных видео", p1_price: "от 3 000 ₸",
    p1_text: "Для Instagram, TikTok, YouTube Shorts: нарезка, субтитры, музыка, эффекты.",
    p2_name: "Пакет reels, 10 роликов", p2_price: "25 000 ₸", p2_text: "Выходит 2 500 ₸ за ролик — дешевле, чем по одному.",
    p3_name: "Анимация логотипа", p3_price: "от 10 000 ₸",
    p3_text: "6–7 секунд, со звуком. Для reels, рекламы, начала и конца видео.",
    p4_name: "Моушн-видео, 1 минута", p4_price: "от 15 000 ₸",
    p4_text: "Анимированные текст, графика, логотип: реклама, объяснение, презентация.",
    p5_name: "Telegram-бот, сайт", p5_price: "по задаче",
    p5_text: "Напишите, что нужно, — назову точные сроки и цену.",
    step1: "Пишете, что нужно, присылаете материалы",
    step2: "Согласуем цену и срок",
    step3: "Смотрите версию с надписью «не оплачено», говорите правки",
    step4: "Если нравится — оплачиваете и получаете чистый файл",
    code_title: "Боты и сайты",
    code_sub: "Передаю повторяющуюся работу программе. Каждая система сдаётся с автотестами и измеренным результатом.",
    contact_title: "Напишите", contact_sub: "На казахском, русском, английском. Отвечаю с 09:00 до 22:00.",
    copyright: "© Arystan Motion. Копирование и использование видео без письменного согласия автора запрещено.",
    stack: "Технологии",
    page_title: "Arystan Motion — монтаж и анимация",
  },
  en: {
    nav_works: "Work", nav_prices: "Prices", nav_code: "Bots & sites", nav_contact: "Contact",
    hero_eyebrow: "Editing · animation · motion",
    hero_title: "Put your idea in motion",
    hero_lead: "Reels and talking-head video editing, logo animation, motion videos. For businesses, creators and experts.",
    cta_wa: "Message on WhatsApp", cta_tg: "Message on Telegram", cta_channel: "Channel · @arystan_motion",
    hero_note: "You first see a version marked “unpaid”; if you like it, you pay and get the clean file.",
    works_title: "Work", works_sub: "Tap a video to play it with sound.",
    sec_reels: "Reels and vertical video", sec_logo: "Logo animation", sec_motion: "Motion and explainer videos", sec_design: "Design", sec_film: "Documentaries and long-form video", open_live: "Open the live page", open_case: "Open the case", watch_youtube: "Watch on YouTube", theme_light: "Light mode", theme_dark: "Dark mode",
    prices_title: "Prices",
    p1_name: "Reels / talking-head video editing", p1_price: "from 3,000 ₸",
    p1_text: "For Instagram, TikTok, YouTube Shorts: cuts, subtitles, music, effects.",
    p2_name: "Reels pack, 10 videos", p2_price: "25,000 ₸", p2_text: "2,500 ₸ per video — cheaper than ordering one by one.",
    p3_name: "Logo animation", p3_price: "from 10,000 ₸",
    p3_text: "6–7 seconds with sound. For reels, ads, video intros and outros.",
    p4_name: "Motion video, 1 minute", p4_price: "from 15,000 ₸",
    p4_text: "Animated text, graphics and logo: ads, explainers, presentations.",
    p5_name: "Telegram bot, website", p5_price: "per task",
    p5_text: "Tell me what you need — I’ll give an exact deadline and price.",
    step1: "You tell me what you need and send the materials",
    step2: "We agree on price and deadline",
    step3: "You review a version marked “unpaid” and request changes",
    step4: "If you like it, you pay and get the clean file",
    code_title: "Bots & sites",
    code_sub: "I hand repetitive work over to software. Every system ships with automated tests and measured results.",
    contact_title: "Get in touch", contact_sub: "Kazakh, Russian or English. I reply 09:00–22:00 (Astana time).",
    copyright: "© Arystan Motion. Copying or using the videos without the author’s written consent is prohibited.",
    stack: "Stack",
    page_title: "Arystan Motion — video editing & animation",
  },
};

// Жұмыстар: id → media/<id>.mp4 және .jpg. Реті — бөлім ішіндегі көрсету реті.
const WORKS = [
  { id: "reels_promo", group: "reels",
    kk: ["Reels промо", "15 секундтық тік промо, әуені осы роликке жасалған."],
    ru: ["Промо reels", "Вертикальное промо на 15 секунд, музыка сделана под этот ролик."],
    en: ["Reels promo", "A 15-second vertical promo with music made for this video."] },
  { id: "roadmap_summit", group: "reels",
    kk: ["Roadmap Summit", "Нақты жобаның жол картасы шыңға көтерілетін белестер болып ашылады."],
    ru: ["Roadmap Summit", "Дорожная карта реального проекта раскрывается как подъём к вершине."],
    en: ["Roadmap Summit", "A real project’s roadmap unfolds as a climb to the summit."] },
  { id: "tenge_pay", group: "logo",
    kk: ["Tenge Pay", "Галактикадай айналған бөлшектер ₸ эмблемасына жиналады."],
    ru: ["Tenge Pay", "Частицы кружатся галактикой и собираются в эмблему ₸."],
    en: ["Tenge Pay", "Particles swirl like a galaxy and form the ₸ emblem."] },
  { id: "astana_residence", group: "logo",
    kk: ["Astana Residence", "Есіл сызығынан алтын мұнаралар көтеріліп, арка сызылады."],
    ru: ["Astana Residence", "Из линии Есиля поднимаются золотые башни, прорисовывается арка."],
    en: ["Astana Residence", "Golden towers rise from the river line and an arch is drawn."] },
  { id: "code_dala", group: "logo",
    kk: ["Code Dala", "Терминал командасы пикселдерге шашылып, IT мектебінің эмблемасына жиналады."],
    ru: ["Code Dala", "Команда терминала рассыпается на пиксели и собирается в эмблему IT-школы."],
    en: ["Code Dala", "A terminal command glitches into pixels and becomes an IT school emblem."] },
  { id: "ornek", group: "logo",
    kk: ["Өрнек", "Қошқар мүйіз өрнегі сызылып, кесте таспасына айналады."],
    ru: ["Өрнек", "Орнамент «қошқар мүйіз» прорисовывается и превращается в ленту вышивки."],
    en: ["Ornek", "A Kazakh ram-horn ornament is drawn and turns into an embroidery ribbon."] },
  { id: "orderscout_logo", group: "logo",
    kk: ["OrderScout", "Радар чаттарды шолып, тапсырыс хабарын табады да, лупаға айналады."],
    ru: ["OrderScout", "Радар сканирует чаты, находит заказ и превращается в лупу."],
    en: ["OrderScout", "A radar sweeps chats, finds an order and turns into a magnifier."] },
  { id: "kinetic_type", group: "motion",
    kk: ["Мәтін анимациясы", "Әріптер жиналып, сөздер әуен ырғағымен шығады."],
    ru: ["Анимация текста", "Буквы собираются, слова появляются в ритм музыки."],
    en: ["Kinetic typography", "Letters assemble and words land on the beat."] },
  { id: "p2p_trader", group: "motion",
    kk: ["P2P Trader", "Нарық → сигнал → ордер: төрт биржаның ағыны сүзгіден өтіп, ең тиімдісі Telegram хабарына айналады. Сандар ойдан құрастырылған."],
    ru: ["P2P Trader", "Рынок → сигнал → ордер: потоки четырёх бирж проходят фильтр, лучшее предложение становится сообщением в Telegram. Цифры условные."],
    en: ["P2P Trader", "Market → signal → order: four exchange feeds are filtered and the best offer becomes a Telegram message. Numbers are illustrative."] },
  { id: "pcg_intro", group: "motion",
    kk: ["Personal Cognitive Graph — интро", "Питч презентациясының интросы: мыңдаған хабар бір графқа жиналады."],
    ru: ["Personal Cognitive Graph — интро", "Интро для питч-презентации: тысячи сообщений собираются в один граф."],
    en: ["Personal Cognitive Graph — intro", "A pitch deck intro: thousands of messages come together in one graph."] },
  { id: "important_links", group: "motion",
    kk: ["Important links", "Telegram-нан Google Sheets-ке: сілтеме жібересің — өзі жіктеледі."],
    ru: ["Important links", "Из Telegram в Google Sheets: отправляешь ссылку — она сама раскладывается по категориям."],
    en: ["Important links", "From Telegram to Google Sheets: send a link and it sorts itself."] },
  { id: "roadmap_flow", group: "motion",
    kk: ["Roadmap Flow", "Жол картасы үш нақты жобада: камера скриншоттар арасында жүріп, тапсырмалар қабат-қабат шығады."],
    ru: ["Roadmap Flow", "Дорожная карта на трёх реальных проектах: камера движется между скриншотами, задачи появляются слоями."],
    en: ["Roadmap Flow", "A roadmap template across three real projects: the camera glides between screens as tasks stack up."] },
  { id: "windows_cleanup", group: "motion",
    kk: ["The 2.5 MB problem", "Windows тазалау жобасының видеосы. Бірде-бір сан ойдан алынбаған."],
    ru: ["The 2.5 MB problem", "Видео о проекте очистки Windows. Ни одной выдуманной цифры."],
    en: ["The 2.5 MB problem", "A video about a Windows cleanup case. Every number is real."] },
  // Фильм сайтқа сыймайды (14 мин): мұқабасы — Clients/Studio/Thumbnail.jpg, басқанда YouTube ойнатқышы ашылады.
  { id: "kokzhailau_film", group: "film", youtube: "BH8OyvxYnd8", link: "https://youtu.be/BH8OyvxYnd8", cta: "watch_youtube",
    kk: ["Көкжайлау — Алматының жаңа тынысы", "Іле Алатауындағы Көкжайлау мен Almaty Superski жобасы туралы 14 минуттық деректі фильм: ғалымдар, сарапшылар мен қоғам қайраткерлерінің сұхбаты, диктор мәтіні, ағылшынша субтитр. Түсірілімі, монтажы және ғарыштан басталатын интросы — өзімдікі."],
    ru: ["Кокжайлау — новое дыхание Алматы", "Документальный фильм на 14 минут о Кокжайлау и проекте Almaty Superski в Заилийском Алатау: интервью учёных, экспертов и общественных деятелей, дикторский текст, английские субтитры. Съёмка, монтаж и интро из космоса — мои."],
    en: ["Kokzhailau — Almaty’s new breath", "A 14-minute documentary about Kokzhailau and the Almaty Superski project in the Trans-Ili Alatau: interviews with scientists, experts and public figures, voice-over and English subtitles. Filming, editing and the intro from space are mine."] },
  { id: "kokzhailau_intro", group: "film",
    kk: ["Ғарыштан Көкжайлауға — интро", "Деректі фильмнің интросы: камера ғарыштан Қазақстанға, одан Іле Алатауына үзіліссіз түседі, жазулар жердегі өз орнына бекітілген. Google Earth Studio мен Python."],
    ru: ["Из космоса на Кокжайлау — интро", "Интро документального фильма: камера без склеек опускается из космоса к Казахстану и Заилийскому Алатау, подписи привязаны к местам на земле. Google Earth Studio и Python."],
    en: ["From space to Kokzhailau — intro", "A documentary intro: one continuous camera move from space down to Kazakhstan and the Trans-Ili Alatau, with labels pinned to the ground. Google Earth Studio and Python."] },
  { id: "taplink_ny", group: "design", link: "taplink/",
    kk: ["Жаңа жылдық Taplink", "Дайын Taplink бетін жаңа жылға безендіру: құрылымы мен функциясы өзгермейді, стилі мен декоры жаңа. Бренд ойдан шығарылған."],
    ru: ["Новогодний Taplink", "Новогоднее оформление готового Taplink: структура и функции те же, меняются стиль и декор. Бренд придуман для примера."],
    en: ["New Year Taplink", "A ready Taplink page dressed for the New Year: same structure and functions, new style and decor. The brand is made up."] },
  { id: "kebeje_logo", group: "design", link: "kebeje/", cta: "open_case",
    kk: ["Kebeje логотипі", "Логотип дизайны идеядан дайын файлға дейін: үш эскиз, кіші өлшем сынағы, түс, жазу, SVG мен PNG. Бренд ойдан шығарылған."],
    ru: ["Логотип Kebeje", "Дизайн логотипа от идеи до готового файла: три эскиза, проверка в малом размере, цвет, надпись, SVG и PNG. Бренд придуман для примера."],
    en: ["Kebeje logo", "Logo design from the idea to the final file: three sketches, a small-size test, colour, lettering, SVG and PNG. The brand is made up."] },
];

// Код жобалары: бұрынғы Telegraph портфолиосының 14 жобасы. Сандарын Freelance Ops репосындағы
// tools/portfolio_facts.py жобалардың өзінен қайта санап тексереді (P2P сандары әдейі қатырылған).
const PROJECTS = [
  { stack: "Python, Telethon, SQLite",
    kk: ["Telegram чаттарынан тапсырыс табатын көмекші", "Топтағы жаңа хабарды сүзіп, тапсырыс болса иесіне батырмалы хабар жібереді; растаған соң клиентке жеке хат кетеді.", "489 автотест"],
    ru: ["Помощник для поиска заказов в Telegram-чатах", "Фильтрует новые сообщения в группе и, если это заказ, присылает владельцу сообщение с кнопками; после подтверждения клиенту уходит личное сообщение.", "489 автотестов"],
    en: ["Order finder for Telegram chats", "Filters new group messages and, when it is an order, sends the owner a message with buttons; after confirmation a private message goes to the client.", "489 automated tests"] },
  { stack: "Python, Playwright, Bybit/Binance API, Telegram Bot API, SQLite",
    kk: ["P2P автосауда жүйесі", "Bybit, Binance, Telegram Wallet және CryptoBot P2P нарықтарын бір жерде бақылап, тиімді ұсынысқа ордерді автоматты ашатын жүйе.", "1 792 автотест · 264 commit"],
    ru: ["Система автоторговли на P2P", "Отслеживает P2P-рынки Bybit, Binance, Telegram Wallet и CryptoBot в одном месте и автоматически открывает ордер на выгодное предложение.", "1 792 автотеста · 264 коммита"],
    en: ["P2P auto-trading system", "Monitors the P2P markets of Bybit, Binance, Telegram Wallet and CryptoBot in one place and automatically opens an order on a profitable offer.", "1,792 automated tests · 264 commits"] },
  { stack: "Python, Binance WebSocket/REST API, Telegram Bot API, Excel",
    kk: ["Binance нарық сигналдары", "Binance Spot USDT жұптарын нақты уақытта бақылап, серпін белгілерін Telegram-ға жібереді және әр сигналдың 4 сағаттық, 1 күндік нәтижесін комиссиямен бірге өлшейді. Сауда бұйрығын бермейді.", "95 автотест · 42 commit"],
    ru: ["Сигналы рынка Binance", "Следит за парами USDT на Binance Spot в реальном времени, отправляет сигналы импульса в Telegram и измеряет результат каждого сигнала за 4 часа и 1 день с учётом комиссии. Ордера не выставляет.", "95 автотестов · 42 коммита"],
    en: ["Binance market signals", "Watches Binance Spot USDT pairs in real time, sends momentum signals to Telegram and measures each signal’s 4-hour and 1-day outcome, fees included. Places no orders.", "95 automated tests · 42 commits"] },
  { stack: "Python, Telegram Bot API, Linux systemd", link: "https://t.me/AstanaTomorrow",
    kk: ["Astana Tomorrow — ертеңгі іс-шаралар арнасы", "Астанада ертең болатын пайдалы іс-шараларды 45 дереккөзден жинап, автоматты тексеріп, Telegram арнаға күн сайын жариялайды.", "131 автотест"],
    ru: ["Astana Tomorrow — канал событий на завтра", "Каждый день собирает полезные события Астаны на завтра из 45 источников, автоматически проверяет их и публикует в Telegram-канал.", "131 автотест"],
    en: ["Astana Tomorrow — tomorrow’s events channel", "Every day collects useful events happening in Astana tomorrow from 45 sources, checks them automatically and publishes them to a Telegram channel.", "131 automated tests"] },
  { stack: "Python (standard library only), Telegram Bot API",
    kk: ["ProjectAlertHub — жобалардың ортақ ескерту боты", "Бірнеше жобадағы ақауды бір Telegram ботқа жинайды: warning, error, critical деңгейлері, бірдей ескерту қайталанбайды. VPS-те systemd қызметі ретінде жүреді.", "39 автотест"],
    ru: ["ProjectAlertHub — общий бот оповещений", "Собирает сбои нескольких проектов в один Telegram-бот: уровни warning, error, critical, одинаковые оповещения не повторяются. Работает на VPS как systemd-сервис.", "39 автотестов"],
    en: ["ProjectAlertHub — shared alert bot", "Collects failures from several projects into one Telegram bot: warning, error and critical levels, identical alerts are not repeated. Runs on a VPS as a systemd service.", "39 automated tests"] },
  { stack: "Bash, systemd, mtg v2.2.8, UFW",
    kk: ["Telegram MTProto proxy — бір скриптпен орнату", "Жеке Ubuntu серверіне Telegram proxy-ды бір командамен орнатады: құпия кілт, systemd қызметі, UFW ережесі — бәрі автоматты, соңында қосылу сілтемесі шығады.", "1 команда · орнату алдында 6 тексеру · SHA-256 бақылауы"],
    ru: ["Telegram MTProto proxy — установка одним скриптом", "Устанавливает proxy для Telegram на личный сервер Ubuntu одной командой: секретный ключ, systemd-сервис, правило UFW — всё автоматически, в конце выдаётся ссылка для подключения.", "1 команда · 6 проверок до установки · контроль SHA-256"],
    en: ["Telegram MTProto proxy — one-script install", "Installs a Telegram proxy on a personal Ubuntu server with one command: secret key, systemd service and UFW rule are set up automatically, and it prints the connection link at the end.", "1 command · 6 pre-install checks · SHA-256 verification"] },
  { stack: "Google Apps Script, Telegram Bot API, Google Sheets",
    kk: ["Important links — Telegram сілтеме жинағыш", "Telegram-ға сілтеме жібересің — бот кестеге жаңа жол қосады: бет тақырыбын өзі тартып алады, күн-уақытын қояды, #hashtag-ты санатқа айналдырады.", "0 сервер · 0 ай сайынғы төлем"],
    ru: ["Important links — сборщик ссылок из Telegram", "Отправляешь ссылку в Telegram — бот добавляет строку в таблицу: сам подтягивает заголовок страницы, ставит дату и время, превращает #hashtag в категорию.", "0 серверов · 0 ежемесячной платы"],
    en: ["Important links — Telegram link collector", "Send a link to Telegram and the bot adds a row to a sheet: fetches the page title, stamps the date and turns a #hashtag into a category.", "0 servers · 0 monthly fees"] },
  { stack: "Python, Binance API, Google Apps Script, Google Sheets",
    kk: ["Крипто-аккаунт қозғалысының автоматты есебі", "Spot сауда, депозит/шығару және баланс қозғалысын Google Sheets кестесіне күн сайын өздігінен түсіреді. Күй файлы бүлінсе, соңғы жарамды көшірмеден қалпына келеді.", "48 автотест"],
    ru: ["Автоучёт движения средств крипто-аккаунта", "Ежедневно сам выгружает Spot-сделки, пополнения/выводы и движение баланса в Google Sheets. При повреждении файл состояния восстанавливается из последней рабочей копии.", "48 автотестов"],
    en: ["Automated crypto account bookkeeping", "Exports spot trades, deposits/withdrawals and balance movements to Google Sheets every day. A corrupted state file is restored from the last valid copy.", "48 automated tests"] },
  { stack: "TypeScript, React + Vite, Node.js (Fastify), PostgreSQL",
    kk: ["Life Calendar — апталық жоспарлау веб-қосымшасы", "Өмірді апталармен көрсететін күнтізбе және жоспарлаушы: аяқталмаған тапсырма келесі аптаға өзі көшеді.", "146 автотест · 97 commit"],
    ru: ["Life Calendar — веб-приложение для планирования", "Календарь жизни по неделям и планировщик: незавершённые задачи сами переходят на следующую неделю.", "146 автотестов · 97 коммитов"],
    en: ["Life Calendar — weekly planning web app", "A life calendar in weeks and a task planner: unfinished tasks move to the next week automatically.", "146 automated tests · 97 commits"] },
  { stack: "Python, React + TypeScript, Graphology, Web Worker",
    kk: ["Personal Cognitive Graph — жеке білім графы", "ChatGPT чат мұрағатын тақырыптар мен байланыстардан тұратын интерактивті графқа айналдырады. Дерек компьютерден шықпайды.", "443 автотест"],
    ru: ["Personal Cognitive Graph — личный граф знаний", "Превращает архив чатов ChatGPT в интерактивный граф тем и связей. Данные не покидают компьютер.", "443 автотеста"],
    en: ["Personal Cognitive Graph", "Turns a ChatGPT chat archive into an interactive graph of topics and connections. Data never leaves the computer.", "443 automated tests"] },
  { stack: "HTML, CSS, JavaScript, JSON, Node.js",
    kk: ["Roadmap Flow — жоспарлау үлгісі", "Кезеңдер, тапсырмалар, мерзімдер және орындалу барысы бір экранда. Клиент өз жоспарын өзі жүргізе алады.", "3 нақты жоба · 5 сүзгі"],
    ru: ["Roadmap Flow — шаблон планирования", "Этапы, задачи, сроки и прогресс на одном экране. Клиент может сам вести свой план.", "3 реальных проекта · 5 фильтров"],
    en: ["Roadmap Flow — planning template", "Stages, tasks, deadlines and progress on one screen. Clients can run their own plan.", "3 real projects · 5 filters"] },
  { stack: "Python, PyMuPDF",
    kk: ["Кредит ковенанттарын автоматты тексеру (Halyk Bank челленджі)", "Ретсіз қаржы құжаттарын оқып, корпоративтік кредиттердің ковенанттары бұзылғанын анықтайды. Ашық датасетте балл 0.9722.", "264 детерминді тест"],
    ru: ["Автопроверка кредитных ковенантов (челлендж Halyk Bank)", "Читает «грязные» финансовые документы и определяет, нарушены ли ковенанты по корпоративным кредитам. Балл 0.9722 на открытом датасете.", "264 детерминированных теста"],
    en: ["Automated loan covenant checks (Halyk Bank challenge)", "Reads messy financial documents and determines whether corporate loan covenants were breached. Score 0.9722 on the open dataset.", "264 deterministic tests"] },
  { stack: "Python, PyMuPDF",
    kk: ["PDF Deck Relocalizer — презентацияны макетін бұзбай аудару", "Тек PDF-і бар презентацияның мәтінін басқа тілге ауыстырады: дизайн 1:1 сақталады, фон қалпына келеді, орнына нағыз вектор мәтін жазылады — ақ жамау емес.", "8 беттік дек, макет 1:1 · 3,4 MB"],
    ru: ["PDF Deck Relocalizer — перевод презентации без поломки макета", "Переводит презентацию, у которой есть только PDF: дизайн сохраняется 1:1, фон восстанавливается, на место букв ставится настоящий вектор-текст — не белая заплатка.", "дек 8 страниц, макет 1:1 · 3,4 MB"],
    en: ["PDF Deck Relocalizer — translating a deck without breaking the layout", "Translates a deck that exists only as a PDF: the design stays 1:1, the background is restored and real vector text replaces the letters — not a white patch.", "8-page deck, 1:1 layout · 3.4 MB"] },
  { stack: "Windows 11, PowerShell, registry/service/task diagnostics",
    kk: ["Windows диагностикасы мен тазалау — «2,5 МБ мәселесі»", "Диск толу мәселесін «не орын алды» емес, «не істеп тұр» деп шешу: іздеуге жарнама енгізген 2,5 МБ adware, екі қауіпті ядро драйвері және ноутбуктің үнемі ысуының себебі табылды.", "C: 20 → 55 ГБ · сервис 18 → 9 · adware 2 → 0"],
    ru: ["Диагностика и очистка Windows — «проблема 2,5 МБ»", "Проблема заполненного диска решена не как «что занимает место», а как «что работает»: найдены adware на 2,5 МБ, внедрявший рекламу в поиск, два опасных драйвера ядра и причина постоянного гула вентилятора.", "C: 20 → 55 ГБ · сервисы 18 → 9 · adware 2 → 0"],
    en: ["Windows diagnostics and cleanup — the “2.5 MB problem”", "A full disk solved not as “what takes up space” but as “what is running”: found a 2.5 MB adware injecting ads into search, two dangerous kernel drivers and the cause of the constant fan noise.", "C: 20 → 55 GB · services 18 → 9 · adware 2 → 0"] },
];

const LANGS = ["kk", "ru", "en"];
let lang = "kk";

function pickLang() {
  // Клиентке жіберілген сілтемедегі тіл (?lang=ru) бәрінен басым.
  const asked = new URLSearchParams(location.search).get("lang");
  if (LANGS.includes(asked)) return asked;
  try {
    // Тек адам өзі батырмамен таңдаған тіл. Бұрынғы "lang" кілтін бет өзі жазатын
    // (браузер тілі орысша болса — ru), сондықтан ол оқылмайды.
    const saved = localStorage.getItem("lang_choice");
    if (LANGS.includes(saved)) return saved;
  } catch (e) { /* жеке терезеде localStorage болмауы мүмкін */ }
  // Әдепкі — қазақша, браузер тілі қаралмайды (пайдаланушы, 2026-12-03).
  return "kk";
}

function el(tag, cls, text) {
  const e = document.createElement(tag);
  if (cls) e.className = cls;
  if (text != null) e.textContent = text;
  return e;
}

function play(frame, id, youtube) {
  if (frame.querySelector("video, iframe")) return;
  if (youtube) {
    const f = document.createElement("iframe");
    f.src = `https://www.youtube-nocookie.com/embed/${youtube}?autoplay=1&rel=0`;
    f.allow = "autoplay; encrypted-media; picture-in-picture; fullscreen";
    f.allowFullscreen = true;
    f.title = frame.getAttribute("aria-label");
    document.querySelectorAll(".work video").forEach((o) => o.pause());
    frame.replaceChildren(f);
    frame.style.cursor = "default";
    return;
  }
  const v = document.createElement("video");
  v.src = `media/${id}.mp4`;
  v.poster = `media/${id}.jpg`;
  v.controls = true;
  v.playsInline = true;
  v.autoplay = true;
  frame.replaceChildren(v);
  frame.style.cursor = "default";
  // Бір уақытта бір видео дыбыспен ойнасын.
  v.addEventListener("play", () => {
    document.querySelectorAll(".work video").forEach((o) => { if (o !== v) o.pause(); });
  });
}

function renderWorks() {
  document.querySelectorAll("[data-group]").forEach((g) => g.replaceChildren());
  for (const w of WORKS) {
    const [title, text] = w[lang];
    const fig = el("figure", "work");
    const frame = el("div", "frame");
    frame.tabIndex = 0;
    frame.setAttribute("role", "button");
    frame.setAttribute("aria-label", title);
    const img = el("img");
    img.src = `media/${w.id}.jpg`;
    img.alt = title;
    img.loading = "lazy";
    frame.append(img, el("span", "play"));
    frame.addEventListener("click", () => play(frame, w.id, w.youtube));
    frame.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); play(frame, w.id, w.youtube); } });
    const cap = el("figcaption");
    cap.append(el("b", null, title), el("span", null, text));
    // a design work has a live page next to its video; a film links out to YouTube
    if (w.link) {
      const a = el("a", null, UI[lang][w.cta || "open_live"]);
      a.href = w.link.startsWith("http") ? w.link : `${w.link}?lang=${lang}`; a.target = "_blank"; a.rel = "noopener";
      cap.append(a);
    }
    fig.append(frame, cap);
    document.querySelector(`[data-group="${w.group}"]`).append(fig);
  }
}

function renderProjects() {
  const box = document.getElementById("projects");
  box.replaceChildren();
  for (const p of PROJECTS) {
    const [name, summary, facts] = p[lang];
    const card = el("article", "project");
    card.append(el("h3", null, name), el("p", null, summary));
    if (p.link) {
      const a = el("a", null, p.link.replace("https://", ""));
      a.href = p.link; a.target = "_blank"; a.rel = "noopener";
      const line = el("p"); line.append(a); card.append(line);
    }
    card.append(el("p", "facts", facts), el("p", "stack", `${UI[lang].stack}: ${p.stack}`));
    box.append(card);
  }
}

function setLang(l, chosen = false) {
  lang = l;
  document.documentElement.lang = l;
  document.title = UI[l].page_title;
  document.querySelectorAll("[data-i18n]").forEach((n) => {
    const t = UI[l][n.dataset.i18n];
    if (t != null) n.textContent = t;
  });
  document.querySelectorAll("[data-lang]").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.lang === l)));
  if (chosen) try { localStorage.setItem("lang_choice", l); } catch (e) { /* елемейміз */ }
  showTheme();
  renderWorks();
  renderProjects();
}

// Тема: бастапқысын <head>-тегі скрипт қояды; батырма ауыстырады және таңдауды есте сақтайды.
const themeButton = document.querySelector("[data-theme-toggle]");
function showTheme() {
  const light = document.documentElement.dataset.theme === "light";
  document.querySelector('meta[name="theme-color"]')?.setAttribute("content", light ? "#f5f6f2" : "#0b0d0c");
  if (themeButton) themeButton.setAttribute("aria-label", UI[lang][light ? "theme_dark" : "theme_light"]);
}
themeButton?.addEventListener("click", () => {
  const next = document.documentElement.dataset.theme === "light" ? "dark" : "light";
  document.documentElement.dataset.theme = next;
  try { localStorage.setItem("theme_choice", next); } catch (e) { /* елемейміз */ }
  showTheme();
});

document.querySelectorAll("[data-lang]").forEach((b) => b.addEventListener("click", () => setLang(b.dataset.lang, true)));
setLang(pickLang());

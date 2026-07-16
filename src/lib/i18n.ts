export type Locale = "ru" | "uz" | "en";

export const LOCALES: Locale[] = ["ru", "uz", "en"];

export const LOCALE_NAMES: Record<Locale, string> = {
  ru: "Русский",
  uz: "Oʻzbekcha",
  en: "English",
};

export type Dictionary = {
  nav: { about: string; experience: string; stack: string; projects: string; contact: string };
  hero: {
    eyebrow: string;
    headline: string;
    body: string;
    ctaProjects: string;
    ctaTelegram: string;
    ctaGithub: string;
  };
  plate: { name: string; location: string; status: string };
  about: {
    eyebrow: string;
    heading: string;
    intro: string;
    points: { title: string; desc: string }[];
  };
  experience: {
    eyebrow: string;
    heading: string;
    items: { period: string; title: string; desc: string }[];
  };
  skills: {
    eyebrow: string;
    groups: { role: string; items: string[] }[];
  };
  projects: {
    eyebrow: string;
    liveLabel: string;
    featured: {
      title: string;
      description: string;
      tags: string[];
      href: string;
      linkLabel: string;
    }[];
    repoHeading: string;
    repoLink: string;
    repos: { name: string; desc: string }[];
  };
  contact: {
    status: string;
    heading: string;
    body: string;
    telegram: string;
    github: string;
  };
  footer: string;
  chooserPrompt: string;
};

const SKILL_GROUPS_BASE = [
  { role: "Frontend", items: ["HTML", "CSS", "JavaScript", "React", "TypeScript / TSX", "JSX", "Tailwind CSS"] },
  { role: "Backend", items: ["Node.js", "SQL", "Python"] },
  { role: "Mobile", items: ["Android Studio"] },
];

const REPOS_BASE = ["TG_BOT", "Pandik", "Savdo", "Blink", "Topex-Globol", "1pro / 2pro / 3PRO"];

export const dictionaries: Record<Locale, Dictionary> = {
  ru: {
    nav: { about: "Обо мне", experience: "Опыт", stack: "Стек", projects: "Проекты", contact: "Контакты" },
    hero: {
      eyebrow: "FULL-STACK ИНЖЕНЕР — ТАШКЕНТ, УЗБЕКИСТАН",
      headline: "Строю интерфейсы, бэкенды и ботов, которые доходят до продакшена.",
      body: "Делаю сайты, веб-приложения и Telegram-ботов — от вёрстки до бэкенда на Node.js и Python. Один проект уже в проде и в индексе Google, ещё 10+ репозиториев и ботов — на GitHub.",
      ctaProjects: "Смотреть проекты",
      ctaTelegram: "Telegram",
      ctaGithub: "GitHub",
    },
    plate: { name: "Дониёр — инженер", location: "Ташкент, Узбекистан", status: "Открыт для работы" },
    about: {
      eyebrow: "Почему я",
      heading: "Почему стоит взять меня в команду",
      intro: "Не просто пишу код — довожу задачи до результата и не жду, что кто-то будет расписывать каждый шаг. Ищу команду, где можно взять на себя ответственность за фичу или продукт целиком — от идеи до релиза в проде.",
      points: [
        {
          title: "Самостоятельность",
          desc: "Беру задачу и довожу её от идеи до релиза сам — не нужно объяснять каждый шаг.",
        },
        {
          title: "Довожу до продакшена",
          desc: "TOPEX Texnikumi и MAFTRAVEL — не пет-проекты для резюме, а живые сайты в проде и в индексе Google.",
        },
        {
          title: "Широкий стек",
          desc: "Фронтенд, бэкенд, Telegram-боты — закрываю задачу целиком, без передачи другому специалисту.",
        },
        {
          title: "Учусь на практике",
          desc: "С 2023 года — фриланс и собственные проекты, каждый новый инструмент осваиваю через реальную задачу, а не курс.",
        },
        {
          title: "Современный стек",
          desc: "Работаю на актуальных версиях: Next.js, React, TypeScript, Tailwind — не держусь за устаревшие подходы.",
        },
        {
          title: "Мультиязычность",
          desc: "Этот сайт сам сделан на трёх языках (ru/uz/en) — умею собирать продукт для разных рынков и аудиторий.",
        },
      ],
    },
    experience: {
      eyebrow: "Опыт",
      heading: "Путь с 2023 года",
      items: [
        {
          period: "2023",
          title: "Старт",
          desc: "Самостоятельно изучил веб-разработку: HTML, CSS, JavaScript → React и TypeScript. Первые учебные и pet-проекты.",
        },
        {
          period: "2023–2024",
          title: "Первые фриланс-проекты",
          desc: "Перешёл от учебных задач к реальным заказам. TOPEX Texnikumi — сайт технического колледжа — вышел в прод и попал в индекс Google.",
        },
        {
          period: "2024–2025",
          title: "Расширение стека",
          desc: "Backend на Node.js, Python и SQL, Telegram-боты, интеграции с AI. MAFTRAVEL — сервис планирования путешествий на Next.js, задеплоен на Vercel.",
        },
        {
          period: "Сейчас",
          title: "В поиске команды",
          desc: "10+ репозиториев на GitHub, несколько проектов в проде. Ищу постоянную работу или долгосрочные проекты.",
        },
      ],
    },
    skills: {
      eyebrow: "Стек",
      groups: SKILL_GROUPS_BASE,
    },
    projects: {
      eyebrow: "Проекты",
      liveLabel: "В проде",
      featured: [
        {
          title: "TOPEX Texnikumi",
          description:
            "Сайт технического колледжа в Ташкенте: направления обучения, поступление и жизнь техникума. Проиндексирован в Google.",
          tags: ["React", "JavaScript", "CSS"],
          href: "https://topextexnikum.uz/",
          linkLabel: "topextexnikum.uz",
        },
        {
          title: "MAFTRAVEL",
          description:
            "AI Trip Studio — сервис планирования путешествий: подбор авиабилетов и туров с помощью ИИ. Задеплоен на Vercel.",
          tags: ["Next.js", "React", "Vercel"],
          href: "https://400-mu.vercel.app/login",
          linkLabel: "400-mu.vercel.app",
        },
      ],
      repoHeading: "Ещё 10+ репозиториев",
      repoLink: "github.com/Donik-ux",
      repos: [
        { name: REPOS_BASE[0], desc: "Telegram-бот на Python" },
        { name: REPOS_BASE[1], desc: "Python-проект / бот" },
        { name: REPOS_BASE[2], desc: "Приложение на TypeScript" },
        { name: REPOS_BASE[3], desc: "Веб-проект на React" },
        { name: REPOS_BASE[4], desc: "Вариант сайта техникума" },
        { name: REPOS_BASE[5], desc: "Учебные HTML/CSS/JS проекты" },
      ],
    },
    contact: {
      status: "Открыт для работы",
      heading: "Давай работать вместе",
      body: "Открыт для проектов и предложений — пишите в Telegram, там отвечаю быстрее всего.",
      telegram: "@noo_neeme1",
      github: "Donik-ux",
    },
    footer: "Дониёр — Next.js · Tailwind CSS",
    chooserPrompt: "Выберите язык / Tilni tanlang / Choose language",
  },
  uz: {
    nav: { about: "Men haqimda", experience: "Tajriba", stack: "Stek", projects: "Loyihalar", contact: "Aloqa" },
    hero: {
      eyebrow: "FULL-STACK MUHANDIS — TOSHKENT, OʻZBEKISTON",
      headline: "Productiongacha yetadigan interfeys, backend va botlar quraman.",
      body: "Saytlar, veb-ilovalar va Telegram-botlar yarataman — HTML/CSS dan Node.js va Python backendigacha. Bitta loyiha allaqachon productionda va Google indeksida, yana 10+ repozitoriy va botlar — GitHub'da.",
      ctaProjects: "Loyihalarni ko'rish",
      ctaTelegram: "Telegram",
      ctaGithub: "GitHub",
    },
    plate: { name: "Doniyor — muhandis", location: "Toshkent, Oʻzbekiston", status: "Ishga ochiq" },
    about: {
      eyebrow: "Nega men",
      heading: "Nega meni jamoaga olish kerak",
      intro: "Shunchaki kod yozmayman — vazifani natijaga yetkazaman va har bir qadamni tushuntirib berishni kutmayman. Jamoa qidiryapman, u yerda funksiya yoki mahsulot uchun to'liq javobgarlikni o'z zimmamga olishim mumkin — g'oyadan productiondagi relizgacha.",
      points: [
        {
          title: "Mustaqillik",
          desc: "Vazifani g'oyadan relizgacha o'zim olib boraman — har bir qadamni tushuntirib berish shart emas.",
        },
        {
          title: "Productiongacha yetkazaman",
          desc: "TOPEX Texnikumi va MAFTRAVEL — rezyume uchun pet-loyiha emas, balki productionda ishlayotgan va Google indeksidagi saytlar.",
        },
        {
          title: "Keng stek",
          desc: "Frontend, backend, Telegram-botlar — vazifani to'liq yopaman, boshqa mutaxassisga topshirmasdan.",
        },
        {
          title: "Amaliyot orqali o'rganaman",
          desc: "2023 yildan beri — frilans va o'z loyihalarim, har bir yangi vositani kurs orqali emas, real vazifa orqali o'zlashtiraman.",
        },
        {
          title: "Zamonaviy stek",
          desc: "Eng so'nggi versiyalar bilan ishlayman: Next.js, React, TypeScript, Tailwind — eskirgan yondashuvlarga yopishib qolmayman.",
        },
        {
          title: "Ko'p tillilik",
          desc: "Ushbu saytning o'zi uch tilda (ru/uz/en) qilingan — turli bozor va auditoriyalar uchun mahsulot yig'a olaman.",
        },
      ],
    },
    experience: {
      eyebrow: "Tajriba",
      heading: "2023 yildan buyon yo'l",
      items: [
        {
          period: "2023",
          title: "Boshlanish",
          desc: "HTML, CSS, JavaScript'dan React va TypeScript'gacha mustaqil o'rgandim. Birinchi o'quv va pet-loyihalar.",
        },
        {
          period: "2023–2024",
          title: "Birinchi frilans loyihalar",
          desc: "O'quv vazifalaridan real buyurtmalarga o'tdim. TOPEX Texnikumi — texnikum sayti — productionga chiqdi va Google indeksiga tushdi.",
        },
        {
          period: "2024–2025",
          title: "Stekni kengaytirish",
          desc: "Node.js, Python va SQL'da backend, Telegram-botlar, AI integratsiyalari. MAFTRAVEL — Next.js'da qurilgan sayohat rejalashtirish xizmati, Vercel'da joylashtirilgan.",
        },
        {
          period: "Hozir",
          title: "Jamoa qidiryapman",
          desc: "GitHub'da 10+ repozitoriy, bir nechta loyiha productionda. Doimiy ish yoki uzoq muddatli loyihalar qidiryapman.",
        },
      ],
    },
    skills: {
      eyebrow: "Stek",
      groups: SKILL_GROUPS_BASE,
    },
    projects: {
      eyebrow: "Loyihalar",
      liveLabel: "Faol",
      featured: [
        {
          title: "TOPEX Texnikumi",
          description:
            "Toshkentdagi texnikum sayti: ta'lim yo'nalishlari, qabul jarayoni va texnikum hayoti. Google indeksida.",
          tags: ["React", "JavaScript", "CSS"],
          href: "https://topextexnikum.uz/",
          linkLabel: "topextexnikum.uz",
        },
        {
          title: "MAFTRAVEL",
          description:
            "AI Trip Studio — sayohatlarni AI yordamida rejalashtirish xizmati: chipta va turlarni tanlash. Vercel'da joylashtirilgan.",
          tags: ["Next.js", "React", "Vercel"],
          href: "https://400-mu.vercel.app/login",
          linkLabel: "400-mu.vercel.app",
        },
      ],
      repoHeading: "Yana 10+ repozitoriy",
      repoLink: "github.com/Donik-ux",
      repos: [
        { name: REPOS_BASE[0], desc: "Python'da Telegram-bot" },
        { name: REPOS_BASE[1], desc: "Python loyihasi / bot" },
        { name: REPOS_BASE[2], desc: "TypeScript'da ilova" },
        { name: REPOS_BASE[3], desc: "React'da veb-loyiha" },
        { name: REPOS_BASE[4], desc: "Texnikum saytining varianti" },
        { name: REPOS_BASE[5], desc: "O'quv HTML/CSS/JS loyihalari" },
      ],
    },
    contact: {
      status: "Ishga ochiq",
      heading: "Keling, birga ishlaylik",
      body: "Loyihalar va takliflar uchun ochiqman — eng tez Telegram orqali javob beraman.",
      telegram: "@noo_neeme1",
      github: "Donik-ux",
    },
    footer: "Doniyor — Next.js · Tailwind CSS",
    chooserPrompt: "Выберите язык / Tilni tanlang / Choose language",
  },
  en: {
    nav: { about: "About", experience: "Experience", stack: "Stack", projects: "Projects", contact: "Contact" },
    hero: {
      eyebrow: "FULL-STACK ENGINEER — TASHKENT, UZBEKISTAN",
      headline: "I build interfaces, backends and bots that make it to production.",
      body: "I build websites, web apps and Telegram bots — from markup to backends in Node.js and Python. One project is already live and indexed on Google, with 10+ more repos and bots on GitHub.",
      ctaProjects: "View projects",
      ctaTelegram: "Telegram",
      ctaGithub: "GitHub",
    },
    plate: { name: "Doniyor — engineer", location: "Tashkent, Uzbekistan", status: "Open to work" },
    about: {
      eyebrow: "Why me",
      heading: "Why I'm worth adding to your team",
      intro: "I don't just write code — I take tasks to completion and don't need every step spelled out for me. Looking for a team where I can own a feature or product end-to-end — from idea to a production release.",
      points: [
        {
          title: "Self-reliant",
          desc: "I take a task from idea to release on my own — no need to walk me through every step.",
        },
        {
          title: "I ship to production",
          desc: "TOPEX Texnikumi and MAFTRAVEL aren't resume filler — they're live sites in production and indexed on Google.",
        },
        {
          title: "Broad stack",
          desc: "Frontend, backend, Telegram bots — I can close out a task end-to-end without handing it off.",
        },
        {
          title: "I learn by doing",
          desc: "Freelance and personal projects since 2023 — every new tool I've picked up by shipping something real, not a course.",
        },
        {
          title: "Modern stack",
          desc: "I work with current versions — Next.js, React, TypeScript, Tailwind — not stuck on outdated approaches.",
        },
        {
          title: "Multilingual",
          desc: "This site itself is built in three languages (ru/uz/en) — I can put together a product for different markets and audiences.",
        },
      ],
    },
    experience: {
      eyebrow: "Experience",
      heading: "The road since 2023",
      items: [
        {
          period: "2023",
          title: "Getting started",
          desc: "Taught myself web development: HTML, CSS, JavaScript → React and TypeScript. First practice and pet projects.",
        },
        {
          period: "2023–2024",
          title: "First freelance work",
          desc: "Moved from practice projects to real client work. TOPEX Texnikumi — a technical college website — shipped to production and got indexed on Google.",
        },
        {
          period: "2024–2025",
          title: "Growing the stack",
          desc: "Backend work in Node.js, Python and SQL, Telegram bots, AI integrations. MAFTRAVEL — an AI trip-planning service built with Next.js, deployed on Vercel.",
        },
        {
          period: "Now",
          title: "Looking for a team",
          desc: "10+ repos on GitHub, several projects live in production. Looking for full-time work or long-term projects.",
        },
      ],
    },
    skills: {
      eyebrow: "Stack",
      groups: SKILL_GROUPS_BASE,
    },
    projects: {
      eyebrow: "Projects",
      liveLabel: "Live",
      featured: [
        {
          title: "TOPEX Texnikumi",
          description:
            "Website for a technical college in Tashkent: study tracks, admissions and campus life. Indexed on Google.",
          tags: ["React", "JavaScript", "CSS"],
          href: "https://topextexnikum.uz/",
          linkLabel: "topextexnikum.uz",
        },
        {
          title: "MAFTRAVEL",
          description:
            "AI Trip Studio — a travel planning service: AI-assisted flight and tour selection. Deployed on Vercel.",
          tags: ["Next.js", "React", "Vercel"],
          href: "https://400-mu.vercel.app/login",
          linkLabel: "400-mu.vercel.app",
        },
      ],
      repoHeading: "10+ more repositories",
      repoLink: "github.com/Donik-ux",
      repos: [
        { name: REPOS_BASE[0], desc: "Telegram bot in Python" },
        { name: REPOS_BASE[1], desc: "Python project / bot" },
        { name: REPOS_BASE[2], desc: "TypeScript application" },
        { name: REPOS_BASE[3], desc: "React web project" },
        { name: REPOS_BASE[4], desc: "Alternate version of the college site" },
        { name: REPOS_BASE[5], desc: "HTML/CSS/JS practice projects" },
      ],
    },
    contact: {
      status: "Open to work",
      heading: "Let's work together",
      body: "Open for projects and proposals — message me on Telegram, I respond fastest there.",
      telegram: "@noo_neeme1",
      github: "Donik-ux",
    },
    footer: "Doniyor — Next.js · Tailwind CSS",
    chooserPrompt: "Выберите язык / Tilni tanlang / Choose language",
  },
};

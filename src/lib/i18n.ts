export type Locale = "ru" | "uz" | "en";

export const LOCALES: Locale[] = ["ru", "uz", "en"];

export const LOCALE_NAMES: Record<Locale, string> = {
  ru: "Русский",
  uz: "Oʻzbekcha",
  en: "English",
};

export type Dictionary = {
  nav: { stack: string; projects: string; contact: string };
  hero: {
    eyebrow: string;
    headline: string;
    body: string;
    ctaProjects: string;
    ctaTelegram: string;
    ctaGithub: string;
  };
  plate: { name: string; location: string; status: string };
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
    nav: { stack: "Стек", projects: "Проекты", contact: "Контакты" },
    hero: {
      eyebrow: "FULL-STACK ИНЖЕНЕР — ТАШКЕНТ, УЗБЕКИСТАН",
      headline: "Строю интерфейсы, бэкенды и ботов, которые доходят до продакшена.",
      body: "Делаю сайты, веб-приложения и Telegram-ботов — от вёрстки до бэкенда на Node.js и Python. Один проект уже в проде и в индексе Google, ещё 10+ репозиториев и ботов — на GitHub.",
      ctaProjects: "Смотреть проекты",
      ctaTelegram: "Telegram",
      ctaGithub: "GitHub",
    },
    plate: { name: "Дониёр — инженер", location: "Ташкент, Узбекистан", status: "Открыт для работы" },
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
    nav: { stack: "Stek", projects: "Loyihalar", contact: "Aloqa" },
    hero: {
      eyebrow: "FULL-STACK MUHANDIS — TOSHKENT, OʻZBEKISTON",
      headline: "Productiongacha yetadigan interfeys, backend va botlar quraman.",
      body: "Saytlar, veb-ilovalar va Telegram-botlar yarataman — HTML/CSS dan Node.js va Python backendigacha. Bitta loyiha allaqachon productionda va Google indeksida, yana 10+ repozitoriy va botlar — GitHub'da.",
      ctaProjects: "Loyihalarni ko'rish",
      ctaTelegram: "Telegram",
      ctaGithub: "GitHub",
    },
    plate: { name: "Doniyor — muhandis", location: "Toshkent, Oʻzbekiston", status: "Ishga ochiq" },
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
    nav: { stack: "Stack", projects: "Projects", contact: "Contact" },
    hero: {
      eyebrow: "FULL-STACK ENGINEER — TASHKENT, UZBEKISTAN",
      headline: "I build interfaces, backends and bots that make it to production.",
      body: "I build websites, web apps and Telegram bots — from markup to backends in Node.js and Python. One project is already live and indexed on Google, with 10+ more repos and bots on GitHub.",
      ctaProjects: "View projects",
      ctaTelegram: "Telegram",
      ctaGithub: "GitHub",
    },
    plate: { name: "Doniyor — engineer", location: "Tashkent, Uzbekistan", status: "Open to work" },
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

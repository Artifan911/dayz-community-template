import { Config } from './src/lib/config.types';

export const config: Config = {
  runtime: 'nodejs',
  themeColor: "#5789f6",
  logoURL: "/images/logo.png",
  site: {
    url: "https://www.frontline.example/",
    title: "FrontLine Community",
    twitter: {
      site: "@site",
      creator: "@creator",
      card: "summary_large_image",
      images: [
        {
          url: "/images/marketing/banner.png",
          alt: "Маркетинговый баннер FrontLine Community",
        },
      ],
    },
  },
  pages: {
    home: {
      title: "Главная | FrontLine Community",
      description: "Добро пожаловать в сообщество FrontLine! Мы — сообщество DayZ, которое стремится обеспечить лучший игровой опыт для наших игроков. Присоединяйтесь к нам сегодня!",
      sections: {
        network: {
          title: "Серверная сеть",
          description: "Наши серверы DayZ размещены в Европе и обслуживаются нашей командой разработчиков и системных администраторов.",
        },
        about: {
          title: "О нас",
          description: "Мы — сообщество игроков DayZ, которым нравится игра и опыт, который она даёт. Мы стремимся создать безопасную и приятную среду для всех игроков.",
          rows: {
            1: {
              title: "События",
              description: "Мы регулярно проводим события и соревнования для наших игроков. Это отличный способ познакомиться с новыми людьми и весело провести время в игре.",
              image: {
                url: "/images/about/events.jpg",
                alt: "Изображение событий",
              },
            },
            2: {
              title: "Сообщество",
              description: "Мы верим, что сильное сообщество — залог успешного сервера. Мы усердно работаем над созданием позитивного и инклюзивного сообщества для всех игроков.",
              image: {
                url: "/images/about/community.jpg",
                alt: "Изображение сообщества",
              },
            },
            3: {
              title: "Разработка",
              description: "Наша команда разработчиков постоянно улучшает сервер и добавляет новые функции. Мы приветствуем обратную связь и предложения от игроков.",
              image: {
                url: "/images/about/development.png",
                alt: "Изображение разработки",
              },
            },
          },
        },
        leaderboard: {
          title: "Таблица лидеров",
          description: "Посмотрите лучших игроков на наших серверах и сравните свои результаты. Сможете ли вы подняться на вершину таблицы лидеров?",
        },
        contact: {
          title: "Связаться с нами",
          description: "Если у вас есть вопросы или предложения, пожалуйста, свяжитесь с нами через следующие каналы.",
          links: {
            'Discord': "https://discord.gg/frontline",
            'Эл. почта': "mailto:info@frontline.example",
          },
        },
      },
    },
  },
  hero: {
    title: "Мы слушаем, мы учимся, мы делаем.",
    description: "Наше сообщество DayZ строится на принципах прозрачности, честности и доверия. Мы стремимся обеспечить лучший опыт для наших игроков. Независимо от того, вы опытный ветеран или новый игрок — у нас найдётся место для вас.",
    background: {
      color: 'rgb(51 65 85)',
      image: {
        url: "/images/hero.jpg",
        alt: "Главное изображение",
      },
    },
    cta: {
      label: "Присоединяйтесь сегодня!",
      href: "https://discord.gg/frontline",
    },
  },
  servers: [
    {
      name: 'FrontLine Livonia #1',
      ipv4: '193.25.252.92',
      gamePort: 2302,
      steamQueryPort: 27016,
      cftoolsApiId: '7732f152-3b6b-4da5-9356-b43ebfef2012',
    },
    {
      name: 'FrontLine Livonia #2',
      ipv4: '193.25.252.24',
      gamePort: 2302,
      steamQueryPort: 27016,
      cftoolsApiId: '40dfcdf1-2e38-4a86-8b36-f02e4c868bf5',
    },
    {
      name: 'FrontLine Livonia #3',
      ipv4: '193.25.252.24',
      gamePort: 2402,
      steamQueryPort: 27017,
      cftoolsApiId: '16c3c8d1-9e15-4729-a541-8a578288e43d',
    },
  ],
  cftools: {
    leaderboard: {
      enabled: true,
      defaultSortValue: 'kills',
      allowedSortValues: ['kills', 'deaths', 'kdratio', 'longest_kill', 'longest_shot', 'playtime', 'suicides'],
      blacklistedCFToolsIds: [],
      showAmount: 100,
    },
  },
  footer: {
    trademarkNotice: "Логотип DayZ является зарегистрированным товарным знаком Bohemia Interactive a.s. FrontLine не связан с Bohemia Interactive a.s. или DayZ. Все остальные товарные знаки являются собственностью их respective владельцев.",
    brandingName: "FrontLine Community",
    brandingURL: '/',
    initialCopyrightYear: 2021,
    copyrightBrandName: "FrontLine",
    copyrightBrandUrl: '/',
    links: [
      {
        url: '#',
        label: 'О нас',
      },
      {
        url: '#',
        label: 'Команда',
      },
      {
        url: '#',
        label: 'Кампании',
      },
      {
        url: '#',
        label: 'Блог',
      },
      {
        url: '#',
        label: 'Партнёрская программа',
      },
      {
        url: '#',
        label: 'FAQ',
      },
      {
        url: '#',
        label: 'Контакты',
      },
    ],
  },
};import { Config } from './src/lib/config.types';

export const config: Config = {
  runtime: 'nodejs',
  themeColor: "#5789f6",
  logoURL: "/images/logo.png",
  site: {
    url: "https://www.frontline.example/",
    title: "FrontLine Community",
    twitter: {
      site: "@site",
      creator: "@creator",
      card: "summary_large_image",
      images: [
        {
          url: "/images/marketing/banner.png",
          alt: "Маркетинговый баннер FrontLine Community",
        },
      ],
    },
  },
  pages: {
    home: {
      title: "Главная | FrontLine Community",
      description: "Добро пожаловать в сообщество FrontLine! Мы — сообщество DayZ, которое стремится обеспечить лучший игровой опыт для наших игроков. Присоединяйтесь к нам сегодня!",
      sections: {
        network: {
          title: "Серверная сеть",
          description: "Наши серверы DayZ размещены в Европе и обслуживаются нашей командой разработчиков и системных администраторов.",
        },
        about: {
          title: "О нас",
          description: "Мы — сообщество игроков DayZ, которым нравится игра и опыт, который она даёт. Мы стремимся создать безопасную и приятную среду для всех игроков.",
          rows: {
            1: {
              title: "События",
              description: "Мы регулярно проводим события и соревнования для наших игроков. Это отличный способ познакомиться с новыми людьми и весело провести время в игре.",
              image: {
                url: "/images/about/events.jpg",
                alt: "Изображение событий",
              },
            },
            2: {
              title: "Сообщество",
              description: "Мы верим, что сильное сообщество — залог успешного сервера. Мы усердно работаем над созданием позитивного и инклюзивного сообщества для всех игроков.",
              image: {
                url: "/images/about/community.jpg",
                alt: "Изображение сообщества",
              },
            },
            3: {
              title: "Разработка",
              description: "Наша команда разработчиков постоянно улучшает сервер и добавляет новые функции. Мы приветствуем обратную связь и предложения от игроков.",
              image: {
                url: "/images/about/development.png",
                alt: "Изображение разработки",
              },
            },
          },
        },
        leaderboard: {
          title: "Таблица лидеров",
          description: "Посмотрите лучших игроков на наших серверах и сравните свои результаты. Сможете ли вы подняться на вершину таблицы лидеров?",
        },
        contact: {
          title: "Связаться с нами",
          description: "Если у вас есть вопросы или предложения, пожалуйста, свяжитесь с нами через следующие каналы.",
          links: {
            'Discord': "https://discord.gg/frontline",
            'Эл. почта': "mailto:info@frontline.example",
          },
        },
      },
    },
  },
  hero: {
    title: "Мы слушаем, мы учимся, мы делаем.",
    description: "Наше сообщество DayZ строится на принципах прозрачности, честности и доверия. Мы стремимся обеспечить лучший опыт для наших игроков. Независимо от того, вы опытный ветеран или новый игрок — у нас найдётся место для вас.",
    background: {
      color: 'rgb(51 65 85)',
      image: {
        url: "/images/hero.jpg",
        alt: "Главное изображение",
      },
    },
    cta: {
      label: "Присоединяйтесь сегодня!",
      href: "https://discord.gg/frontline",
    },
  },
  servers: [
    {
      name: 'FrontLine Livonia #1',
      ipv4: '193.25.252.92',
      gamePort: 2302,
      steamQueryPort: 27016,
      cftoolsApiId: '7732f152-3b6b-4da5-9356-b43ebfef2012',
    },
    {
      name: 'FrontLine Livonia #2',
      ipv4: '193.25.252.24',
      gamePort: 2302,
      steamQueryPort: 27016,
      cftoolsApiId: '40dfcdf1-2e38-4a86-8b36-f02e4c868bf5',
    },
    {
      name: 'FrontLine Livonia #3',
      ipv4: '193.25.252.24',
      gamePort: 2402,
      steamQueryPort: 27017,
      cftoolsApiId: '16c3c8d1-9e15-4729-a541-8a578288e43d',
    },
  ],
  cftools: {
    leaderboard: {
      enabled: true,
      defaultSortValue: 'kills',
      allowedSortValues: ['kills', 'deaths', 'kdratio', 'longest_kill', 'longest_shot', 'playtime', 'suicides'],
      blacklistedCFToolsIds: [],
      showAmount: 100,
    },
  },
  footer: {
    trademarkNotice: "Логотип DayZ является зарегистрированным товарным знаком Bohemia Interactive a.s. FrontLine не связан с Bohemia Interactive a.s. или DayZ. Все остальные товарные знаки являются собственностью их respective владельцев.",
    brandingName: "FrontLine Community",
    brandingURL: '/',
    initialCopyrightYear: 2021,
    copyrightBrandName: "FrontLine",
    copyrightBrandUrl: '/',
    links: [
      {
        url: '#',
        label: 'О нас',
      },
      {
        url: '#',
        label: 'Команда',
      },
      {
        url: '#',
        label: 'Кампании',
      },
      {
        url: '#',
        label: 'Блог',
      },
      {
        url: '#',
        label: 'Партнёрская программа',
      },
      {
        url: '#',
        label: 'FAQ',
      },
      {
        url: '#',
        label: 'Контакты',
      },
    ],
  },
};

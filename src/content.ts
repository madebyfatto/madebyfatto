export type Locale = "pt-BR" | "en-US" | "es-ES" | "fr-FR" | "it-IT"
export type Division = "web" | "tools" | "motion" | "labs"
export type ProductId = "alvi" | "zazlo" | "alvinho"
type Item = { title: string; text: string }
type Page = { title: string; intro: string; items: Item[]; note?: string }
export type Copy = {
  support: string; more: string; beyond: string; beyondIntro: string; preparing: string; values: string; whatWeDo: string; homeLabel: string
  language: string; nav: string; skip: string; home: string; aboutLabel: string; studio: string; cta: string
  openMenu: string; closeMenu: string; hero: [string, string]; footer: string
  products: { id: ProductId; name: string; tagline: string; description: string; status: string; example: string }[]
  pages: Record<Division | "apps" | "about", Page>
  consent: Record<"settings" | "dialog" | "preferencesIntro" | "requiredTitle" | "requiredDescription" | "analyticsTitle" | "analyticsDescription" | "back" | "save" | "message" | "customize" | "reject" | "accept", string>
}

export const locales: { id: Locale; short: string; name: string }[] = [
  { id: "pt-BR", short: "PT", name: "Português" },
  { id: "en-US", short: "EN", name: "English" },
  { id: "es-ES", short: "ES", name: "Español" },
  { id: "fr-FR", short: "FR", name: "Français" },
  { id: "it-IT", short: "IT", name: "Italiano" },
]

export const content: Record<Locale, Copy> = {
  "pt-BR": {
    support: "Criamos aplicativos, ferramentas e experiências digitais para a vida real.",
    more: "Saiba mais",
    beyond: "Além dos aplicativos.",
    beyondIntro: "Outras formas de construir com a Fatto.",
    preparing: "Em preparação",
    whatWeDo: "O que fazemos.",
    homeLabel: "Home",
    values: "No que acreditamos.",
    language: "Selecionar idioma",
    nav: "Navegação principal",
    skip: "Pular para o conteúdo",
    home: "Fatto, página inicial",
    aboutLabel: "Sobre",
    studio: "Estúdio independente de produtos digitais",
    cta: "Conheça nossos produtos",
    openMenu: "Abrir menu",
    closeMenu: "Fechar menu",
    hero: [
      "O futuro não se prevê.",
      "Se constrói."
    ],
    footer: "Tecnologia para o que vem depois.",
    products: [
      {
        id: "alvi",
        name: "Alvi",
        tagline: "Planeje. Ajuste. Continue.",
        description: "Finanças pessoais que acompanham a vida real. Organize seus lançamentos, compare cenários e acompanhe suas metas.",
        status: "Em desenvolvimento",
        example: "A proposta é comparar formas de ajustar uma meta quando surge uma despesa fora do plano."
      },
      {
        id: "zazlo",
        name: "Zazlo",
        tagline: "Encontros que viram histórias.",
        description: "Um jogo social que transforma encontros presenciais em experiências de desafios, descobertas e colaboração.",
        status: "Em desenvolvimento",
        example: "Organize uma partida, convide os amigos e participe de missões ao longo do encontro."
      },
      {
        id: "alvinho",
        name: "Alvinho",
        tagline: "Aprender sobre dinheiro começa cedo.",
        description: "Uma experiência de educação financeira em família, com tarefas, metas e escolhas acompanhadas pelos responsáveis.",
        status: "Em concepção",
        example: "Um responsável atribui uma tarefa; a criança acompanha o progresso rumo a uma meta de mesada."
      }
    ],
    pages: {
      apps: {
        title: "Produtos para a vida real.",
        intro: "Criamos aplicativos para organizar, aprender e viver experiências que aproximam as pessoas.",
        items: [],
        note: "Os produtos estão em diferentes fases de desenvolvimento. Preços e disponibilidade serão anunciados individualmente."
      },
      web: {
        title: "Experiências que começam na web.",
        intro: "Pensamos, desenhamos e construímos presenças digitais com clareza, personalidade e propósito.",
        items: [
          {
            title: "Sites institucionais",
            text: "Uma presença digital que apresenta a marca, seus produtos e sua proposta com clareza."
          },
          {
            title: "Landing pages",
            text: "Páginas dedicadas a apresentar um produto, lançamento ou campanha."
          },
          {
            title: "Portfólios",
            text: "Experiências editoriais para marcas, criadores e projetos independentes."
          },
          {
            title: "Design e desenvolvimento",
            text: "Da arquitetura da informação à experiência responsiva e funcional."
          }
        ]
      },
      tools: {
        title: "Ferramentas para quem constrói.",
        intro: "Transformamos o que aprendemos criando nossos produtos em recursos práticos para outros criadores.",
        items: [
          {
            title: "Skills de IA",
            text: "Instruções especializadas, workflows e critérios de qualidade para operar com inteligência artificial."
          },
          {
            title: "Kits e templates",
            text: "Estruturas reutilizáveis para organizar projetos, decisões e entregas."
          },
          {
            title: "Automações",
            text: "Fluxos que reduzem tarefas repetitivas e conectam ferramentas."
          },
          {
            title: "Boilerplates",
            text: "Bases técnicas para iniciar novos produtos sem partir do zero."
          }
        ]
      },
      motion: {
        title: "Ideias em movimento.",
        intro: "Unimos design, narrativa e tecnologia para dar vida a marcas e explicar produtos.",
        items: [
          {
            title: "Filmes de lançamento",
            text: "Teasers e comerciais que apresentam uma novidade de forma memorável."
          },
          {
            title: "Demonstrações de produto",
            text: "Vídeos que mostram como uma interface funciona e o valor de cada ação."
          },
          {
            title: "Motion para marcas",
            text: "Identidade em movimento, assinaturas e animações para campanhas."
          },
          {
            title: "Templates e bastidores",
            text: "Experimentos, processos e recursos reutilizáveis de produção audiovisual."
          }
        ]
      },
      labs: {
        title: "Ideias ainda sem ponto final.",
        intro: "Um espaço para investigar possibilidades, testar hipóteses e transformar aprendizado em novos projetos.",
        items: [
          {
            title: "Protótipos",
            text: "Pequenas experiências para validar problemas, fluxos e novos formatos."
          },
          {
            title: "IA aplicada",
            text: "Experimentos com agentes, automações e inteligência artificial em tarefas reais."
          },
          {
            title: "Design e interação",
            text: "Estudos de interfaces, tecnologias criativas e novas maneiras de construir."
          },
          {
            title: "Do experimento ao produto",
            text: "Ideias que demonstram valor podem evoluir para o portfólio de Apps ou Tools."
          }
        ]
      },
      about: {
        title: "Construir é a nossa forma de transformar.",
        intro: "A Fatto é um estúdio independente que cria produtos digitais próprios e compartilha os aprendizados dessa jornada.",
        items: [
          {
            title: "Intenção",
            text: "Nada é construído por acaso. Cada decisão tem um propósito."
          },
          {
            title: "Cuidado",
            text: "Da ideia ao último detalhe, qualidade é parte do processo."
          },
          {
            title: "Experimentação",
            text: "Testamos, aprendemos e evoluímos continuamente."
          },
          {
            title: "Impacto real",
            text: "Simplificamos o cotidiano para abrir espaço para o que importa."
          }
        ]
      }
    },
    consent: {
      settings: "Preferências de cookies",
      dialog: "Preferências de cookies",
      preferencesIntro: "Escolha quais cookies deseja permitir. Os necessários ficam sempre ativos para que o site funcione.",
      requiredTitle: "Cookies necessários",
      requiredDescription: "Sessão, segurança e suas preferências. Sempre ativos.",
      analyticsTitle: "Cookies de análise",
      analyticsDescription: "Ajudam a entender como o site é utilizado.",
      back: "Voltar",
      save: "Salvar preferências",
      message: "Usamos cookies necessários para o site funcionar e, se você permitir, cookies de análise para entender como ele é utilizado e melhorar sua experiência. Você pode mudar sua escolha quando quiser.",
      customize: "Personalizar",
      reject: "Rejeitar não necessários",
      accept: "Aceitar todos"
    }
  },
  "en-US": {
    support: "We create apps, tools and digital experiences for real life.",
    more: "Learn more",
    beyond: "Beyond apps.",
    beyondIntro: "Other ways to build with Fatto.",
    preparing: "In preparation",
    whatWeDo: "What we do.",
    homeLabel: "Home",
    values: "What we believe.",
    language: "Select language",
    nav: "Main navigation",
    skip: "Skip to content",
    home: "Fatto, home",
    aboutLabel: "About",
    studio: "Independent digital product studio",
    cta: "Discover our products",
    openMenu: "Open menu",
    closeMenu: "Close menu",
    hero: [
      "The future isn’t predictable.",
      "It’s built."
    ],
    footer: "Technology for what comes next.",
    products: [
      {
        id: "alvi",
        name: "Alvi",
        tagline: "Plan. Adjust. Keep going.",
        description: "Personal finances that keep up with real life. Organise transactions, compare scenarios and track goals.",
        status: "In development",
        example: "Compare different ways of adjusting a goal when an unexpected expense arises."
      },
      {
        id: "zazlo",
        name: "Zazlo",
        tagline: "Meetups that become stories.",
        description: "A social game that turns in-person gatherings into shared challenges and discoveries.",
        status: "In development",
        example: "Start a game, invite friends and complete missions throughout the gathering."
      },
      {
        id: "alvinho",
        name: "Alvinho",
        tagline: "Learning about money starts early.",
        description: "Family financial education through tasks, goals and choices guided by caregivers.",
        status: "Concept stage",
        example: "A caregiver assigns a task; the child tracks progress towards an allowance goal."
      }
    ],
    pages: {
      apps: {
        title: "Products for real life.",
        intro: "We build apps for organising, learning and bringing people together.",
        items: [],
        note: "Products are at different stages. Pricing and availability will be announced individually."
      },
      web: {
        title: "Experiences that begin on the web.",
        intro: "We design and build digital presences with clarity, character and purpose.",
        items: [
          {
            title: "Company websites",
            text: "A digital presence that clearly introduces a brand and its products."
          },
          {
            title: "Landing pages",
            text: "Pages dedicated to a product, launch or campaign."
          },
          {
            title: "Portfolios",
            text: "Editorial experiences for brands, creators and independent projects."
          },
          {
            title: "Design and development",
            text: "From information architecture to responsive, functional experiences."
          }
        ]
      },
      tools: {
        title: "Tools for people who build.",
        intro: "We turn what we learn from building products into practical resources for other creators.",
        items: [
          {
            title: "AI skills",
            text: "Specialised instructions, workflows and quality criteria for working with AI."
          },
          {
            title: "Kits and templates",
            text: "Reusable structures for projects, decisions and delivery."
          },
          {
            title: "Automations",
            text: "Workflows that reduce repetitive tasks and connect tools."
          },
          {
            title: "Boilerplates",
            text: "Technical foundations for starting new products."
          }
        ]
      },
      motion: {
        title: "Ideas in motion.",
        intro: "We combine design, storytelling and technology to bring brands to life and explain products.",
        items: [
          {
            title: "Launch films",
            text: "Teasers and commercials that introduce something new."
          },
          {
            title: "Product demonstrations",
            text: "Videos that show how an interface works and why it matters."
          },
          {
            title: "Brand motion",
            text: "Motion identities, signatures and campaign animation."
          },
          {
            title: "Templates and process",
            text: "Experiments, workflows and reusable audiovisual resources."
          }
        ]
      },
      labs: {
        title: "Ideas without a full stop.",
        intro: "A place to explore possibilities, test assumptions and turn learning into new projects.",
        items: [
          {
            title: "Prototypes",
            text: "Small experiments to validate problems, flows and new formats."
          },
          {
            title: "Applied AI",
            text: "Experiments with agents, automation and AI in real tasks."
          },
          {
            title: "Design and interaction",
            text: "Studies of interfaces, creative technology and new ways to build."
          },
          {
            title: "From experiment to product",
            text: "Ideas that show value may evolve into Apps or Tools."
          }
        ]
      },
      about: {
        title: "Building is how we make change.",
        intro: "Fatto is an independent studio building its own digital products and sharing what we learn along the way.",
        items: [
          {
            title: "Intention",
            text: "Nothing is built by chance. Every decision has a purpose."
          },
          {
            title: "Care",
            text: "From the idea to the last detail, quality is part of the process."
          },
          {
            title: "Experimentation",
            text: "We test, learn and evolve continuously."
          },
          {
            title: "Real impact",
            text: "We simplify everyday life to make room for what matters."
          }
        ]
      }
    },
    consent: {
      settings: "Cookie preferences",
      dialog: "Cookie preferences",
      preferencesIntro: "Choose which cookies you want to allow. Essential cookies always stay active so the site can work.",
      requiredTitle: "Essential cookies",
      requiredDescription: "Session, security and your preferences. Always active.",
      analyticsTitle: "Analytics cookies",
      analyticsDescription: "Help us understand how the site is used.",
      back: "Back",
      save: "Save preferences",
      message: "We use essential cookies to keep the site working and, with your permission, analytics cookies to understand how it is used and improve your experience. You can change your choice at any time.",
      customize: "Customize",
      reject: "Reject non-essential",
      accept: "Accept all"
    }
  },
  "es-ES": {
    support: "Creamos aplicaciones, herramientas y experiencias digitales para la vida real.",
    more: "Más información",
    beyond: "Más allá de las aplicaciones.",
    beyondIntro: "Otras formas de construir con Fatto.",
    preparing: "En preparación",
    whatWeDo: "Lo que hacemos.",
    homeLabel: "Inicio",
    values: "En lo que creemos.",
    language: "Seleccionar idioma",
    nav: "Navegación principal",
    skip: "Saltar al contenido",
    home: "Fatto, inicio",
    aboutLabel: "Nosotros",
    studio: "Estudio independiente de productos digitales",
    cta: "Descubre nuestros productos",
    openMenu: "Abrir menú",
    closeMenu: "Cerrar menú",
    hero: [
      "El futuro no se predice.",
      "Se construye."
    ],
    footer: "Tecnología para lo que viene después.",
    products: [
      {
        id: "alvi",
        name: "Alvi",
        tagline: "Planifica. Ajusta. Continúa.",
        description: "Finanzas personales para la vida real. Organiza movimientos, compara escenarios y sigue tus metas.",
        status: "En desarrollo",
        example: "Compara formas de ajustar una meta cuando aparece un gasto imprevisto."
      },
      {
        id: "zazlo",
        name: "Zazlo",
        tagline: "Encuentros que se convierten en historias.",
        description: "Un juego social de retos y descubrimientos para reuniones presenciales.",
        status: "En desarrollo",
        example: "Organiza una partida, invita a tus amigos y completa misiones."
      },
      {
        id: "alvinho",
        name: "Alvinho",
        tagline: "Aprender sobre dinero empieza pronto.",
        description: "Educación financiera familiar con tareas, metas y decisiones guiadas.",
        status: "En concepción",
        example: "Un responsable asigna una tarea; el niño sigue el progreso hacia una meta."
      }
    ],
    pages: {
      apps: {
        title: "Productos para la vida real.",
        intro: "Creamos aplicaciones para organizar, aprender y conectar a las personas.",
        items: [],
        note: "Los productos están en distintas fases. Los precios y la disponibilidad se anunciarán individualmente."
      },
      web: {
        title: "Experiencias que empiezan en la web.",
        intro: "Diseñamos y construimos presencias digitales con claridad, personalidad y propósito.",
        items: [
          {
            title: "Sitios institucionales",
            text: "Una presencia digital que presenta la marca y sus productos."
          },
          {
            title: "Landing pages",
            text: "Páginas dedicadas a productos, lanzamientos o campañas."
          },
          {
            title: "Portafolios",
            text: "Experiencias editoriales para marcas y proyectos."
          },
          {
            title: "Diseño y desarrollo",
            text: "De la arquitectura de información a experiencias adaptables y funcionales."
          }
        ]
      },
      tools: {
        title: "Herramientas para quienes construyen.",
        intro: "Convertimos nuestros aprendizajes en recursos prácticos para otros creadores.",
        items: [
          {
            title: "Skills de IA",
            text: "Instrucciones, flujos y criterios de calidad especializados."
          },
          {
            title: "Kits y plantillas",
            text: "Estructuras reutilizables para proyectos y entregas."
          },
          {
            title: "Automatizaciones",
            text: "Flujos que reducen tareas repetitivas y conectan herramientas."
          },
          {
            title: "Boilerplates",
            text: "Bases técnicas para iniciar nuevos productos."
          }
        ]
      },
      motion: {
        title: "Ideas en movimiento.",
        intro: "Combinamos diseño, narrativa y tecnología para dar vida a marcas y explicar productos.",
        items: [
          {
            title: "Películas de lanzamiento",
            text: "Teasers y anuncios que presentan novedades."
          },
          {
            title: "Demostraciones",
            text: "Vídeos que muestran cómo funciona una interfaz."
          },
          {
            title: "Motion para marcas",
            text: "Identidad en movimiento y animación de campañas."
          },
          {
            title: "Plantillas y procesos",
            text: "Experimentos y recursos audiovisuales reutilizables."
          }
        ]
      },
      labs: {
        title: "Ideas sin punto final.",
        intro: "Exploramos posibilidades, probamos hipótesis y transformamos aprendizajes en proyectos.",
        items: [
          {
            title: "Prototipos",
            text: "Experiencias pequeñas para validar problemas y flujos."
          },
          {
            title: "IA aplicada",
            text: "Experimentos con agentes y automatizaciones."
          },
          {
            title: "Diseño e interacción",
            text: "Estudios de interfaces y tecnologías creativas."
          },
          {
            title: "Del experimento al producto",
            text: "Las ideas con valor pueden evolucionar a Apps o Tools."
          }
        ]
      },
      about: {
        title: "Construir es nuestra forma de transformar.",
        intro: "Fatto es un estudio independiente que crea sus propios productos digitales y comparte sus aprendizajes.",
        items: [
          {
            title: "Intención",
            text: "Nada se construye por casualidad. Cada decisión tiene un propósito."
          },
          {
            title: "Cuidado",
            text: "Desde la idea hasta el último detalle, la calidad forma parte del proceso."
          },
          {
            title: "Experimentación",
            text: "Probamos, aprendemos y evolucionamos continuamente."
          },
          {
            title: "Impacto real",
            text: "Simplificamos el día a día para dar espacio a lo que importa."
          }
        ]
      }
    },
    consent: {
      settings: "Preferencias de cookies",
      dialog: "Preferencias de cookies",
      preferencesIntro: "Elige qué cookies quieres permitir. Las necesarias siempre permanecen activas para que el sitio funcione.",
      requiredTitle: "Cookies necesarias",
      requiredDescription: "Sesión, seguridad y tus preferencias. Siempre activas.",
      analyticsTitle: "Cookies de análisis",
      analyticsDescription: "Ayudan a entender cómo se utiliza el sitio.",
      back: "Volver",
      save: "Guardar preferencias",
      message: "Usamos cookies necesarias para que el sitio funcione y, si lo permites, cookies de análisis para entender cómo se utiliza y mejorar tu experiencia. Puedes cambiar tu elección cuando quieras.",
      customize: "Personalizar",
      reject: "Rechazar no necesarias",
      accept: "Aceptar todas"
    }
  },
  "fr-FR": {
    support: "Nous créons des applications, des outils et des expériences numériques pour la vraie vie.",
    more: "En savoir plus",
    beyond: "Au-delà des applications.",
    beyondIntro: "D’autres façons de construire avec Fatto.",
    preparing: "En préparation",
    whatWeDo: "Ce que nous faisons.",
    homeLabel: "Accueil",
    values: "Ce en quoi nous croyons.",
    language: "Choisir la langue",
    nav: "Navigation principale",
    skip: "Aller au contenu",
    home: "Fatto, accueil",
    aboutLabel: "À propos",
    studio: "Studio indépendant de produits numériques",
    cta: "Découvrir nos produits",
    openMenu: "Ouvrir le menu",
    closeMenu: "Fermer le menu",
    hero: [
      "L’avenir ne se prédit pas.",
      "Il se construit."
    ],
    footer: "La technologie pour la suite.",
    products: [
      {
        id: "alvi",
        name: "Alvi",
        tagline: "Planifiez. Ajustez. Continuez.",
        description: "Des finances personnelles adaptées à la vie réelle : transactions, scénarios et objectifs.",
        status: "En développement",
        example: "Comparer les façons d’ajuster un objectif face à une dépense imprévue."
      },
      {
        id: "zazlo",
        name: "Zazlo",
        tagline: "Des rencontres qui deviennent des histoires.",
        description: "Un jeu social de défis et de découvertes pour des rencontres en personne.",
        status: "En développement",
        example: "Organisez une partie, invitez vos amis et accomplissez des missions."
      },
      {
        id: "alvinho",
        name: "Alvinho",
        tagline: "Apprendre l’argent commence tôt.",
        description: "Une éducation financière familiale autour de tâches, objectifs et choix accompagnés.",
        status: "En conception",
        example: "Un adulte attribue une tâche; l’enfant suit sa progression vers un objectif."
      }
    ],
    pages: {
      apps: {
        title: "Des produits pour la vie réelle.",
        intro: "Nous créons des applications pour organiser, apprendre et rapprocher les personnes.",
        items: [],
        note: "Les produits sont à différents stades. Les prix et la disponibilité seront annoncés séparément."
      },
      web: {
        title: "Des expériences qui commencent sur le web.",
        intro: "Nous concevons des présences numériques claires, singulières et utiles.",
        items: [
          {
            title: "Sites institutionnels",
            text: "Présenter clairement une marque et ses produits."
          },
          {
            title: "Landing pages",
            text: "Pages dédiées à un produit, un lancement ou une campagne."
          },
          {
            title: "Portfolios",
            text: "Expériences éditoriales pour marques et projets."
          },
          {
            title: "Design et développement",
            text: "De l’architecture de l’information à des expériences responsives."
          }
        ]
      },
      tools: {
        title: "Des outils pour ceux qui construisent.",
        intro: "Nous transformons nos apprentissages en ressources pratiques pour les créateurs.",
        items: [
          {
            title: "Skills d’IA",
            text: "Instructions, workflows et critères de qualité spécialisés."
          },
          {
            title: "Kits et modèles",
            text: "Structures réutilisables pour les projets."
          },
          {
            title: "Automatisations",
            text: "Workflows qui réduisent les tâches répétitives."
          },
          {
            title: "Boilerplates",
            text: "Bases techniques pour lancer de nouveaux produits."
          }
        ]
      },
      motion: {
        title: "Des idées en mouvement.",
        intro: "Nous associons design, narration et technologie pour donner vie aux marques.",
        items: [
          {
            title: "Films de lancement",
            text: "Teasers et films qui présentent une nouveauté."
          },
          {
            title: "Démonstrations",
            text: "Vidéos qui montrent le fonctionnement d’un produit."
          },
          {
            title: "Motion de marque",
            text: "Identités animées et animations de campagne."
          },
          {
            title: "Modèles et coulisses",
            text: "Expériences et ressources audiovisuelles réutilisables."
          }
        ]
      },
      labs: {
        title: "Des idées sans point final.",
        intro: "Explorer, tester des hypothèses et transformer nos apprentissages en projets.",
        items: [
          {
            title: "Prototypes",
            text: "Petites expériences pour valider problèmes et parcours."
          },
          {
            title: "IA appliquée",
            text: "Expériences avec agents et automatisations."
          },
          {
            title: "Design et interaction",
            text: "Études d’interfaces et technologies créatives."
          },
          {
            title: "De l’expérience au produit",
            text: "Les idées prometteuses peuvent devenir des Apps ou Tools."
          }
        ]
      },
      about: {
        title: "Construire, c’est notre façon de transformer.",
        intro: "Fatto est un studio indépendant qui crée ses propres produits numériques et partage ses apprentissages.",
        items: [
          {
            title: "Intention",
            text: "Rien n’est construit par hasard. Chaque décision a un but."
          },
          {
            title: "Soin",
            text: "De l’idée au dernier détail, la qualité fait partie du processus."
          },
          {
            title: "Expérimentation",
            text: "Nous testons, apprenons et évoluons continuellement."
          },
          {
            title: "Impact réel",
            text: "Nous simplifions le quotidien pour faire place à ce qui compte."
          }
        ]
      }
    },
    consent: {
      settings: "Préférences de cookies",
      dialog: "Préférences de cookies",
      preferencesIntro: "Choisissez les cookies que vous souhaitez autoriser. Les cookies nécessaires restent toujours actifs pour le bon fonctionnement du site.",
      requiredTitle: "Cookies nécessaires",
      requiredDescription: "Session, sécurité et vos préférences. Toujours actifs.",
      analyticsTitle: "Cookies d’analyse",
      analyticsDescription: "Ils nous aident à comprendre comment le site est utilisé.",
      back: "Retour",
      save: "Enregistrer les préférences",
      message: "Nous utilisons des cookies nécessaires au fonctionnement du site et, avec votre accord, des cookies d’analyse pour comprendre son utilisation et améliorer votre expérience. Vous pouvez modifier votre choix à tout moment.",
      customize: "Personnaliser",
      reject: "Refuser les non essentiels",
      accept: "Tout accepter"
    }
  },
  "it-IT": {
    support: "Creiamo app, strumenti ed esperienze digitali per la vita reale.",
    more: "Scopri di più",
    beyond: "Oltre le app.",
    beyondIntro: "Altri modi di costruire con Fatto.",
    preparing: "In preparazione",
    whatWeDo: "Cosa facciamo.",
    homeLabel: "Home",
    values: "In cosa crediamo.",
    language: "Seleziona la lingua",
    nav: "Navigazione principale",
    skip: "Vai al contenuto",
    home: "Fatto, home",
    aboutLabel: "Chi siamo",
    studio: "Studio indipendente di prodotti digitali",
    cta: "Scopri i nostri prodotti",
    openMenu: "Apri menu",
    closeMenu: "Chiudi menu",
    hero: [
      "Il futuro non si prevede.",
      "Si costruisce."
    ],
    footer: "Tecnologia per ciò che viene dopo.",
    products: [
      {
        id: "alvi",
        name: "Alvi",
        tagline: "Pianifica. Adatta. Continua.",
        description: "Finanza personale per la vita reale: movimenti, scenari e obiettivi.",
        status: "In sviluppo",
        example: "Confronta modi diversi di adattare un obiettivo a una spesa imprevista."
      },
      {
        id: "zazlo",
        name: "Zazlo",
        tagline: "Incontri che diventano storie.",
        description: "Un gioco sociale di sfide e scoperte per incontri dal vivo.",
        status: "In sviluppo",
        example: "Organizza una partita, invita gli amici e completa missioni."
      },
      {
        id: "alvinho",
        name: "Alvinho",
        tagline: "Imparare il denaro inizia presto.",
        description: "Educazione finanziaria in famiglia con compiti, obiettivi e scelte guidate.",
        status: "In concezione",
        example: "Un adulto assegna un compito; il bambino segue i progressi verso un obiettivo."
      }
    ],
    pages: {
      apps: {
        title: "Prodotti per la vita reale.",
        intro: "Creiamo app per organizzare, imparare e avvicinare le persone.",
        items: [],
        note: "I prodotti sono in fasi diverse. Prezzi e disponibilità saranno annunciati individualmente."
      },
      web: {
        title: "Esperienze che iniziano sul web.",
        intro: "Progettiamo presenze digitali chiare, originali e utili.",
        items: [
          {
            title: "Siti istituzionali",
            text: "Presentare chiaramente un marchio e i suoi prodotti."
          },
          {
            title: "Landing page",
            text: "Pagine per prodotti, lanci e campagne."
          },
          {
            title: "Portfolio",
            text: "Esperienze editoriali per marchi e progetti."
          },
          {
            title: "Design e sviluppo",
            text: "Dall’architettura informativa a esperienze responsive e funzionali."
          }
        ]
      },
      tools: {
        title: "Strumenti per chi costruisce.",
        intro: "Trasformiamo ciò che impariamo in risorse pratiche per altri creatori.",
        items: [
          {
            title: "Skill di IA",
            text: "Istruzioni, workflow e criteri di qualità specializzati."
          },
          {
            title: "Kit e modelli",
            text: "Strutture riutilizzabili per progetti e consegne."
          },
          {
            title: "Automazioni",
            text: "Workflow che riducono le attività ripetitive."
          },
          {
            title: "Boilerplates",
            text: "Basi tecniche per avviare nuovi prodotti."
          }
        ]
      },
      motion: {
        title: "Idee in movimento.",
        intro: "Uniamo design, narrazione e tecnologia per dare vita ai marchi.",
        items: [
          {
            title: "Film di lancio",
            text: "Teaser e spot per presentare novità."
          },
          {
            title: "Dimostrazioni",
            text: "Video che mostrano come funziona un prodotto."
          },
          {
            title: "Motion per marchi",
            text: "Identità in movimento e campagne animate."
          },
          {
            title: "Modelli e processi",
            text: "Esperimenti e risorse audiovisive riutilizzabili."
          }
        ]
      },
      labs: {
        title: "Idee senza punto finale.",
        intro: "Esploriamo possibilità, testiamo ipotesi e trasformiamo apprendimenti in progetti.",
        items: [
          {
            title: "Prototipi",
            text: "Piccole esperienze per validare problemi e percorsi."
          },
          {
            title: "IA applicata",
            text: "Esperimenti con agenti e automazioni."
          },
          {
            title: "Design e interazione",
            text: "Studi di interfacce e tecnologie creative."
          },
          {
            title: "Da esperimento a prodotto",
            text: "Le idee valide possono evolvere in Apps o Tools."
          }
        ]
      },
      about: {
        title: "Costruire è il nostro modo di trasformare.",
        intro: "Fatto è uno studio indipendente che crea prodotti digitali propri e condivide ciò che impara.",
        items: [
          {
            title: "Intenzione",
            text: "Nulla è costruito per caso. Ogni decisione ha uno scopo."
          },
          {
            title: "Cura",
            text: "Dall’idea all’ultimo dettaglio, la qualità fa parte del processo."
          },
          {
            title: "Sperimentazione",
            text: "Testiamo, impariamo ed evolviamo continuamente."
          },
          {
            title: "Impatto reale",
            text: "Semplifichiamo il quotidiano per fare spazio a ciò che conta."
          }
        ]
      }
    },
    consent: {
      settings: "Preferenze sui cookie",
      dialog: "Preferenze sui cookie",
      preferencesIntro: "Scegli quali cookie desideri consentire. Quelli necessari restano sempre attivi per il funzionamento del sito.",
      requiredTitle: "Cookie necessari",
      requiredDescription: "Sessione, sicurezza e le tue preferenze. Sempre attivi.",
      analyticsTitle: "Cookie analitici",
      analyticsDescription: "Ci aiutano a capire come viene utilizzato il sito.",
      back: "Indietro",
      save: "Salva preferenze",
      message: "Utilizziamo i cookie necessari per il funzionamento del sito e, con il tuo consenso, i cookie analitici per capire come viene utilizzato e migliorare la tua esperienza. Puoi modificare la tua scelta in qualsiasi momento.",
      customize: "Personalizza",
      reject: "Rifiuta i non necessari",
      accept: "Accetta tutti"
    }
  }
}

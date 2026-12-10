/** Featured works on ALSEQ DEV (subset of the personal portfolio + Toolbox). */

function gallery(id, count) {
  return Array.from({ length: count }, (_, index) => `/works/${id}/${String(index + 1).padStart(2, "0")}.webp`);
}

export const workCategories = ["all", "product", "web", "shop", "tools"];

export const works = [
  {
    id: "alseqjob",
    name: "AlseqJob",
    year: 2026,
    category: "product",
    status: "live",
    demo: "https://alseqjob.com.br/",
    shots: gallery("alseqjob", 6),
    stack: ["Vue 3", "Symfony", "API Platform", "Pinia", "Mercado Pago"],
    text: {
      fr: "Les offres d’emploi du Brésil au même endroit, avec un kanban pour suivre ses candidatures.",
      en: "Job offers from across Brazil in one place, with a kanban board to track applications.",
      "pt-br": "As vagas do Brasil num só lugar, com um kanban para acompanhar as candidaturas.",
      es: "Las ofertas de empleo de Brasil en un solo lugar, con un kanban para seguir las candidaturas.",
    },
    story: {
      fr: "En arrivant au Brésil, plutôt que d’ouvrir dix sites d’emploi, j’ai rassemblé les annonces au même endroit. D’abord pour le développement web, puis pour tous les métiers. Le site est en portugais et vise le marché brésilien.",
      en: "When I moved to Brazil, instead of opening ten job sites, I pulled the ads into one place. First for web development, then for every trade. The site is in Portuguese and aims at the Brazilian market.",
      "pt-br": "Quando cheguei ao Brasil, em vez de abrir dez sites de emprego, juntei as vagas num só lugar. Primeiro para desenvolvimento web, depois para todos os ofícios. O site é em português e foca no mercado brasileiro.",
      es: "Al llegar a Brasil, en lugar de abrir diez sitios de empleo, reuní los anuncios en un solo lugar. Primero para desarrollo web, luego para todos los oficios. El sitio está en portugués y apunta al mercado brasileño.",
    },
    note: {
      fr: "La recherche est gratuite. Le suivi des candidatures est payant au mois, sans renouvellement automatique.",
      en: "Search is free. Application tracking is a monthly paid plan, with no automatic renewal.",
      "pt-br": "A busca é grátis. O acompanhamento das candidaturas é pago por mês, sem renovação automática.",
      es: "La búsqueda es gratuita. El seguimiento de candidaturas es de pago mensual, sin renovación automática.",
    },
    features: {
      fr: [
        "Annonces de plusieurs sites dans une seule recherche",
        "Profil par métier, avec mots à prioriser ou à exclure",
        "Kanban pour chaque candidature",
        "Import d’une annonce par adresse ou capture",
        "Paiement mensuel avec Mercado Pago",
      ],
      en: [
        "Ads from several sites in a single search",
        "One profile per trade, with words to boost or hide",
        "A kanban board for each application",
        "Import an ad by URL or capture",
        "Monthly payment through Mercado Pago",
      ],
      "pt-br": [
        "Vagas de vários sites numa só busca",
        "Perfil por ofício, com palavras para priorizar ou esconder",
        "Kanban para cada candidatura",
        "Importação de uma vaga pelo endereço ou captura",
        "Pagamento mensal pelo Mercado Pago",
      ],
      es: [
        "Anuncios de varios sitios en una sola búsqueda",
        "Perfil por oficio, con palabras a priorizar o ocultar",
        "Kanban para cada candidatura",
        "Importar un anuncio por dirección o captura",
        "Pago mensual con Mercado Pago",
      ],
    },
  },
  {
    id: "hemadex",
    name: "Hemadex",
    year: 2024,
    category: "web",
    status: "offline",
    demo: "",
    shots: gallery("hemadex", 1),
    stack: ["Symfony", "API Platform", "AWS S3", "Stripe", "React"],
    text: {
      fr: "Plateforme de vidéos sur les arts martiaux historiques européens. Backend complet : API, stockage S3 et paiements Stripe.",
      en: "Video platform for historical European martial arts. Full backend: API, S3 storage, and Stripe payments.",
      "pt-br": "Plataforma de vídeos sobre artes marciais históricas europeias. Back-end completo: API, armazenamento S3 e pagamentos Stripe.",
      es: "Plataforma de vídeos sobre artes marciales históricas europeas. Backend completo: API, almacenamiento S3 y pagos Stripe.",
    },
    story: {
      fr: "Hemadex est une plateforme de vidéo à la demande pour le HEMA. J’y ai construit toute l’API : comptes, contenus, stockage des vidéos sur AWS S3 et paiement Stripe. Le front était mené à part.",
      en: "Hemadex is a video-on-demand platform for HEMA. I built the whole API: accounts, content, video storage on AWS S3, and Stripe payment. The front end was led separately.",
      "pt-br": "Hemadex é uma plataforma de vídeo sob demanda para o HEMA. Construí toda a API: contas, conteúdos, armazenamento na AWS S3 e pagamento Stripe. O front foi feito à parte.",
      es: "Hemadex es una plataforma de vídeo bajo demanda para el HEMA. Construí toda la API: cuentas, contenidos, almacenamiento en AWS S3 y pago Stripe. El front se hizo aparte.",
    },
    note: {
      fr: "Le nom de domaine n’a pas été renouvelé. Il n’y a plus de lien public.",
      en: "The domain was not renewed. There is no public link anymore.",
      "pt-br": "O domínio não foi renovado. Não há mais link público.",
      es: "El dominio no se renovó. Ya no hay enlace público.",
    },
    features: {
      fr: [
        "API REST en Symfony et API Platform",
        "Vidéos stockées et servies depuis AWS S3",
        "Contenus payants avec Stripe",
        "Filtres par type, art martial, maître et technique",
      ],
      en: [
        "REST API in Symfony and API Platform",
        "Videos stored and served from AWS S3",
        "Paid content with Stripe",
        "Filters by type, martial art, master, and technique",
      ],
      "pt-br": [
        "API REST em Symfony e API Platform",
        "Vídeos armazenados e servidos pela AWS S3",
        "Conteúdos pagos com Stripe",
        "Filtros por tipo, arte marcial, mestre e técnica",
      ],
      es: [
        "API REST en Symfony y API Platform",
        "Vídeos almacenados y servidos desde AWS S3",
        "Contenidos de pago con Stripe",
        "Filtros por tipo, arte marcial, maestro y técnica",
      ],
    },
  },
  {
    id: "ludoplanet",
    name: "LudoPlanet",
    year: 2026,
    category: "shop",
    status: "offline",
    demo: "",
    shots: gallery("ludoplanet", 1),
    stack: ["Symfony", "SvelteKit", "MySQL", "Docker", "Stripe"],
    text: {
      fr: "Boutique de jeux de société : catalogue, panier, paiement Stripe et administration.",
      en: "Board game shop: catalog, cart, Stripe payment, and an admin area.",
      "pt-br": "Loja de jogos de tabuleiro: catálogo, carrinho, pagamento Stripe e administração.",
      es: "Tienda de juegos de mesa: catálogo, carrito, pago Stripe y administración.",
    },
    story: {
      fr: "LudoPlanet est une boutique en ligne de jeux de société, faite à deux. Front en SvelteKit, API en Symfony, le tout dans Docker : catalogue, panier, Stripe Checkout, compte client et tableau de bord admin.",
      en: "LudoPlanet is an online board game shop, built by two people. SvelteKit front end, Symfony API, all in Docker: catalog, cart, Stripe Checkout, customer account, and admin dashboard.",
      "pt-br": "LudoPlanet é uma loja online de jogos de tabuleiro, feita em dupla. Front em SvelteKit, API em Symfony, tudo no Docker: catálogo, carrinho, Stripe Checkout, conta do cliente e painel admin.",
      es: "LudoPlanet es una tienda online de juegos de mesa, hecha en pareja. Front en SvelteKit, API en Symfony, todo en Docker: catálogo, carrito, Stripe Checkout, cuenta de cliente y panel admin.",
    },
    note: {
      fr: "Le site n’est pas encore en ligne.",
      en: "The site is not online yet.",
      "pt-br": "O site ainda não está no ar.",
      es: "El sitio todavía no está en línea.",
    },
    features: {
      fr: [
        "Catalogue avec filtres et fiche par jeu",
        "Panier et paiement Stripe Checkout",
        "Espace client : profil et commandes",
        "Administration des jeux, catégories et commandes",
      ],
      en: [
        "Catalog with filters and a page per game",
        "Cart and Stripe Checkout payment",
        "Customer area: profile and orders",
        "Admin for games, categories, and orders",
      ],
      "pt-br": [
        "Catálogo com filtros e página por jogo",
        "Carrinho e pagamento Stripe Checkout",
        "Área do cliente: perfil e pedidos",
        "Administração de jogos, categorias e pedidos",
      ],
      es: [
        "Catálogo con filtros y ficha por juego",
        "Carrito y pago Stripe Checkout",
        "Área de cliente: perfil y pedidos",
        "Administración de juegos, categorías y pedidos",
      ],
    },
  },
  {
    id: "toolbox",
    name: "Toolbox",
    year: 2026,
    category: "tools",
    status: "live",
    demo: "https://toolbox.alseqdev.cloud/",
    shots: [
      "/works/toolbox/01.png",
      "/works/toolbox/02.png",
      "/works/toolbox/03.png",
      "/works/toolbox/04.png",
    ],
    stack: ["Angular", "NestJS", "Docker", "Dokploy", "MySQL"],
    text: {
      fr: "Catalogue d’outils open source à tester en démo, puis à installer sur vos serveurs. Version ALSEQ DEV du même produit que chez 6PoolStudio.",
      en: "A catalog of open-source tools to try in a demo, then install on your servers. The ALSEQ DEV version of the same product as on 6PoolStudio.",
      "pt-br": "Catálogo de ferramentas open source para testar em demo e depois instalar nos seus servidores. Versão ALSEQ DEV do mesmo produto da 6PoolStudio.",
      es: "Catálogo de herramientas open source para probar en demo e instalar en sus servidores. Versión ALSEQ DEV del mismo producto que en 6PoolStudio.",
    },
    story: {
      fr: "Toolbox présente des alternatives open source aux services des géants du web : cloud, coffre-fort, CRM, facturation, visio, support… Chaque outil s’essaie en démo jetable, puis s’installe chez le client. Le site existe en deux adresses, avec deux designs : toolbox.alseqdev.cloud et le domaine 6PoolStudio.",
      en: "Toolbox presents open-source alternatives to big-tech services: cloud, password vault, CRM, invoicing, video calls, support… Each tool can be tried in a disposable demo, then installed at the client’s. The site lives on two domains with two designs: toolbox.alseqdev.cloud and the 6PoolStudio domain.",
      "pt-br": "A Toolbox apresenta alternativas open source aos serviços dos gigantes da web: cloud, cofre, CRM, faturamento, vídeo, suporte… Cada ferramenta se testa numa demo descartável e depois se instala no cliente. O site existe em dois endereços, com dois designs: toolbox.alseqdev.cloud e o domínio da 6PoolStudio.",
      es: "Toolbox presenta alternativas open source a los servicios de los gigantes de la web: cloud, caja fuerte, CRM, facturación, vídeo, soporte… Cada herramienta se prueba en una demo desechable y luego se instala en el cliente. El sitio existe en dos direcciones, con dos diseños: toolbox.alseqdev.cloud y el dominio de 6PoolStudio.",
    },
    note: {
      fr: "Réalisé avec 6PoolStudio. La vitrine ALSEQ DEV garde sa propre charte.",
      en: "Built with 6PoolStudio. The ALSEQ DEV showcase keeps its own visual identity.",
      "pt-br": "Feito com a 6PoolStudio. A vitrine ALSEQ DEV mantém a própria identidade visual.",
      es: "Hecho con 6PoolStudio. La vitrina ALSEQ DEV conserva su propia identidad visual.",
    },
    features: {
      fr: [
        "Catalogue d’outils avec pages de vente et guides",
        "Démos à la demande, isolées et temporaires",
        "Installation sur l’infrastructure du client",
        "Deux marques, un même produit technique",
      ],
      en: [
        "Tool catalog with sales pages and guides",
        "On-demand demos, isolated and temporary",
        "Install on the client’s infrastructure",
        "Two brands, one technical product",
      ],
      "pt-br": [
        "Catálogo de ferramentas com páginas de venda e guias",
        "Demos sob demanda, isoladas e temporárias",
        "Instalação na infraestrutura do cliente",
        "Duas marcas, o mesmo produto técnico",
      ],
      es: [
        "Catálogo de herramientas con páginas de venta y guías",
        "Demos bajo demanda, aisladas y temporales",
        "Instalación en la infraestructura del cliente",
        "Dos marcas, un mismo producto técnico",
      ],
    },
  },
];

export function findWork(id) {
  return works.find((work) => work.id === id) ?? null;
}

export function localized(value, localeId) {
  if (!value || typeof value !== "object") return typeof value === "string" ? value : "";
  if (Object.hasOwn(value, localeId)) return value[localeId];
  return value.fr ?? "";
}

export function listFor(work, key, localeId) {
  const value = localized(work?.[key], localeId);
  return Array.isArray(value) ? value : [];
}

export function worksByCategory(category) {
  if (!category || category === "all") return works;
  return works.filter((work) => work.category === category);
}

export function neighbours(id) {
  const index = works.findIndex((work) => work.id === id);
  if (index < 0) return { prev: null, next: null };
  const count = works.length;
  return {
    prev: works[(index - 1 + count) % count],
    next: works[(index + 1) % count],
  };
}

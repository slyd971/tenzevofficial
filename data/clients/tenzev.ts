import type { PressKitConfig } from "@/data/config";
import type { ClientConfig } from "@/data/clients/types";

const soundCloudUrl = "https://soundcloud.com/tenzev-798404097";
const soundCloudEmbedUrl =
  "https://w.soundcloud.com/player/?url=https%3A%2F%2Fsoundcloud.com%2Ftenzev-798404097&color=%237c3aed&auto_play=false&hide_related=false&show_comments=true&show_user=true&show_reposts=false&show_teaser=true&visual=false";
const spotifyEmbedUrl =
  "https://open.spotify.com/embed/artist/5Q3lvmE7z6fHSIv9bF2KJ6?utm_source=generator&si=1e92974845dc4917";
const spotifyUrl = "https://open.spotify.com/intl-fr/artist/5Q3lvmE7z6fHSIv9bF2KJ6";
const youtubeUrl = "https://www.youtube.com/@TenZev-dj";
const instagramUrl = "https://www.instagram.com/tenzev";
const linktreeUrl = "https://linktr.ee/TenZev";
const bookingEmail = "Madagency75@outlook.com";
const whatsappUrl = "https://wa.me/33611785224";

const heroImage = "/tenzev/photos/tenzev-hero.jpg";
const heroPosition = "62% 30%";
const heroPositionMobile = "50% 0%";
const heroImageMobile = "/tenzev/photos/tenzev-hero-mobile.jpg";
const heroTitleClass =
  "text-[5.4rem]! sm:text-[6.4rem]! md:text-[7.5rem]! lg:text-[9rem]! xl:text-[11rem]!";
const heroAccentClass =
  "whitespace-pre-line tracking-[0.08em]! text-[1.2rem]! leading-[1.05]! sm:text-[1.5rem]! md:text-[1.7rem]! xl:text-[2.1rem]!";

const heroCtas: PressKitConfig["heroVariants"]["impact"]["ctas"] = [
  { label: "Booker TENZEV", href: "#contact", variant: "primary" },
  {
    label: "Écouter TenZev",
    href: soundCloudUrl,
    variant: "secondary",
    external: true,
  },
];

const heroStats: PressKitConfig["heroVariants"]["impact"]["stats"] = [
  { value: "2010", label: "Champion de France Movida Corona" },
  { value: "4e", label: "Meilleur DJ européen" },
  { value: "11,1K", label: "Abonnés TikTok" },
  { value: "10+", label: "Années de scène" },
];

const tenzevPressKitFr: PressKitConfig = {
  metadata: {
    title: "TenZev Press Kit | DJ Melodic House, Progressive & Techno",
    description:
      "TenZev, DJ, producteur et remixeur basé à Toulouse : Melodic House, Progressive, Techno et Electro House. Champion de France Movida Corona, Nikki Beach, Caves du Roy, Network. Booking.",
  },
  ui: {
    openMenuLabel: "Ouvrir le menu",
    closeMenuLabel: "Fermer le menu",
    galleryViewLabel: "Voir",
    galleryDownloadLabel: "Télécharger",
    galleryCloseLabel: "Fermer la galerie",
    galleryPreviousLabel: "Image précédente",
    galleryNextLabel: "Image suivante",
  },
  artist: {
    name: "TenZev",
    stageLabel: "DJ • Producteur • Melodic House, Progressive & Techno",
    logo: {
      src: "/tenzev/logo/tenzev-logo-white.png",
      alt: "TenZev",
    },
  },
  navigation: {
    items: [
      { label: "À propos", href: "#about" },
      { label: "Références", href: "#clubs" },
      { label: "Galerie", href: "#gallery" },
      { label: "Vidéos", href: "#videos" },
      { label: "YouTube", href: "#youtube" },
      { label: "Son", href: "#sound" },
      { label: "Spotify", href: "#spotify" },
      { label: "Contact", href: "#contact" },
    ],
    cta: {
      label: "Booker TENZEV",
      href: "#contact",
      variant: "primary",
    },
  },
  heroSocials: [
    { label: "Instagram", href: instagramUrl, icon: "instagram", iconOnly: true },
    { label: "SoundCloud", href: soundCloudUrl, icon: "soundcloud", iconOnly: true },
    { label: "YouTube", href: youtubeUrl, icon: "youtube", iconOnly: true },
    { label: "Spotify", href: spotifyUrl, icon: "spotify", iconOnly: true },
  ],
  heroVariants: {
    impact: {
      eyebrow: "",
      title: "TENZEV",
      accent: "MELODIC HOUSE,\nPROGRESSIVE & TECHNO",
      layout: "showcase",
      fullScreen: true,
      hideDesktopRightFade: true,
      description: "",
      accentClassName: heroAccentClass,
      titleClassName: heroTitleClass,
      ctasClassName: "justify-center md:justify-start",
      image: {
        src: heroImage,
        alt: "Portrait de TenZev, capuche grise et casque autour du cou, sur fond noir",
        badge: "TenZev • Toulouse",
        caption: "L'univers mélodique qui fait voyager jusqu'au dernier drop",
        position: heroPosition,
        mobilePosition: heroPositionMobile,
        mobileSrc: heroImageMobile,
      },
      ctas: heroCtas,
      stats: heroStats,
    },
    interactive: {
      eyebrow: "",
      title: "TENZEV",
      accent: "MELODIC HOUSE,\nPROGRESSIVE & TECHNO",
      layout: "interactive",
      description: "",
      accentClassName: heroAccentClass,
      titleClassName: heroTitleClass,
      ctasClassName: "justify-center md:justify-start",
      image: {
        src: heroImage,
        alt: "Portrait de TenZev, capuche grise et casque autour du cou, sur fond noir",
        badge: "TenZev • Toulouse",
        caption: "Intense, passionné, créatif",
        position: heroPosition,
        mobilePosition: heroPositionMobile,
        mobileSrc: heroImageMobile,
      },
      ctas: heroCtas,
      stats: heroStats,
    },
    showcase: {
      eyebrow: "",
      title: "TENZEV",
      accent: "MELODIC HOUSE,\nPROGRESSIVE & TECHNO",
      layout: "showcase",
      contentClassName: "pt-[42vh]! text-center md:text-left md:pt-4! md:-translate-y-6 lg:pt-4! lg:-translate-y-10",
      description: "",
      accentClassName: heroAccentClass,
      titleClassName: heroTitleClass,
      ctasClassName: "justify-center md:justify-start",
      image: {
        src: heroImage,
        alt: "Portrait de TenZev, capuche grise et casque autour du cou, sur fond noir",
        badge: "TenZev • Toulouse",
        caption: "Basé à Toulouse, disponible partout en France et à l'international",
        position: heroPosition,
        mobilePosition: heroPositionMobile,
        mobileSrc: heroImageMobile,
      },
      ctas: heroCtas,
      stats: heroStats,
      footerNote: "Défiler pour explorer",
    },
  },
  about: {
    eyebrow: "À propos",
    title: "Un voyage mélodique,\njusqu'au dernier drop",
    signatureLabel: "Signature",
    signatureQuote:
      "Je transporte les gens et je les fais voyager dans mon univers, jusqu'à leur faire aimer un style qu'ils n'écoutaient jamais.",
    supportingText: "Intense, passionné, créatif.",
    collapsible: true,
    tags: [
      "Melodic House",
      "Progressive",
      "Techno",
      "Electro House",
      "House",
      "Remix",
    ],
    paragraphs: [
      "DJ, producteur et remixeur, TenZev (anciennement Matthieu Donelly) fait bouger les foules depuis plus de dix ans. Repéré par le DJ espagnol Wally Lopez, il remporte le titre de champion de France du concours Movida Corona, en partenariat avec Fun Radio et présenté par Dario, puis représente son pays à Berlin face aux 22 meilleurs DJs européens. Il y décroche la 4e place, qui lui ouvre une notoriété internationale. Il termine aussi 4e meilleur DJ français du concours Deejaylive.",
      "Côté clubbing, on le retrouve aux platines de lieux prestigieux : Les Planches (Deauville), Le Network (Lille), le Nikki Beach et Les Caves du Roy (Saint-Tropez), La Fabrick (Aix-en-Provence), puis à l'international à l'Asiana et au Private Club (Berlin), au Loft (Suède) et au Pink Elephant (New York). Il a partagé l'affiche de Wally Lopez, David Vendetta, Laurent Wolf et Fedde Le Grand.",
      "Après plus de dix ans de carrière, il se retire de la scène électro pour des raisons familiales. Il revient en 2025 en se réinventant dans un univers musical qui mise sur le voyage et l'émotion, à travers la Progressive, la Melodic House et la Techno : TenZev est né.",
      "Très actif depuis un an sur TikTok, il y a gagné la confiance et l'enthousiasme d'une communauté qui grandit chaque jour, au fil de ses lives et de ses publications. Une valeur sûre, qui s'impose par sa technique aux platines et une programmation envoûtante, percutante et explosive jusqu'au dernier drop.",
    ],
  },
  clubs: {
    eyebrow: "Références",
    title: "Clubs, festivals et scènes.",
    description:
      "Des clubs de la Côte d'Azur aux nuits de Berlin et de New York, un parcours construit sur plus de dix ans.",
    regions: [
      {
        title: "Clubs en France",
        icon: "map-pin",
        items: [
          "Studio 79 — Paris",
          "Les Caves du Roy — Saint-Tropez",
          "Nikki Beach — Saint-Tropez",
          "Les Planches — Deauville",
          "Le Network — Lille",
          "La Fabrick — Aix-en-Provence",
        ],
      },
      {
        title: "International",
        icon: "globe",
        items: [
          "L'Asiana — Berlin",
          "Private Club — Berlin",
          "Le Loft — Suède",
          "Pink Elephant — New York",
        ],
      },
      {
        title: "Concours et festivals",
        icon: "globe",
        items: [
          "Movida Corona — champion de France, 4e meilleur DJ européen (Berlin, 2010)",
          "Deejaylive — 4e meilleur DJ français (2010)",
          "Temple Beach Party — Saint-Cyprien",
          "Electro Beach — Port-Barcarès",
          "Soirées Entrevue — invité régulier",
          "Happy Voice So Beautiful — création et organisation",
        ],
      },
      {
        title: "Affiches partagées",
        icon: "globe",
        items: ["Wally Lopez", "David Vendetta", "Laurent Wolf", "Fedde Le Grand"],
      },
      {
        title: "Formats",
        icon: "globe",
        items: [
          "Clubs",
          "Soirées privées",
          "Festivals",
          "Radio / live stream",
          "Soirées institutionnelles et pro",
        ],
      },
    ],
  },
  sound: {
    eyebrow: "SoundCloud",
    title: "Les derniers remix et sets de TenZev",
    paragraphs: [
      "Melodic House, Progressive, Techno et Electro House : des sets pensés comme un voyage, qui montent en puissance jusqu'au dernier drop.",
      "Retrouvez les mixes de TenZev sur SoundCloud et ses clips sur YouTube.",
    ],
    cta: {
      label: "Écouter sur SoundCloud",
      href: soundCloudUrl,
      external: true,
    },
    embedTitle: "TenZev sur SoundCloud",
    embedUrl: soundCloudEmbedUrl,
  },
  videos: {
    eyebrow: "Vidéos",
    title: "Son univers en images.",
    description: "Teasers et extraits pour découvrir TenZev.",
    items: [
      {
        id: "tenzev-video-1",
        title: "Promo — all tracks",
        description: "Un aperçu des morceaux de TenZev.",
        src: "/tenzev/videos/promo-all-tracks.mp4",
        poster: "/tenzev/videos/promo-all-tracks-poster.jpg",
        aspect: "portrait",
      },
      {
        id: "tenzev-video-2",
        title: "Promo — clip",
        description: "Un extrait de l'univers visuel de TenZev.",
        src: "/tenzev/videos/promo-clip.mp4",
        poster: "/tenzev/videos/promo-clip-poster.jpg",
        aspect: "portrait",
      },
    ],
  },
  youtube: {
    mobileSlider: true,
    eyebrow: "YouTube",
    title: "TenZev sur YouTube.",
    description: "Les derniers remix et edits de TenZev.",
    items: [
      {
        id: "tenzev-youtube-1",
        source: "youtube",
        title: "TenZev — ReGen (edit mix)",
        description: "",
        embedUrl: "https://www.youtube.com/embed/JIP3lrUA7TI",
      },
      {
        id: "tenzev-youtube-2",
        source: "youtube",
        title: "TenZev — Abyss (edit mix)",
        description: "",
        embedUrl: "https://www.youtube.com/embed/7DdkVVDMq0k",
      },
      {
        id: "tenzev-youtube-3",
        source: "youtube",
        title: "TenZev — Collision (edit mix)",
        description: "",
        embedUrl: "https://www.youtube.com/embed/NQYrUbZYT38",
      },
    ],
    cta: {
      label: "Chaîne YouTube",
      href: youtubeUrl,
      external: true,
      variant: "secondary",
    },
  },
  spotify: {
    eyebrow: "Spotify",
    title: "TenZev sur Spotify",
    description: "Retrouvez les titres et remix de TenZev sur Spotify.",
    playlists: [
      {
        id: "tenzev-spotify-artist",
        title: "TenZev",
        embedUrl: spotifyEmbedUrl,
        height: 352,
      },
    ],
    badgeLabel: "Artiste",
    playerRight: true,
  },
  brands: {
    eyebrow: "Marques",
    title: "Marques et partenaires.",
    intro: "",
    supportingText: "",
    categories: [],
    itemLabel: "Marque",
    items: [],
    fit: {
      eyebrow: "",
      title: "",
      points: [],
    },
  },
  contact: {
    eyebrow: "Contact",
    title: "Booking et demandes.",
    description:
      "Pour une date en club, un festival, une soirée privée, une soirée institutionnelle ou un live stream : le booking de TenZev est géré par son manager, Krysten Halphen.",
    methods: [
      {
        label: "Email",
        value: bookingEmail,
        href: `mailto:${bookingEmail}`,
        icon: "mail",
      },
      {
        label: "WhatsApp",
        value: "+33 6 11 78 52 24",
        href: whatsappUrl,
        icon: "whatsapp",
        external: true,
      },
    ],
  },
  gallery: {
    eyebrow: "Galerie",
    title: "Galerie",
    description: "Portraits, scènes et souvenirs de TenZev.",
    homepageTitle: "Univers visuel",
    homepageCtaLabel: "Ouvrir la galerie",
    images: [
      { src: "/tenzev/photos/tenzev-01.jpg", alt: "Portrait de TenZev, capuche grise et casque autour du cou", size: "md:col-span-2", position: "50% 30%" },
      { src: "/tenzev/photos/tenzev-02.jpg", alt: "TenZev de dos, marchant la nuit sous des guirlandes lumineuses" },
      { src: "/tenzev/photos/tenzev-03.jpg", alt: "TenZev allongé sur une plage de galets noirs au coucher du soleil" },
      { src: "/tenzev/photos/tenzev-04.jpg", alt: "TenZev aux platines lors de la finale Movida Corona" },
      { src: "/tenzev/photos/tenzev-05.jpg", alt: "TenZev tenant le panneau de finaliste national Movida Corona" },
      { src: "/tenzev/photos/tenzev-06.jpg", alt: "TenZev en noir et blanc, penché sur les platines en club" },
      { src: "/tenzev/photos/tenzev-07.jpg", alt: "TenZev posant avec une platine Audiophony, en noir et blanc" },
      { src: "/tenzev/press/entrevue-la-soiree.jpg", alt: "Article du magazine Entrevue sur la soirée, avec Matthieu Donelly, champion de France", size: "md:col-span-2", previewOnly: false },
      { src: "/tenzev/press/entrevue-happy-voice.jpg", alt: "Article du magazine Entrevue sur la soirée Happy Voice So Beautiful", size: "md:col-span-2" },
    ],
  },
};

const tenzevBaseClient = {
  domain: "tenzevofficial.presskit.fr",
  vercelSubdomain: "tenzevofficial.vercel.app",
  name: "TenZev",
  city: "Toulouse",
  country: "France",
  heroImage,
  socials: {
    instagram: instagramUrl,
    soundCloud: soundCloudUrl,
    website: linktreeUrl,
  },
  contact: {
    email: bookingEmail,
    phone: "+33611785224",
    city: "Toulouse",
    country: "France",
  },
  testimonials: [],
  bookingEmail,
  defaultTheme: "violet",
  defaultVariant: "showcase",
  defaultFont: "club",
} satisfies Partial<ClientConfig>;

const tenzevKeywords = [
  "TenZev",
  "DJ Toulouse",
  "DJ Melodic House",
  "DJ Progressive House",
  "DJ Techno",
  "DJ Electro House",
  "champion de France Movida Corona",
  "booking DJ",
  "DJ producteur remixeur",
  "DJ press kit",
];

export const tenzevClient: ClientConfig = {
  ...tenzevBaseClient,
  slug: "tenzev",
  tagline: "DJ • Producteur • Melodic House, Progressive & Techno",
  category: "DJ Melodic House / Progressive / Techno",
  description:
    "DJ, producteur et remixeur toulousain, TenZev mixe Melodic House, Progressive, Techno et Electro House. Champion de France Movida Corona.",
  longBio: tenzevPressKitFr.about.paragraphs.join(" "),
  gallery: tenzevPressKitFr.gallery.images,
  services: [
    {
      title: "Clubs",
      description: "Sets melodic house, progressive et techno pour dancefloors en France et à l'international.",
    },
    {
      title: "Festivals et live streams",
      description: "Festivals, radio et live streams.",
    },
    {
      title: "Événements privés et pro",
      description: "Soirées privées, soirées institutionnelles et professionnelles.",
    },
  ],
  seo: {
    title: tenzevPressKitFr.metadata.title,
    description: tenzevPressKitFr.metadata.description,
    keywords: tenzevKeywords,
    ogImage: "/opengraph-image",
    favicon: "/tenzev/favicon/favicon.ico",
    canonical: "https://tenzevofficial.presskit.fr/",
  },
  pressKit: tenzevPressKitFr,
};

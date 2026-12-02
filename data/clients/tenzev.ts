import type { PressKitConfig } from "@/data/config";
import type { ClientConfig } from "@/data/clients/types";

const soundCloudUrl = "https://soundcloud.com/tenzev-798404097";
const soundCloudEmbedUrl =
  "https://w.soundcloud.com/player/?url=https%3A%2F%2Fsoundcloud.com%2Ftenzev-798404097&color=%237c3aed&auto_play=false&hide_related=false&show_comments=true&show_user=true&show_reposts=false&show_teaser=true&visual=false";
const youtubeUrl = "https://www.youtube.com/@TenZev-dj";
const instagramUrl = "https://www.instagram.com/tenzev";
const linktreeUrl = "https://linktr.ee/TenZev";
const bookingEmail = "Madagency75@outlook.com";
const whatsappUrl = "https://wa.me/33611785224";

const heroImage = "/tenzev/photos/tenzev-01.jpg";
const heroPosition = "50% 30%";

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
      { label: "Son", href: "#sound" },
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
      image: {
        src: heroImage,
        alt: "Portrait de TenZev, capuche grise et casque autour du cou, sur fond noir",
        badge: "TenZev • Toulouse",
        caption: "L'univers mélodique qui fait voyager jusqu'au dernier drop",
        position: heroPosition,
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
      image: {
        src: heroImage,
        alt: "Portrait de TenZev, capuche grise et casque autour du cou, sur fond noir",
        badge: "TenZev • Toulouse",
        caption: "Intense, passionné, créatif",
        position: heroPosition,
      },
      ctas: heroCtas,
      stats: heroStats,
    },
    showcase: {
      eyebrow: "",
      title: "TENZEV",
      accent: "MELODIC HOUSE,\nPROGRESSIVE & TECHNO",
      layout: "showcase",
      contentClassName: "pt-[42vh]! md:pt-16! lg:pt-32!",
      description: "",
      image: {
        src: heroImage,
        alt: "Portrait de TenZev, capuche grise et casque autour du cou, sur fond noir",
        badge: "TenZev • Toulouse",
        caption: "Basé à Toulouse, disponible partout en France et à l'international",
        position: heroPosition,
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
    eyebrow: "Son",
    title: "À l'écoute.",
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
  spotify: {
    eyebrow: "Spotify",
    title: "Spotify",
    description: "",
    playlists: [],
    badgeLabel: "Playlist",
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
      {
        label: "Instagram",
        value: "@tenzev",
        href: instagramUrl,
        icon: "instagram",
        external: true,
      },
      {
        label: "YouTube",
        value: "@TenZev-dj",
        href: youtubeUrl,
        icon: "youtube",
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

const heroCtasEn: PressKitConfig["heroVariants"]["impact"]["ctas"] = [
  { label: "Book TENZEV", href: "#contact", variant: "primary" },
  {
    label: "Listen to TenZev",
    href: soundCloudUrl,
    variant: "secondary",
    external: true,
  },
];

const heroStatsEn: PressKitConfig["heroVariants"]["impact"]["stats"] = [
  { value: "2010", label: "Movida Corona French champion" },
  { value: "4th", label: "Best DJ in Europe" },
  { value: "11.1K", label: "TikTok followers" },
  { value: "10+", label: "Years on stage" },
];

const heroImageAltEn = "Portrait of TenZev in a grey hoodie with headphones around his neck, on a black background";

const galleryAltEn: Record<string, string> = {
  "tenzev-01": "Portrait of TenZev in a grey hoodie with headphones around his neck",
  "tenzev-02": "TenZev seen from behind, walking at night under string lights",
  "tenzev-03": "TenZev lying on a black pebble beach at sunset",
  "tenzev-04": "TenZev at the decks during the Movida Corona final",
  "tenzev-05": "TenZev holding the Movida Corona national finalist sign",
  "tenzev-06": "Black and white shot of TenZev leaning over the decks in a club",
  "tenzev-07": "Black and white shot of TenZev posing with an Audiophony player",
  "entrevue-la-soiree": "Entrevue magazine feature on the party, with Matthieu Donelly, French champion",
  "entrevue-happy-voice": "Entrevue magazine feature on the Happy Voice So Beautiful party",
};

const tenzevPressKitEn: PressKitConfig = {
  ...tenzevPressKitFr,
  metadata: {
    title: "TenZev Press Kit | Melodic House, Progressive & Techno DJ",
    description:
      "TenZev, DJ, producer and remixer based in Toulouse: Melodic House, Progressive, Techno and Electro House. Movida Corona French champion, Nikki Beach, Caves du Roy, Network. Booking.",
  },
  ui: {
    openMenuLabel: "Open menu",
    closeMenuLabel: "Close menu",
    galleryViewLabel: "View",
    galleryDownloadLabel: "Download",
    galleryCloseLabel: "Close gallery",
    galleryPreviousLabel: "Previous image",
    galleryNextLabel: "Next image",
  },
  artist: {
    ...tenzevPressKitFr.artist,
    stageLabel: "DJ • Producer • Melodic House, Progressive & Techno",
  },
  navigation: {
    items: [
      { label: "About", href: "#about" },
      { label: "References", href: "#clubs" },
      { label: "Gallery", href: "#gallery" },
      { label: "Videos", href: "#videos" },
      { label: "Sound", href: "#sound" },
      { label: "Contact", href: "#contact" },
    ],
    cta: { label: "Book TENZEV", href: "#contact", variant: "primary" },
  },
  heroVariants: {
    impact: {
      ...tenzevPressKitFr.heroVariants.impact,
      image: {
        ...tenzevPressKitFr.heroVariants.impact.image,
        alt: heroImageAltEn,
        caption: "A melodic universe that takes you all the way to the last drop",
      },
      ctas: heroCtasEn,
      stats: heroStatsEn,
    },
    interactive: {
      ...tenzevPressKitFr.heroVariants.interactive,
      image: {
        ...tenzevPressKitFr.heroVariants.interactive.image,
        alt: heroImageAltEn,
        caption: "Intense, passionate, creative",
      },
      ctas: heroCtasEn,
      stats: heroStatsEn,
    },
    showcase: {
      ...tenzevPressKitFr.heroVariants.showcase,
      image: {
        ...tenzevPressKitFr.heroVariants.showcase.image,
        alt: heroImageAltEn,
        caption: "Based in Toulouse, available across France and abroad",
      },
      ctas: heroCtasEn,
      stats: heroStatsEn,
      footerNote: "Scroll to explore",
    },
  },
  about: {
    ...tenzevPressKitFr.about,
    eyebrow: "About",
    title: "A melodic journey,\nright to the last drop",
    signatureLabel: "Signature",
    signatureQuote:
      "I take people on a journey through my world, until they love a style they never listened to before.",
    supportingText: "Intense, passionate, creative.",
    paragraphs: [
      "DJ, producer and remixer, TenZev (formerly Matthieu Donelly) has been moving crowds for more than ten years. Spotted by Spanish DJ Wally Lopez, he won the French championship title at the Movida Corona contest, in partnership with Fun Radio and hosted by Dario, then represented France in Berlin against the 22 best DJs in Europe. He took 4th place there, which brought him international recognition. He also finished 4th best French DJ at the Deejaylive contest.",
      "On the club circuit, he has played prestigious venues: Les Planches (Deauville), Le Network (Lille), Nikki Beach and Les Caves du Roy (Saint-Tropez), La Fabrick (Aix-en-Provence), and abroad L'Asiana and Private Club (Berlin), Le Loft (Sweden) and Pink Elephant (New York). He has shared the bill with Wally Lopez, David Vendetta, Laurent Wolf and Fedde Le Grand.",
      "After more than ten years of career, he stepped away from the electro scene for family reasons. He returned in 2025, reinventing himself in a musical universe built on travel and emotion, through Progressive, Melodic House and Techno: TenZev was born.",
      "Very active on TikTok for the past year, he has won the trust and enthusiasm of a community that grows every day, through his lives and posts. A safe bet, who stands out through his technique on the decks and a spellbinding, punchy, explosive programming right to the last drop.",
    ],
  },
  clubs: {
    eyebrow: "References",
    title: "Clubs, festivals and stages.",
    description:
      "From the French Riviera to the nights of Berlin and New York, a path built over more than ten years.",
    regions: [
      {
        title: "Clubs in France",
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
          "Le Loft — Sweden",
          "Pink Elephant — New York",
        ],
      },
      {
        title: "Contests and festivals",
        icon: "globe",
        items: [
          "Movida Corona — French champion, 4th best DJ in Europe (Berlin, 2010)",
          "Deejaylive — 4th best French DJ (2010)",
          "Temple Beach Party — Saint-Cyprien",
          "Electro Beach — Port-Barcarès",
          "Entrevue parties — regular guest",
          "Happy Voice So Beautiful — created and organised",
        ],
      },
      {
        title: "Shared line-ups",
        icon: "globe",
        items: ["Wally Lopez", "David Vendetta", "Laurent Wolf", "Fedde Le Grand"],
      },
      {
        title: "Formats",
        icon: "globe",
        items: [
          "Clubs",
          "Private parties",
          "Festivals",
          "Radio / live stream",
          "Corporate and institutional events",
        ],
      },
    ],
  },
  sound: {
    ...tenzevPressKitFr.sound,
    eyebrow: "Sound",
    title: "Listen in.",
    paragraphs: [
      "Melodic House, Progressive, Techno and Electro House: sets designed as a journey, building up to the last drop.",
      "Find TenZev's mixes on SoundCloud and his clips on YouTube.",
    ],
    cta: {
      label: "Listen on SoundCloud",
      href: soundCloudUrl,
      external: true,
    },
    embedTitle: "TenZev on SoundCloud",
  },
  videos: {
    eyebrow: "Videos",
    title: "His world in images.",
    description: "Teasers and excerpts to discover TenZev.",
    items: [
      {
        id: "tenzev-video-1",
        title: "Promo — all tracks",
        description: "A preview of TenZev's tracks.",
        src: "/tenzev/videos/promo-all-tracks.mp4",
        poster: "/tenzev/videos/promo-all-tracks-poster.jpg",
        aspect: "portrait",
      },
      {
        id: "tenzev-video-2",
        title: "Promo — clip",
        description: "An excerpt of TenZev's visual world.",
        src: "/tenzev/videos/promo-clip.mp4",
        poster: "/tenzev/videos/promo-clip-poster.jpg",
        aspect: "portrait",
      },
    ],
  },
  brands: {
    ...tenzevPressKitFr.brands,
    eyebrow: "Brands",
    title: "Brands and partners.",
    itemLabel: "Brand",
  },
  contact: {
    ...tenzevPressKitFr.contact,
    eyebrow: "Contact",
    title: "Booking and enquiries.",
    description:
      "For a club date, a festival, a private party, a corporate event or a live stream: TenZev's booking is handled by his manager, Krysten Halphen.",
  },
  gallery: {
    ...tenzevPressKitFr.gallery,
    eyebrow: "Gallery",
    title: "Gallery",
    description: "Portraits, stages and memories of TenZev.",
    homepageTitle: "Visual universe",
    homepageCtaLabel: "Open the gallery",
    images: tenzevPressKitFr.gallery.images.map((image) => {
      const key = image.src.split("/").pop()?.replace(/\.[^.]+$/, "") ?? "";
      return { ...image, alt: galleryAltEn[key] ?? image.alt };
    }),
  },
  footer: {
    availabilityText:
      "Available for clubs, festivals, private events and corporate events.",
    navigationLabel: "Navigation",
    socialLabel: "Socials",
    bookingLabel: "Booking",
    languageLabel: "Language",
    fullGalleryLabel: "Full gallery",
    allVideosLabel: "All videos",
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

export const tenzevEnClient: ClientConfig = {
  ...tenzevBaseClient,
  slug: "tenzev-en",
  tagline: "DJ • Producer • Melodic House, Progressive & Techno",
  category: "Melodic House / Progressive / Techno DJ",
  description:
    "Toulouse-based DJ, producer and remixer, TenZev plays Melodic House, Progressive, Techno and Electro House. Movida Corona French champion.",
  longBio: tenzevPressKitEn.about.paragraphs.join(" "),
  gallery: tenzevPressKitEn.gallery.images,
  services: [
    {
      title: "Clubs",
      description: "Melodic house, progressive and techno sets for club dancefloors in France and abroad.",
    },
    {
      title: "Festivals and live streams",
      description: "Festival slots, radio and live stream sets.",
    },
    {
      title: "Private and corporate events",
      description: "Private parties and corporate or institutional events.",
    },
  ],
  seo: {
    title: tenzevPressKitEn.metadata.title,
    description: tenzevPressKitEn.metadata.description,
    keywords: tenzevKeywords,
    ogImage: "/opengraph-image",
    canonical: "https://tenzevofficial.presskit.fr/",
  },
  pressKit: tenzevPressKitEn,
  hideFromSwitcher: true,
  languageSwitch: [
    { label: "FR", href: "/", clientSlug: "tenzev" },
    { label: "EN", href: "/en", active: true },
  ],
};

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
    canonical: "https://tenzevofficial.presskit.fr/",
  },
  pressKit: tenzevPressKitFr,
  languageSwitch: [
    { label: "FR", href: "/", active: true },
    { label: "EN", href: "/en", clientSlug: "tenzev-en" },
  ],
};

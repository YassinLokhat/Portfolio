// Homepage copy, one entry per locale. Page-specific data (projects) comes from src/data.

export type Locale = 'en' | 'fr';

export const home = {
  en: {
    meta: {
      title: "Yassin Lokhat's Portfolio",
      description: 'Software engineer, part-time lecturer, ginger beer brewer and paper artist.',
      ogLocale: 'en_US',
      ogLocaleAlternate: 'fr_FR',
    },
    nav: {
      facets: 'Facets',
      projects: 'Projects',
      career: 'Career',
      contact: 'Contact',
      language: 'Language',
      skip: 'Skip to main content',
    },
    hero: {
      imageAlt: 'Yassin Lokhat in a suit, an origami rose on his lapel',
      location: 'Madagascar',
      roles: ['Technical Lead .NET', 'Part-time lecturer', 'Paper artist', 'Ginger beer brewer'],
      lede: 'I build software, teach, fold paper and brew ginger beer. Four workbenches, the same demand for precision.',
      discover: 'Discover my work →',
      contact: 'Get in touch',
    },
    facets: {
      title: 'Four workbenches',
      intro: 'Each facet has its own page, with a gallery and details.',
      items: [
        {
          label: 'Design & development',
          title: 'Over ten years building .NET tools that truly help.',
          text: 'Technical Lead at Astek Group: native desktop applications, process improvement and team mentoring. Technical reviewer for BPB Publications.',
          link: { href: 'development.html', label: 'See the projects →' },
          image: { src: 'images/details-background.jpg', alt: 'Yassin Lokhat at his workstation' },
        },
        {
          label: 'Teaching',
          title: 'Passing on what the job taught me.',
          text: 'Part-time computer science lecturer at the Higher Polytechnic Institute of Madagascar, where I earned my own master’s degree with honors.',
        },
        {
          label: 'Paper art & origami',
          title: 'From a 2 cm rose to a 1,268-piece peacock.',
          text: 'Dozens of models in every size and style, where creativity meets precision.',
          link: { href: 'origami.html', label: 'See the gallery →' },
          image: { src: 'images/origami/banner.jpg', alt: 'Origami rose held out towards the camera' },
        },
        {
          label: 'Ginger beer',
          title: 'The Minty Cat, handcrafted, with no preservatives.',
          text: 'A bold and refreshing handcrafted ginger beer, brewed in small batches with locally sourced ingredients.',
          link: { href: 'gingerbeer.html', label: 'Discover The Minty Cat →' },
          image: {
            src: 'images/gingerbeer/slides/gingerbeer-01.jpg',
            alt: 'A bottle of The Minty Cat ginger beer next to a filled glass',
          },
        },
      ],
    },
    teachingSnippet: { place: 'Location', since: 'Since', goal: 'Goal', goalValue: 'real-world practice' },
    projects: {
      title: 'Open-source projects',
      intro: 'Windows tools first built for my own use, then shared.',
      source: 'Source ↗',
      download: 'Download',
      details: 'Details →',
    },
    career: {
      title: 'Career',
      resume: { href: 'ressources/YassinHassanShamirLokhatResume.pdf', label: 'Download the full résumé (PDF) ↓' },
      items: [
        { time: '2026 → present', title: 'Part-time lecturer', text: 'Computer science, Higher Polytechnic Institute of Madagascar.' },
        { time: '2024 – 2025', title: 'Technical reviewer', text: 'BPB Publications: books on .NET 8 and C#.' },
        { time: '2023 → present', title: 'Technical Lead', text: 'Astek Group: native .NET desktop solutions, mentoring.' },
        { time: '2018 – 2022', title: 'Desktop & embedded developer', text: 'Consultant at Bolzano Mauritius Ltd for large international groups.' },
        { time: '2018', title: 'Master’s degree with honors', text: 'Electronics, operating systems and AI, Higher Polytechnic Institute of Madagascar.' },
        { time: '2010', title: 'International Olympiad in Informatics', text: 'Qualified at the national level for the IOI.' },
      ],
    },
    testimonials: { title: 'People I have worked with', label: 'Testimonials', from: 'Testimonial from' },
    contact: { title: 'A project, a question, an order?' },
  },
  fr: {
    meta: {
      title: 'Portfolio de Yassin Lokhat',
      description: 'Ingénieur logiciel, enseignant à temps partiel, brasseur de ginger beer et artiste origami.',
      ogLocale: 'fr_FR',
      ogLocaleAlternate: 'en_US',
    },
    nav: {
      facets: 'Facettes',
      projects: 'Projets',
      career: 'Parcours',
      contact: 'Contact',
      language: 'Langue',
      skip: 'Aller au contenu principal',
    },
    hero: {
      imageAlt: 'Yassin Lokhat en costume, une rose en origami à la boutonnière',
      location: 'Madagascar',
      roles: ['Technical Lead .NET', 'Chargé de cours', 'Artiste origami', 'Brasseur de ginger beer'],
      lede: "Je construis des logiciels, j'enseigne, je plie du papier et je brasse du ginger beer. Quatre établis, une même exigence de précision.",
      discover: 'Découvrir mon travail →',
      contact: 'Me contacter',
    },
    facets: {
      title: 'Quatre établis',
      intro: 'Chaque facette a sa page dédiée, avec galerie et détails.',
      items: [
        {
          label: 'Conception & développement',
          title: 'Plus de dix ans à construire des outils .NET qui servent vraiment.',
          text: "Technical Lead chez Astek Group : applications desktop natives, amélioration des processus, mentorat d'équipe. Relecteur technique pour BPB Publications.",
          link: { href: 'development.html', label: 'Voir les projets →' },
          image: { src: 'images/details-background.jpg', alt: 'Yassin Lokhat à son poste de travail' },
        },
        {
          label: 'Enseignement',
          title: "Transmettre ce que le métier m'a appris.",
          text: "Chargé de cours en informatique à l'Institut Supérieur Polytechnique de Madagascar, où j'ai moi-même obtenu mon master avec mention.",
        },
        {
          label: 'Art du papier & origami',
          title: "D'une rose de 2 cm à un paon de 1 268 pièces.",
          text: 'Des dizaines de modèles, de toutes tailles et de tous styles, où la créativité rencontre la précision.',
          link: { href: 'origami.html', label: 'Voir la galerie →' },
          image: { src: 'images/origami/banner.jpg', alt: "Rose en origami tendue vers l'objectif" },
        },
        {
          label: 'Ginger beer',
          title: 'The Minty Cat, brassé à la main, sans conservateur.',
          text: 'Un ginger beer artisanal, franc et rafraîchissant, préparé en petites séries avec des ingrédients choisis localement.',
          link: { href: 'gingerbeer.html', label: 'Découvrir The Minty Cat →' },
          image: {
            src: 'images/gingerbeer/slides/gingerbeer-01.jpg',
            alt: 'Bouteille de ginger beer The Minty Cat et un verre servi',
          },
        },
      ],
    },
    teachingSnippet: { place: 'Lieu', since: 'Depuis', goal: 'Objectif', goalValue: 'la pratique pro' },
    projects: {
      title: 'Projets open source',
      intro: "Outils Windows conçus d'abord pour mon propre usage, partagés ensuite.",
      source: 'Source ↗',
      download: 'Télécharger',
      details: 'Détails →',
    },
    career: {
      title: 'Parcours',
      resume: { href: 'ressources/YassinHassanShamirLokhatCV.pdf', label: 'Télécharger le CV complet (PDF) ↓' },
      items: [
        { time: "2026 → aujourd'hui", title: 'Chargé de cours', text: 'Informatique, Institut Supérieur Polytechnique de Madagascar.' },
        { time: '2024 – 2025', title: 'Relecteur technique', text: 'BPB Publications : ouvrages .NET 8 et C#.' },
        { time: "2023 → aujourd'hui", title: 'Technical Lead', text: 'Astek Group : solutions desktop .NET natives, mentorat.' },
        { time: '2018 – 2022', title: 'Développeur desktop & embarqué', text: 'Consultant chez Bolzano Mauritius Ltd pour de grands groupes internationaux.' },
        { time: '2018', title: 'Master avec mention', text: "Électronique, systèmes d'exploitation et IA, Institut Supérieur Polytechnique de Madagascar." },
        { time: '2010', title: "Olympiades internationales d'informatique", text: "Qualifié au niveau national pour l'IOI." },
      ],
    },
    testimonials: { title: 'Ils ont travaillé avec moi', label: 'Témoignages', from: 'Témoignage de' },
    contact: { title: 'Un projet, une question, une commande ?' },
  },
} as const;

// Testimonials are quoted in their original language, whatever the page locale.
export const testimonials = [
  {
    lang: 'fr',
    quote:
      "Yassin est un très bon atout, que ce soit au sein d'une équipe ou de manière autonome. Il possède de grandes capacités d'analyse et fait preuve de perspicacité dans son raisonnement. Je recommande vivement Yassin pour son expertise technique et ses qualités humaines.",
    author: 'Vincent Martin',
    role: 'Country Manager · Activeo Mauritius',
    href: 'https://www.linkedin.com/in/vincent-martin-05b3a483/',
  },
  {
    lang: 'en',
    quote:
      'I have worked with Yassin on 2 projects. His ability to adapt to new situations and his passion for the job are what have defined him on those projects.',
    author: 'Klein Houzin',
    role: 'Solutions Architect · Technical Project Manager',
    href: 'https://www.linkedin.com/in/kwakuklein/',
  },
  {
    lang: 'en',
    quote:
      'A very dedicated and talented developer. Takes up challenges and focus on good quality of the deliveries. Friendly, helpful and joyful person. Keyplayer for certain tasks if given the opportunity.',
    author: 'Kavish Khoodeeram',
    role: 'Senior Software Engineer · Astek Mauritius',
    href: 'https://www.linkedin.com/in/kavish-khoodeeram-38909ba9/',
  },
] as const;

export const contact = {
  email: 'contact@yassinlokhat.com',
  mailto: 'mailto:contact@yassinlokhat.com?cc=yassinlokhat@gmail.com',
  linkedin: 'https://www.linkedin.com/in/yassin-lokhat/',
  github: 'https://github.com/YassinLokhat',
  whatsapp: 'https://wa.me/261384727311',
} as const;

// Paper art & origami page. Strings ending in "Html" are rendered as HTML.

export const origami = {
  en: {
    meta: {
      title: "Yassin Lokhat's Portfolio - Paper art & Origami",
      description: 'Need original décor for an event? Browse my origami models.',
      pageName: 'Paper art & Origami — Yassin Lokhat',
      pageDescription: 'Origami models and paper art by Yassin Lokhat, from festival displays to custom décor.',
    },
    nav: { gallery: 'Gallery', highlight: 'Highlight', neko: 'Neko' },
    hero: {
      kicker: 'Paper folding · Festivals · Décor',
      title: 'Paper art & Origami',
      imageAlt: 'Origami rose held out towards the camera',
      lede: 'As a fan of Japanese culture, I fell in love with its language, festivals, history and arts. One of the arts I am particularly passionate about is origami and paper crafts in general.',
    },
    introHtml:
      'Origami, the traditional Japanese art of paper folding, turns a simple sheet of paper into intricate designs through a series of precise folds. This centuries-old practice, which dates back to the 17th century or earlier, relies on skillful folding to create animals, plants and complex geometric shapes. Modern origami also draws on mathematics and engineering, allowing highly sophisticated models. It is a meditative and artistic pursuit, and its principles have inspired solutions in education, therapy, robotics and space exploration.',
    gallery: {
      title: 'Some of my work',
      intro: 'As you can see in the following slides, years of practice have produced many models — some familiar, some unique.',
      label: 'Origami gallery',
    },
    highlights: {
      title: 'Highlights from selected displays',
      intro: 'Since 2014, I have taken part in many festivals and conventions, and I have made pieces for specific clients.',
      label: 'Highlights from selected displays',
    },
    neko: {
      title: 'A few words about Neko Club',
      logoAlt: 'Neko Club logo',
      paragraphs: [
        'As mentioned above, I am a fan of Japanese culture and I shared that passion with many friends. In 2014 we created a club called Neko (Japanese for cat) and took part in events, festivals and conventions. Besides origami, we also did cosplay and tabletop board games.',
        'The club was dissolved in 2018, but its spirit lives on through its members — in my case, through origami and paper art.',
      ],
    },
  },
  fr: {
    meta: {
      title: 'Portfolio de Yassin Lokhat — Art du papier & origami',
      description: "Besoin d'une décoration originale pour un événement ? Parcourez mes modèles d'origami.",
      pageName: 'Art du papier & origami — Yassin Lokhat',
      pageDescription: "Modèles d'origami et art du papier par Yassin Lokhat, des stands de festival à la décoration sur mesure.",
    },
    nav: { gallery: 'Galerie', highlight: 'Temps forts', neko: 'Neko' },
    hero: {
      kicker: 'Pliage · Festivals · Décoration',
      title: 'Art du papier & origami',
      imageAlt: "Rose en origami tendue vers l'objectif",
      lede: "Amateur de culture japonaise, je me suis pris de passion pour sa langue, ses festivals, son histoire et ses arts. Parmi ces arts, l'origami et le travail du papier occupent une place particulière.",
    },
    introHtml:
      "L'origami, art traditionnel japonais du pliage de papier, transforme une simple feuille en motifs complexes par une suite de plis précis. Cette pratique, qui remonte au XVII<sup>e</sup> siècle au moins, permet de créer des animaux, des plantes et des formes géométriques élaborées. L'origami contemporain s'appuie aussi sur les mathématiques et l'ingénierie, et ses principes ont inspiré des solutions en éducation, en thérapie, en robotique et dans l'exploration spatiale.",
    gallery: {
      title: 'Quelques-unes de mes réalisations',
      intro: 'Comme le montrent les diapositives suivantes, des années de pratique ont donné naissance à de nombreux modèles — certains familiers, d\'autres uniques.',
      label: 'Galerie origami',
    },
    highlights: {
      title: 'Temps forts de quelques expositions',
      intro: "Depuis 2014, j'ai participé à de nombreux festivals et conventions, et réalisé des pièces pour des clients spécifiques.",
      label: 'Temps forts de quelques expositions',
    },
    neko: {
      title: 'Quelques mots sur le Neko Club',
      logoAlt: 'Logo du Neko Club',
      paragraphs: [
        "Comme je l'ai déjà évoqué, je suis amateur de culture japonaise et j'ai partagé cette passion avec de nombreux amis. En 2014, nous avons créé un club appelé Neko (chat, en japonais) et participé à des événements, festivals et conventions. Outre l'origami, nous faisions aussi du cosplay et des jeux de société.",
        "Le club a été dissous en 2018, mais son esprit continue à travers ses membres — dans mon cas, à travers l'origami et l'art du papier.",
      ],
    },
  },
} as const;

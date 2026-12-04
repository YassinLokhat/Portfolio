// The Minty Cat (ginger beer) page. Strings ending in "Html" are rendered as HTML.

export const gingerbeer = {
  en: {
    meta: {
      title: "Yassin Lokhat's Portfolio - Ginger Beer Brewer",
      description: 'Discover my handcrafted local ginger beer, a bold and refreshing blend made with thoughtfully sourced ingredients.',
      pageName: 'The Minty Cat — Artisanal Ginger Beer',
      pageDescription: 'Handcrafted local ginger beer by Yassin Lokhat, brewed in Madagascar with four natural ingredients.',
    },
    nav: { versions: 'Product versions', process: 'Production process', arguments: 'Why choose us?', contact: 'Contact' },
    hero: {
      kicker: 'Artisanal Ginger Beer',
      title: 'The Minty Cat',
      tagline: '100% Natural • No Additives • Handcrafted',
      imageAlt: 'A bottle of The Minty Cat ginger beer next to a filled glass',
      order: 'Contact us',
    },
    story: {
      title: 'The Story Behind the Name',
      beforeHtml:
        'Our brand name "The Minty Cat" comes from a delightful pun in the Malagasy language. In Malagasy, ginger is called <span class="accent">"Sakamalao"</span> which can be cleverly split into two parts:',
      parts: [
        { word: 'Saka', meaning: 'Cat' },
        { word: 'Malao', meaning: 'Minty' },
      ],
      afterHtml:
        'Hence, <strong>The Minty Cat</strong> - a name that celebrates both our local heritage and the refreshing essence of our ginger beer.',
      logoAlt: 'The Minty Cat logo',
    },
    ingredients: {
      title: 'Pure & Natural Ingredients',
      paragraphsHtml: [
        'At The Minty Cat, we believe in keeping things simple and natural. Our ginger beer is brewed using only <strong>four pure ingredients</strong>: water, sugar, fresh ginger and lemon.',
        '<span class="accent">No colorants, no artificial sweeteners, and no preservatives</span>',
        'Every bottle is a testament to traditional brewing methods combined with our passion for authentic and refreshing taste.',
      ],
      galleryLabel: 'The Minty Cat product photos',
    },
    versions: {
      title: 'Two Distinct Versions',
      composition: 'Composition:',
      items: [
        {
          name: 'Classic Version',
          text: 'Mild and sweet, perfect for those who prefer a gentle introduction to ginger beer. Smooth and refreshing with a balanced ginger kick.',
          composition: [
            ['Water', '64%'],
            ['Sugar', '31%'],
            ['Ginger', '4%'],
            ['Lemon', '<1%'],
          ],
        },
        {
          name: 'Intense Version',
          text: 'Strong and less sweet, designed for ginger enthusiasts who crave that authentic and fiery ginger experience. Bold and invigorating.',
          composition: [
            ['Water', '77%'],
            ['Sugar', '15%'],
            ['Ginger', '7%'],
            ['Lemon', '<1%'],
          ],
        },
      ],
    },
    process: {
      title: 'Our Artisanal Process',
      steps: [
        { title: 'Fresh Ginger Selection', text: 'We carefully select the finest fresh ginger roots, ensuring optimal flavor and quality for each batch.' },
        { title: 'Traditional Brewing', text: 'Our time-honored brewing process extracts the perfect balance of ginger essence and natural flavors.' },
        { title: 'Quality Control', text: 'Every batch is tested and approved to meet our high standards of taste and purity before bottling.' },
        { title: 'Hand Bottling', text: 'Each bottle is carefully filled and sealed by hand, ensuring the freshest product reaches your table.' },
      ],
      photos: [
        { src: 'images/gingerbeer/slides/gingerbeer-01.webp', alt: 'The Minty Cat Classic and Intense bottles', caption: 'Classic and Intense bottles' },
        { src: 'images/gingerbeer/slides/gingerbeer-02.webp', alt: 'The Minty Cat bottle served with cake and strawberries', caption: 'At the table' },
        { src: 'images/gingerbeer/slides/gingerbeer-06.webp', alt: 'The Minty Cat ginger beer bottles', caption: 'Ready to share' },
      ],
      photosLabel: 'Production photos',
    },
    arguments: {
      title: 'Why Choose The Minty Cat?',
      intro: 'Experience the authentic taste of Madagascar with every sip',
      items: [
        { title: '100% Natural', text: 'Only four pure ingredients, no artificial additives' },
        { title: 'Handcrafted', text: 'Artisanal brewing process with attention to detail' },
        { title: 'Local Heritage', text: 'Celebrating Malagasy culture and traditions' },
        { title: 'Premium Quality', text: 'Fresh ingredients and rigorous quality control' },
      ],
    },
    contact: {
      title: 'Get in Touch',
      text: 'Ready to experience The Minty Cat? Contact us for orders and inquiries.',
      email: 'Email us',
    },
    footer: { by: 'The Minty Cat by', rights: 'All rights reserved.' },
  },
  fr: {
    meta: {
      title: 'Portfolio de Yassin Lokhat — Brasseur de ginger beer',
      description: "Découvrez ma ginger beer artisanale locale, un mélange franc et rafraîchissant à base d'ingrédients choisis avec soin.",
      pageName: 'The Minty Cat — Ginger beer artisanale',
      pageDescription: 'Ginger beer artisanale locale de Yassin Lokhat, brassée à Madagascar avec quatre ingrédients naturels.',
    },
    nav: { versions: 'Versions', process: 'Fabrication', arguments: 'Pourquoi nous choisir ?', contact: 'Contact' },
    hero: {
      kicker: 'Ginger beer artisanale',
      title: 'The Minty Cat',
      tagline: '100\u00a0% naturel • Sans additifs • Fait main',
      imageAlt: 'Bouteille de ginger beer The Minty Cat et un verre servi',
      order: 'Nous contacter',
    },
    story: {
      title: "L'histoire du nom",
      beforeHtml:
        'Notre marque « The Minty Cat » vient d\'un jeu de mots malgache. En malgache, le gingembre s\'appelle <span class="accent">« Sakamalao »</span>, que l\'on peut découper en deux parties :',
      parts: [
        { word: 'Saka', meaning: 'chat' },
        { word: 'Malao', meaning: 'mentholé' },
      ],
      afterHtml:
        "D'où <strong>The Minty Cat</strong> — un nom qui célèbre à la fois notre héritage local et le caractère rafraîchissant de notre ginger beer.",
      logoAlt: 'Logo The Minty Cat',
    },
    ingredients: {
      title: 'Des ingrédients purs et naturels',
      paragraphsHtml: [
        "Chez The Minty Cat, nous privilégions la simplicité et le naturel. Notre ginger beer n'est brassée qu'avec <strong>quatre ingrédients purs</strong> : de l'eau, du sucre, du gingembre frais et du citron.",
        '<span class="accent">Sans colorants, sans édulcorants artificiels et sans conservateurs</span>',
        'Chaque bouteille témoigne de méthodes de brassage traditionnelles, associées à notre goût pour une saveur authentique et rafraîchissante.',
      ],
      galleryLabel: 'Photos des produits The Minty Cat',
    },
    versions: {
      title: 'Deux versions distinctes',
      composition: 'Composition :',
      items: [
        {
          name: 'Classic',
          text: 'Douce et sucrée, idéale pour une première approche de la ginger beer. Souple et rafraîchissante, avec un gingembre bien équilibré.',
          composition: [
            ['Eau', '64\u00a0%'],
            ['Sucre', '31\u00a0%'],
            ['Gingembre', '4\u00a0%'],
            ['Citron', '<1\u00a0%'],
          ],
        },
        {
          name: 'Intense',
          text: 'Plus forte et moins sucrée, pour les amateurs de gingembre qui recherchent une expérience franche et pimentée. Audacieuse et tonique.',
          composition: [
            ['Eau', '77\u00a0%'],
            ['Sucre', '15\u00a0%'],
            ['Gingembre', '7\u00a0%'],
            ['Citron', '<1\u00a0%'],
          ],
        },
      ],
    },
    process: {
      title: 'Notre processus artisanal',
      steps: [
        { title: 'Sélection du gingembre frais', text: 'Nous choisissons avec soin les plus belles racines de gingembre frais, pour un goût et une qualité constants à chaque cuvée.' },
        { title: 'Brassage traditionnel', text: "Notre méthode de brassage, héritée de pratiques éprouvées, extrait l'équilibre juste entre l'essence du gingembre et les arômes naturels." },
        { title: 'Contrôle qualité', text: 'Chaque cuvée est testée et validée pour répondre à nos exigences de goût et de pureté avant la mise en bouteille.' },
        { title: 'Mise en bouteille à la main', text: "Chaque bouteille est remplie et scellée à la main, pour que le produit le plus frais arrive jusqu'à votre table." },
      ],
      photos: [
        { src: 'images/gingerbeer/slides/gingerbeer-01.webp', alt: 'Bouteilles Classic et Intense de The Minty Cat', caption: 'Bouteilles Classic et Intense' },
        { src: 'images/gingerbeer/slides/gingerbeer-02.webp', alt: 'Bouteille The Minty Cat servie avec un gâteau et des fraises', caption: 'À table' },
        { src: 'images/gingerbeer/slides/gingerbeer-06.webp', alt: 'Bouteilles de ginger beer The Minty Cat', caption: 'Prêtes à partager' },
      ],
      photosLabel: 'Photos de fabrication',
    },
    arguments: {
      title: 'Pourquoi choisir The Minty Cat ?',
      intro: 'Retrouvez le goût authentique de Madagascar à chaque gorgée',
      items: [
        { title: '100\u00a0% naturel', text: 'Seulement quatre ingrédients purs, sans additifs artificiels' },
        { title: 'Fait main', text: 'Un brassage artisanal, soigné dans le détail' },
        { title: 'Héritage local', text: 'Un hommage à la culture et aux traditions malgaches' },
        { title: 'Qualité premium', text: 'Des ingrédients frais et un contrôle qualité rigoureux' },
      ],
    },
    contact: {
      title: 'Nous contacter',
      text: 'Envie de goûter The Minty Cat ? Contactez-nous pour une commande ou une question.',
      email: 'Nous écrire',
    },
    footer: { by: 'The Minty Cat by', rights: 'Tous droits réservés.' },
  },
} as const;

export const mintyCatContact = {
  email: 'themintycat@yassinlokhat.com',
  mailto: 'mailto:themintycat@yassinlokhat.com?cc=yassinlokhat@gmail.com',
  whatsapp: 'https://wa.me/261384727311',
  facebook: 'https://www.facebook.com/share/1FSBQSkSaK/',
} as const;

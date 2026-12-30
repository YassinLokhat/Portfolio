// Interface text shared by every page.

export const ui = {
  en: {
    siteName: "Yassin Lokhat's Portfolio",
    home: '← Home',
    back: '← Back',
    language: 'Language',
    skip: 'Skip to main content',
    backToTop: 'Back to top',
    gallery: {
      close: 'Close',
      previous: 'Previous photo',
      next: 'Next photo',
      enlarge: 'Enlarge',
    },
    downloads: { before: 'Download the ', join: ' or ', after: '.' },
    source: { before: 'The source code is available on ', after: '.' },
  },
  fr: {
    siteName: 'Portfolio de Yassin Lokhat',
    home: '← Accueil',
    back: '← Retour',
    language: 'Langue',
    skip: 'Aller au contenu principal',
    backToTop: 'Retour en haut',
    gallery: {
      close: 'Fermer',
      previous: 'Photo précédente',
      next: 'Photo suivante',
      enlarge: 'Agrandir',
    },
    downloads: { before: 'Télécharger ', join: ' ou ', after: '.' },
    source: { before: 'Le code source est disponible sur ', after: '.' },
  },
} as const;

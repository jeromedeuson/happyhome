// Coordonnées affichées partout sur le site.
// Une seule source : changez ici, tout le site suit.
export const SITE = {
  nom: 'Happy Home Immo',
  url: 'https://happyhome.immo',
  promesse: 'Un souci immobilier ? J’ai quelqu’un pour ça.',

  // Le numéro de Jérôme (à vérifier avant la mise en ligne).
  telephone: '0476 29 23 73',
  telephoneLien: '+32476292373',
  email: 'jerome@happyhome.immo',

  adresse: {
    rue: '121 Chaussée de Nivelles',
    codePostal: '7181',
    commune: 'Arquennes',
    pays: 'Belgique',
  },
  // Lien Google Maps vers le bureau.
  carte: 'https://www.google.com/maps/search/?api=1&query=121+Chauss%C3%A9e+de+Nivelles+7181+Arquennes',

  // Portrait de Jérôme pour l'accueil (ex. '/images/jerome.jpg'), vide = emplacement réservé.
  portrait: '',

  // Page Google où laisser ou lire un avis (à compléter).
  avisGoogle: '',

  // Adresse où le formulaire « Rappelez-moi » est envoyé.
  // Par défaut : le petit script PHP fourni (public/rappel.php),
  // qui fonctionne chez la plupart des hébergeurs belges.
  formulaire: '/rappel.php',

  // À compléter avant la mise en ligne (voir mentions légales).
  ipi: 'à compléter',
  bce: 'à compléter',
};

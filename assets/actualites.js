/* ════════════════════════════════════════════════════════════════
   ACTUALITÉS DE SEANETIK — le seul fichier à modifier pour publier une nouvelle.

   POUR AJOUTER UNE NOUVELLE
   1. Copier le bloc MODÈLE ci-dessous et le coller EN HAUT de la liste (la plus récente en premier).
   2. Remplir les champs. Garder les guillemets droits '…' ; pour une apostrophe dans le texte, écrire \' (ex. : l\'équipe).
   3. Mettre la photo dans assets/images/actualites/ (format .webp ou .jpg, environ 1200 px de large).
   4. Publier : node publier.mjs refontes/<dossier> --message "Nouvelle : …" --push

   LES CHAMPS
   id        : un nom court, sans espace ni accent (sert d'adresse : actualites.html#id). Unique.
   date      : '2026-10-28' (jour connu) ou '2026-10' (mois seulement).
   etiquette : un mot. Utilisés jusqu'ici : 'Distinction', 'Projet', 'Événement', 'Presse', 'Réseau'. Possible : 'Équipe'.
   titre     : une phrase courte.
   resume    : une phrase, affichée dans l'aperçu de la page d'accueil.
   texte     : un ou plusieurs paragraphes, entre crochets, séparés par des virgules.
   image     : chemin de la photo, ou '' s'il n'y en a pas (l'étiquette s'affiche à la place).
   alt       : description de la photo pour les personnes aveugles (ce qu'on voit, pas le titre).
   credit    : facultatif. Nom du photographe ou de l'organisme, affiché « Photo : … » sous la photo (page Actualités).
               Toujours le mettre quand la photo n'est pas de nous (voir les métadonnées du fichier : champ « Auteur »).
   position  : facultatif. Cadrage si la photo est coupée au mauvais endroit, ex. '50% 20%' (horizontal, vertical).
   lien      : facultatif. { url: 'https://…', texte: 'Lire l\'article dans …' }, ou null.

   RÈGLES DE CONTENU DU SITE (voir 04_Site_Web/CLAUDE.md) : ne nommer aucun client sans son accord,
   aucune citation sans accord écrit, aucun montant non confirmé.

   MODÈLE (à copier) :
   {
     id: 'nom-court-2026',
     date: '2026-12-01',
     etiquette: 'Équipe',
     titre: 'Titre de la nouvelle',
     resume: 'Une phrase pour l\'aperçu.',
     texte: ['Premier paragraphe.', 'Deuxième paragraphe.'],
     image: 'assets/images/actualites/nom-de-la-photo.webp',
     alt: 'Ce que montre la photo.',
     lien: null,
   },
   ════════════════════════════════════════════════════════════════ */

window.ACTUALITES = [
  {
    // Source : PMC860/Mega-Genial/02 - Invitations (dates, heures, lieu). Demande de Jérémie, 2026-11-24.
    id: 'expo-megageniale-2026',
    date: '2026-11-24',
    etiquette: 'Événement',
    titre: 'Venez voir notre robot à l\'Expo MégaGÉNIALE',
    resume: 'Les 27 et 28 novembre, notre robot vous attend à notre kiosque, à l\'Université de Sherbrooke. Entrée gratuite.',
    texte: [
      'Les 27 et 28 novembre 2026, Seanetik tient un kiosque à l\'Expo MégaGÉNIALE, la plus grande exposition de génie universitaire au Canada.',
      'Venez voir notre robot de près, sur sa remorque, et parler avec l\'équipe.',
      'Vendredi 27 novembre, de 8 h 30 à 20 h 30, et samedi 28 novembre, de 8 h 30 à 15 h 30. Stade intérieur du Centre sportif de l\'Université de Sherbrooke, 2500, boulevard de l\'Université, à Sherbrooke. Entrée gratuite.',
    ],
    image: 'assets/images/solution/remorque.webp',
    alt: 'La remorque Seanetik sur un quai, avec tout l\'équipement de nettoyage.',
    lien: null,
  },
  {
    // Gala le 12 nov. 2026 (dossier de la Médiathèque 2026-11-12_Gala Grands Prix d'excellence en environnement (FEE)) ;
    // le 20 sept. était la date où la candidature a été retenue. Photo : 20261112-6H7A0330 (auteur : Frederic Gosselin, selon
    // les métadonnées), sans retouche : Jérémie a choisi de ne pas flouter l'écran du jury (2026-11-25).
    id: 'prix-distinction-2026',
    date: '2026-11-12',
    etiquette: 'Distinction',
    titre: 'Prix Distinction au Gala des prix d\'excellence en environnement',
    resume: 'Au 32e Gala des prix d\'excellence en environnement de la Fondation estrienne en environnement, Seanetik reçoit le prix Distinction.',
    texte: [
      'Le 12 novembre 2026, au 32e Gala des prix d\'excellence en environnement de la Fondation estrienne en environnement, Seanetik a reçu le prix Distinction.',
    ],
    image: 'assets/images/prix/prix_fee_2026.webp',
    alt: 'Un membre de l\'équipe Seanetik, le prix Distinction en main, sur la scène du gala, entre deux autres personnes.',
    credit: 'Frederic Gosselin',
    position: '50% 25%',
    lien: null,
  },
  {
    // Source : publication LinkedIn de l'ADRIQ du 4 nov. 2026 (veille-mentions.md). Nombre de finalistes volontairement omis (11 ou 10 selon la source).
    id: 'adriq-startup-du-futur-2026',
    date: '2026-11-04',
    etiquette: 'Distinction',
    titre: 'Finaliste du Prix La startup du futur de l\'ADRIQ',
    resume: 'Le 26 novembre, nous présentons Seanetik à un jury jeunesse, au Gala des Prix Innovation, à Montréal.',
    texte: [
      'Seanetik est finaliste de la première édition du Prix La startup du futur de l\'ADRIQ.',
      'Le 26 novembre 2026, l\'équipe présente son projet à un jury jeunesse, au Gala des Prix Innovation, au Palais des congrès de Montréal.',
    ],
    image: '',
    alt: '',
    lien: null,
  },
  {
    id: 'bourses-peladeau-2026',
    date: '2026-10-28',
    etiquette: 'Distinction',
    titre: 'Seanetik, lauréate des Bourses Pierre-Péladeau',
    resume: 'Seanetik fait partie des cinq lauréats de la 28e édition, choisis parmi quinze finalistes.',
    texte: [
      'Seanetik fait partie des cinq lauréats de la 28e édition des Bourses Pierre-Péladeau, choisis parmi quinze finalistes. Cette édition a reçu un nombre record de candidatures.',
    ],
    image: 'assets/images/prix/prix_peladeau_2026.webp',
    alt: 'Trois cofondateurs de Seanetik, avec le trophée et l\'enveloppe de la bourse, sur scène avec Pierre Karl Péladeau devant l\'affiche des Bourses Pierre-Péladeau.',
    lien: null,
  },
  {
    // Source : veille-mentions.md (Journal de Montréal, 26 oct. 2026). Article non relu par Claude (site inaccessible) : le relire avant de publier.
    id: 'palmares-journal-de-montreal-2026',
    date: '2026-10-26',
    etiquette: 'Presse',
    titre: 'Seanetik au Palmarès 2026 du Journal de Montréal',
    resume: 'Le Journal de Montréal présente les quinze finalistes des Bourses Pierre-Péladeau, dont Seanetik.',
    texte: [
      'Le Journal de Montréal a publié son Palmarès 2026, « 15 jeunes entreprises qui brillent par leur audace ». Il présente les quinze finalistes des Bourses Pierre-Péladeau, dont Seanetik.',
    ],
    image: 'assets/images/equipe/equipe_fondatrice_peladeau_1200.webp',
    alt: 'Trois membres de l\'équipe fondatrice de Seanetik, debout devant une fenêtre qui donne sur Montréal.',
    lien: { url: 'https://www.journaldemontreal.com/2026/10/26/palmares-2026--15-jeunes-entreprises-qui-brillent-par-leur-audace', texte: 'Lire le palmarès dans le Journal de Montréal' },
  },
  {
    id: 'essais-coques-2026',
    date: '2026-10',
    etiquette: 'Projet',
    titre: 'Premiers essais de notre robot sur de vraies coques',
    resume: 'Notre robot tient sur la coque et nettoie de vraies biosalissures.',
    texte: [
      'En octobre 2026, notre robot a fait ses premiers essais sur la coque de vrais navires. Il tient sur la coque et nettoie de vraies biosalissures.',
      'Prochaine étape : sa mise en service, visée pour la saison 2027.',
    ],
    image: 'assets/images/progres/essai-grue.webp',
    alt: 'Vue de drone : le robot Seanetik suspendu à la grue, contre la coque d\'un navire.',
    lien: null,
  },
  {
    // Source : actualites.md (7 oct. 2026) et bilan de l'ACET (veille-mentions.md).
    // Photo : Médiathèque/01 - Brut/2026-10-07_InnovACET/IMG_5561.JPEG (auteur : Jean-Michel Naud, selon les métadonnées).
    id: 'innovacet-2026',
    date: '2026-10-07',
    etiquette: 'Réseau',
    titre: 'Seanetik à la vitrine technologique InnovAcet',
    resume: 'Seanetik faisait partie des six jeunes entreprises présentées par l\'ACET, devant près de 240 personnes.',
    texte: [
      'Le 7 octobre 2026, Seanetik faisait partie des six jeunes entreprises accompagnées par l\'ACET présentées à la vitrine technologique d\'InnovAcet, à Orford Musique, devant près de 240 personnes.',
    ],
    image: 'assets/images/actualites/innovacet-2026.webp',
    alt: 'Deux membres de l\'équipe Seanetik, en polo noir, devant leur kiosque et la bannière de Seanetik, à la vitrine InnovAcet.',
    credit: 'Jean-Michel Naud',
    lien: null,
  },
  {
    // Photo : article de l'UdeS du 7 oct. 2026 (« La relève de l'UdeS rayonne au gala Forces AVENIR 2026 »), créditée « Photo : Fournie ».
    id: 'forces-avenir-2026',
    date: '2026-10-06',
    etiquette: 'Distinction',
    titre: 'Trophée AVENIR en sciences et technologies',
    resume: 'Au gala Forces AVENIR, Seanetik remporte le trophée de la catégorie Sciences et technologies.',
    texte: [
      'Au gala Forces AVENIR du 6 octobre 2026, Seanetik a remporté le trophée AVENIR dans la catégorie Sciences et technologies, ainsi que le prix Forces AVENIR+.',
    ],
    image: 'assets/images/prix/prix_forces_avenir_2026.webp',
    alt: 'Cinq membres de l\'équipe Seanetik avec le trophée AVENIR, aux côtés de Mathieu Plante, de CGI, devant l\'affiche Forces AVENIR.',
    credit: 'Forces AVENIR',
    lien: null,
  },
  {
    id: 'robot-integre-2026',
    date: '2026-08-07',
    etiquette: 'Projet',
    titre: 'Notre robot est intégré',
    resume: 'Nettoyage, électronique, capture et filtration, réunis et testés ensemble pour la première fois.',
    texte: [
      'Le 7 août 2026, nous avons réuni pour la première fois tous les systèmes du robot : nettoyage, électronique, capture et filtration. Ils ont été testés ensemble dans notre bassin d\'essai.',
    ],
    image: 'assets/images/progres/integration-equipe.webp',
    alt: 'L\'équipe Seanetik pose avec le robot suspendu à la grue, au-dessus d\'un bassin d\'essai.',
    lien: null,
  },
  {
    id: 'expo-entrepreneuriale-2026',
    date: '2026-05',
    etiquette: 'Distinction',
    titre: 'Premier prix à l\'Expo Entrepreneuriale',
    resume: 'Seanetik remporte le premier prix de l\'Expo Entrepreneuriale 2026.',
    texte: [
      'Seanetik a remporté le premier prix de l\'Expo Entrepreneuriale 2026.',
    ],
    image: 'assets/images/prix/prix_expo_entrepreneuriale_2026.webp',
    alt: 'Maxime Leblanc, de Seanetik, reçoit le premier prix de l\'Expo Entrepreneuriale 2026.',
    lien: null,
  },
];

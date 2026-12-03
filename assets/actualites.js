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
    // Sources : Createk - Parcours EST/journal.md (qualification le 29 nov., finale le 1er déc. au Théâtre Granada ;
    // finale 2024 : Médiathèque/01 - Brut/2024-12-03_Sherbrooke_Createk-Finale) et parcoursest.ca/concours-createk
    // (lu le 2026-12-03 : catégories Relève, Invention et Recherche ; critères). Jérémie a écrit « catégorie innovation » :
    // le concours n'a pas de catégorie Innovation et notre inscription était en Invention. Aucun montant (règle du site).
    // Photo : Médiathèque/01 - Brut/2026-12-01_Concours_Créatek/IMG_5810.JPEG (iPhone de l'équipe).
    id: 'concours-createk-2026',
    date: '2026-12-01',
    etiquette: 'Distinction',
    titre: 'Seanetik remporte la catégorie Invention du Concours Createk',
    resume: 'À la finale du 1er décembre, à Sherbrooke, Seanetik remporte la catégorie Invention du Concours Createk Famille J.R. André Bombardier.',
    texte: [
      'Le 1er décembre 2026, à la finale du Concours Createk Famille J.R. André Bombardier, au Théâtre Granada de Sherbrooke, Seanetik a remporté la catégorie Invention.',
      'Organisé par Parcours EST, ce concours célèbre l\'innovation de la communauté entrepreneuriale de l\'Université de Sherbrooke. Les jurys évaluent l\'innovation technologique, la maturité du projet, son potentiel d\'affaires, son impact et la qualité de la présentation.',
      'L\'équipe s\'est qualifiée le 29 novembre, avant de l\'emporter en finale. Seanetik avait déjà atteint la finale de ce concours en 2024.',
    ],
    image: 'assets/images/prix/prix_createk_2026.webp',
    alt: 'Trois cofondateurs de Seanetik tiennent le trophée du Concours Createk, devant l\'affiche de Parcours EST.',
    position: '50% 35%',
    lien: { url: 'https://parcoursest.ca/concours-createk/', texte: 'En savoir plus sur le Concours Createk' },
  },
  {
    // Source : PMC860/Mega-Genial/02 - Invitations (dates, lieu, « la plus grande exposition de génie universitaire au Canada »).
    // Remplace l'invitation du 24 nov. 2026 (même id, même adresse). Photo : Médiathèque/01 - Brut/2026-11-28_MegaGENIAL/IMG_5795.JPEG
    // (iPhone de l'équipe). Vue de drone du kiosque (DJI_20261128082746_0078_D.JPG) gardée en réserve.
    id: 'expo-megageniale-2026',
    date: '2026-11-28',
    etiquette: 'Événement',
    titre: 'Notre robot à l\'Expo MégaGÉNIALE',
    resume: 'Les 27 et 28 novembre, le public a vu notre robot de près et parlé avec l\'équipe, à l\'Université de Sherbrooke.',
    texte: [
      'Les 27 et 28 novembre 2026, Seanetik tenait un kiosque à l\'Expo MégaGÉNIALE, la plus grande exposition de génie universitaire au Canada, au stade intérieur du Centre sportif de l\'Université de Sherbrooke.',
      'Les visiteurs ont vu de près notre robot et l\'unité mobile qui le déploie, sur sa remorque, et ont pu poser leurs questions à l\'équipe.',
    ],
    image: 'assets/images/actualites/expo-megageniale-2026.webp',
    alt: 'Huit membres de l\'équipe Seanetik, en t-shirt marine, posent devant le robot à leur kiosque de l\'Expo MégaGÉNIALE.',
    lien: null,
  },
  {
    // Sources : monteregieeconomique.com, appel « Prix Startup du futur 2026 » (lu le 2026-12-03 : 1re édition, jury jeunesse
    // d'élèves du secondaire et du collégial, plus de 600 acteurs au gala) et publication LinkedIn de l'ADRIQ du 4 nov. 2026
    // (nom « La startup du futur », Palais des congrès). Remplace l'annonce de finaliste (même id). Nombre de finalistes omis
    // (10 ou 11 selon la source). Photo : 2026-11-26_Gala_de_l'ADRIQ/IMG_5793.JPG, signée Normand Huberdeau (filigrane).
    // Récrit le 2026-12-03 pour faire sentir l'ampleur du gala (demande de Jérémie). Faits ajoutés : 36e gala (adriq.com),
    // ADRIQ fondée en 1978 et réseau de plus de 8 600 acteurs (rapport de réalisations 2025 de l'ADRIQ).
    id: 'adriq-startup-du-futur-2026',
    date: '2026-11-26',
    etiquette: 'Distinction',
    titre: 'Seanetik remporte le Prix La startup du futur au Gala des Prix Innovation de l\'ADRIQ',
    resume: 'Devant plus de 600 acteurs de l\'innovation réunis à Montréal, Seanetik reçoit la toute première édition du Prix La startup du futur de l\'ADRIQ.',
    texte: [
      'Le 26 novembre 2026, le milieu québécois de l\'innovation avait rendez-vous au Palais des congrès de Montréal pour le 36e Gala des Prix Innovation de l\'ADRIQ, devant une salle de plus de 600 personnes. Ce soir-là, l\'ADRIQ récompensait les entreprises et les organisations qui ont marqué l\'innovation au Québec. Seanetik est montée sur la même scène pour recevoir la toute première édition du Prix La startup du futur.',
      'Fondée en 1978, l\'ADRIQ (Association pour le développement de la recherche et de l\'innovation du Québec) rassemble un réseau de plus de 8 600 acteurs de l\'innovation au Québec.',
    ],
    image: 'assets/images/prix/prix_adriq_startup_futur_2026.webp',
    alt: 'Deux membres de l\'équipe Seanetik tiennent le trophée du Prix La startup du futur, entourés de huit personnes, sur le tapis rouge du Gala des Prix Innovation.',
    credit: 'Normand Huberdeau, Groupe NH Photographies',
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

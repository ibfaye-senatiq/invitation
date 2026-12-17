/* =============================================================
   INVITATION — TOUT SE PERSONNALISE ICI
   Ce fichier est le seul à modifier pour adapter l'invitation.
   Aucune connaissance technique n'est nécessaire : remplacez les
   textes entre guillemets, puis enregistrez.
   ============================================================= */
window.INVITATION = {
  /* ---------- Les mariés ---------- */
  prenoms: { a: 'Mouhamed Fadel', b: 'Fatou Binetou' },
  // Initiales utilisées dans le monogramme, le sceau et les enveloppes.
  initiales: { a: 'F', b: 'F' },

  /* ---------- La date ---------- */
  // Date et heure exactes du début, heure de Dakar (GMT). Format AAAA-MM-JJTHH:MM:SSZ
  unionLe: '2027-01-07T16:00:00Z',
  dateLongue: 'Jeudi 7 janvier 2027',
  dateCourte: '7 · 1 · 2027',
  heure: 'À partir de 16h',

  /* ---------- Le lieu ---------- */
  lieu: {
    nom: 'Yoff',
    detail: 'Dakar · Sénégal',
    // Coordonnées GPS : clic droit sur Google Maps → copier les coordonnées.
    coordonnees: { lat: 14.748910, lng: -17.484850 },
  },

  /* ---------- Les textes ---------- */
  textes: {
    familles: 'Avec la bénédiction de leurs familles',
    surTitreAccueil: 'Une belle histoire commence…',
    sousTitreAccueil: 'ont la joie de vous inviter<br>à leur union',
    intro: [
      'Après un chemin guidé par la foi, le respect et l’amour, nous avons choisi de nous unir devant Allah et nos proches.',
      'Nous serions honorés de votre présence pour partager ce moment précieux avec nous.',
    ],
    rsvp: 'Merci de nous confirmer votre présence<br>afin que nous puissions vous accueillir au mieux.',
    remerciement: 'Merci de faire partie de notre histoire<br>et de nous accompagner par vos prières.',
    auRevoir: 'À très bientôt',
    contact: 'Une question ? Écrivez-nous',
    cloture: [
      'Tout a commencé par une belle rencontre.',
      'Aujourd’hui, c’est pour la vie.',
    ],
  },

  /* ---------- Album « Notre mariage » ----------
     Ajoutez vos photos du jour J ici (ex. "assets/photo15.jpeg").
     Laissez vide pour afficher le message « Les photos arrivent bientôt. » */
  album: {
    titre: 'Notre mariage',
    messageVide: 'Les photos arrivent bientôt.',
    photos: [],
  },

  /* ---------- Timeline « Notre histoire » ---------- */
  histoire: [
    {
      titre: 'Le Puzzle de nos vie',
      texte:
        'Tout a commencé simplement, comme les plus belles histoires : un regard, un sourire, et cette douce impression que quelque chose d’unique venait de naître.',
      photo: 'assets/photo1.jpeg',
    },
    {
      titre: 'Le déclic',
      texte:
        'De fil en aiguille, les discussions sont devenues des évidences, les instants partagés des repères. Entre respect, rires et confiance, nos cœurs se sont choisis.',
      photo: 'assets/photo01.jpeg',
    },
    {
      titre: 'L’évidence',
      texte:
        'Guidés par la foi et soutenus par l’amour de nos familles, nous avons appris à avancer main dans la main, avec patience, tendresse et sérénité.',
      photo: 'assets/photo02-1.jpeg',
    },
    {
      titre: 'Pour la vie',
      texte:
        'Aujourd’hui, nous ouvrons ensemble le plus beau des chapitres. Nous avons hâte de célébrer cette union devant Allah et entourés de ceux qui nous sont chers.',
      photo: 'assets/photo04.jpeg',
    },
  ],

  /* ---------- Interlude poétique ---------- */
  interlude: [
    'Il était une fois deux cœurs guidés par la grâce.',
    'Un chemin tracé avec patience, douceur et sincérité.',
    'Des sourires échangés, des prières partagées en silence.',
    'Puis cette certitude paisible que l’avenir s’écrirait à deux.',
    'Désormais, chaque jour est une promesse : celle de marcher ensemble.',
  ],

  /* ---------- Bénédiction & hashtags ---------- */
  benediction: {
    titre: 'Pour nous deux',
    lignes: [
      'Que notre maison soit un refuge de paix et de douceur,',
      'que la patience et la tendresse éclairent chacun de nos pas,',
      'que la baraka accompagne nos rires comme nos silences,',
      'et que notre amour grandisse au fil des années :',
    ],
    signature: 'Yalna Seuy Bi Barkél.',
    hashtags: ['#Mouhamed FadelEtFatouBinetou', '#7Janvier2027'],
  },

  /* ---------- Le programme ----------
     icones disponibles : accueil · alliances · diner · lune · priere · photo · musique */
  programme: {
    jour: 'Jeudi 7 janvier 2027',
    etapes: [
      { heure: '16h00', libelle: 'Accueil & mise en place', icone: 'accueil' },
      { heure: '17h15', libelle: 'Takk', icone: 'alliances' },
      { heure: '19h30', libelle: 'Le dîner', icone: 'diner' },
      { heure: '21h00', libelle: 'Fin de la cérémonie', icone: 'lune' },
    ],
  },

  /* ---------- Galerie « Nous deux » ---------- */
  galerie: [
    { src: 'assets/diop_couple.jpeg', alt: 'Mouhamed Fadel et Fatou Binetou — portrait 1' },
    { src: 'assets/photo5.jpeg', alt: 'Mouhamed Fadel et Fatou Binetou — portrait 2' },
    { src: 'assets/photo6.jpeg', alt: 'Mouhamed Fadel et Fatou Binetou — portrait 3' },
    { src: 'assets/photo7.jpeg', alt: 'Mouhamed Fadel et Fatou Binetou — portrait 4' },
    { src: 'assets/photo8.jpeg', alt: 'Mouhamed Fadel et Fatou Binetou — portrait 5' },
    { src: 'assets/photo9.jpeg', alt: 'Mouhamed Fadel et Fatou Binetou — portrait 6' },
    { src: 'assets/photo10.jpeg', alt: 'Mouhamed Fadel et Fatou Binetou — portrait 7' },
    { src: 'assets/photo11.jpeg', alt: 'Mouhamed Fadel et Fatou Binetou — portrait 8' },
    { src: 'assets/photo12.jpeg', alt: 'Mouhamed Fadel et Fatou Binetou — portrait 9' },
    { src: 'assets/photo13.jpeg', alt: 'Mouhamed Fadel et Fatou Binetou — portrait 10' },
  ],

  /* ---------- Livre d'or « Vos mots pour nous » ----------
     Les nouveaux messages publiés sur le site sont enregistrés localement
     dans le navigateur (ou envoyés vers endpoint si configuré). */
  livreDor: {
    endpoint: '',
    messages: [
      {
        nom: 'La famille',
        message:
          'Qu’Allah bénisse votre union, protège votre foyer et remplisse vos vies de paix, de tendresse et de baraka.',
      },
      {
        nom: 'Un proche',
        message:
          'Tellement heureux de célébrer ce grand jour avec vous. Que votre amour demeure une source de sérénité et de lumière.',
      },
      {
        nom: 'Vos amis',
        message:
          'Yalna Seuy Bi Barkél ! Nous avons hâte de vous retrouver à la Maison Madera pour partager cette immense joie.',
      },
    ],
  },

  /* ---------- Capsule temporelle « Un message pour plus tard » ---------- */
  capsule: [
    {
      nom: 'La famille',
      message:
        'Dans un an, dans dix ans, souvenez-vous toujours de la douceur de ce jour et de toutes les prières qui vous entourent.',
    },
    {
      nom: 'Vos témoins',
      message:
        'Gardez toujours cette complicité, ce rire et ce respect mutuel qui font toute la beauté de votre couple.',
    },
    {
      nom: 'Un ami cher',
      message:
        'Que chaque anniversaire de mariage vous trouve encore plus unis, plus sereins et plus heureux qu’au premier jour.',
    },
  ],

  /* ---------- Le verset ---------- */
  verset: {
    arabe:
      'وَمِنْ آيَاتِهِ أَنْ خَلَقَ لَكُم مِّنْ أَنفُسِكُمْ أَزْوَاجًا لِّتَسْكُنُوا إِلَيْهَا وَجَعَلَ بَيْنَكُم مَّوَدَّةً وَرَحْمَةً',
    francais:
      '« Et parmi Ses signes, Il a créé de vous, pour vous, des épouses afin que vous trouviez auprès d’elles la tranquillité, et Il a mis entre vous de l’amour et de la miséricorde. »',
    reference: 'Sourate Ar-Rûm (30), verset 21',
  },

  /* ---------- RSVP ----------
     Sans serveur, la réponse part sur WhatsApp (champ whatsapp ci-dessous).
     Avec un serveur (Google Apps Script, Formspree, Make…), collez l'URL dans
     endpoint : la réponse y sera envoyée en POST et WhatsApp ne sera pas ouvert. */
  rsvp: {
    whatsapp: '+14185555555',
    endpoint: '',
  },

  /* ---------- Contacts (section « Merci ») ---------- */
  contacts: [
    { nom: 'Mouhamed Fadel', numero: '+221775555555' },
    { nom: 'Fatou Binetou', numero: '+14185555555' },
  ],

  /* ---------- Musique d'ambiance (facultatif) ----------
     Déposez un fichier MP3 dans assets/ et indiquez son chemin ici (ex. "assets/musique.mp3").
     Laissez vide pour masquer le bouton musique. */
  musique: '',

  /* ---------- Photo principale (facultatif) ---------- */
  photo: 'diop_couple.jpeg',
  photoCadrage: 'haut',
};

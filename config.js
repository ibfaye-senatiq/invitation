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
      titre: '2015 - La première pièce',
      texte: [
        'C’est en 2015 que leurs chemins se croisent pour la première fois. Une rencontre parmi tant d’autres, une amitié, puis la vie qui suit son cours',
        'À cette époque, rien ne laissait présager la suite. Pourtant, la première pièce de leur histoire venait d’être posée.',
      ],
      photo: 'assets/photo00.jpeg',
    },
    {
      titre: '2025 — Les retrouvailles',
      texte: [
        'Dix ans plus tard, ils se retrouvent à Dakar. Quelques sorties, des moments de complicité, des discussions entre amis. Avant le retour de Fabi au Canada, Fadel vient lui dire au revoir à l’aéroport.',
        'Chacun reprend ensuite son quotidien. Ils gardent contact, échangent de temps en temps, sans aucune intention amoureuse.',
        'Le destin, lui, semblait avoir d’autres projets.',
      ],
      photo: 'assets/photo01.jpeg',
    },
    {
      titre: 'Juin 2026 — Sans même s’en apercevoir',
      texte: [
        'Les conversations deviennent plus fréquentes. Les appels se prolongent. Doucement, ils prennent l’habitude de se raconter leurs journées et de partager leur quotidien malgré la distance.',
        'Ce qui n’était qu’une amitié commence à prendre une autre dimension. Sans l’avoir prémédité, ils deviennent de plus en plus présents dans la vie l’un de l’autre.',
      ],
      photo: 'assets/photo01.jpeg',
    },
    {
      titre: 'Juillet 2026 — L’évidence',
      texte: [
        'Il aura fallu onze ans pour que leur histoire d’amour commence, mais seulement quelques semaines pour qu’ils décident de lui donner un avenir.',
        'En juillet, ils officialisent leur relation. Fadel lui propose de l’épouser.',
        'Leur histoire prend alors un nouveau sens : celui d’un amour qui ne souhaite pas simplement se vivre, mais se construire.',
      ],
      photo: 'assets/photo02-1.jpeg',
    },
    {
      titre: 'Août 2026 — Sous le ciel de Marrakech',
      texte: [
        'C’est au Maroc qu’ils se retrouvent, cette fois-ci en amoureux.',
        'Les voix au téléphone laissent place aux regards, les mots aux gestes et les projets à de véritables souvenirs.',
        'Marrakech devient le témoin d’un nouveau chapitre de leur histoire, celui de leurs premières retrouvailles en tant que couple.',
      ],
      photo: 'assets/photo04.jpeg',
    },
  ],

  /* ---------- Interlude poétique ---------- */
  interlude: {
    titre: 'Tout était déjà écrit...',
    lignes: [
      'Il était une fois deux âmes qui se connaissaient sans savoir ce qu’elles deviendraient l’une pour l’autre.',
      '- Une rencontre en 2015.',
      '- Des retrouvailles en 2025.',
      '- Un amour inattendu en 2026.',
      '- Une union en 2027.',
      'Onze années pour que les pièces se rejoignent, quelques semaines pour que tout devienne une évidence, et toute une vie pour s’aimer.',
      'Ils ignoraient ce que le destin leur réservait. Mais Allah savait.',
    ],
  },

  /* ---------- Bénédiction & hashtags ---------- */

  benediction: {
    titre: 'Pour la vie et au-delà...',
    lignes: [
      'Qu’Allah mette la baraka dans notre union,',
      'la douceur dans nos paroles,',
      'la complicité dans notre quotidien,',
      'et un amour grandissant au fil des années.',
    ],
    signature: 'Yalna Seuy Bi Barkél.',
    hashtags: ['#FD²', '#LinguérouBuurBi', '#7Janvier2027'],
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
    { src: 'assets/photo6.jpeg', alt: 'Mouhamed Fadel et Fatou Binetou — portrait 3' },
    { src: 'assets/photo7.jpeg', alt: 'Mouhamed Fadel et Fatou Binetou — portrait 4' },
    { src: 'assets/photo8.jpeg', alt: 'Mouhamed Fadel et Fatou Binetou — portrait 5' },
    { src: 'assets/photo9.jpeg', alt: 'Mouhamed Fadel et Fatou Binetou — portrait 6' },
    { src: 'assets/photo10.jpeg', alt: 'Mouhamed Fadel et Fatou Binetou — portrait 7' },
    { src: 'assets/photo11.jpeg', alt: 'Mouhamed Fadel et Fatou Binetou — portrait 8' },
    { src: 'assets/photo12.jpeg', alt: 'Mouhamed Fadel et Fatou Binetou — portrait 9' },
    { src: 'assets/photo5.jpeg', alt: 'Mouhamed Fadel et Fatou Binetou — portrait 2' },
    { src: 'assets/photo13.jpeg', alt: 'Mouhamed Fadel et Fatou Binetou — portrait 10' },
    { src: 'assets/photo14.jpeg', alt: 'Mouhamed Fadel et Fatou Binetou — portrait 11' },
    { src: 'assets/photo18.jpeg', alt: 'Mouhamed Fadel et Fatou Binetou — portrait 12' },
    { src: 'assets/photo19.jpeg', alt: 'Mouhamed Fadel et Fatou Binetou — portrait 13' },
    { src: 'assets/photo13.jpeg', alt: 'Mouhamed Fadel et Fatou Binetou — portrait 14' },
    { src: 'assets/photo20.png', alt: 'Mouhamed Fadel et Fatou Binetou — portrait 15' },
  ],

  /* ---------- Livre d'or « Vos mots pour nous » ----------
     Les nouveaux messages publiés sur le site sont enregistrés localement
     dans le navigateur (ou envoyés vers endpoint si configuré). */
  livreDor: {
    endpoint: 'https://script.google.com/macros/s/AKfycbwtDI4h_RAUSMIjPJBpz2RkW4nT84lerihLldSSjy3E2oTWErlYgvSl-GAzRv6Az41I/exec',
    messages: [],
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
  musique: 'assets/sound.ogg',

  /* ---------- Photo principale (facultatif) ---------- */
  photo: 'diop_couple.jpeg',
  photoCadrage: 'haut',
};

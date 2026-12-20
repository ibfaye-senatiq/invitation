/* =========================================================
   INVITATION DE MARIAGE — logique
   Aucune personnalisation ici : tout se règle dans config.js
   ========================================================= */
(function () {
  "use strict";

  const C = window.INVITATION || {};
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const attendre = (ms) => new Promise((r) => setTimeout(r, ms));
  const mouvementReduit = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const racine = document.documentElement;

  function valeur(chemin) {
    return chemin.split(".").reduce((o, k) => (o == null ? undefined : o[k]), C);
  }

  function echapper(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function initiales() {
    return {
      a: (C.initiales && C.initiales.a) || "F",
      b: (C.initiales && C.initiales.b) || "F",
    };
  }

  /* ------------------------------------------------------ hydratation */
  function hydrater() {
    $$("[data-cfg]").forEach((el) => {
      const v = valeur(el.dataset.cfg);
      if (typeof v === "string" && v.length) el.innerHTML = v;
    });

    const { a: ia, b: ib } = initiales();
    document.title = `${C.prenoms.a} & ${C.prenoms.b} · ${C.dateCourte || ""}`.trim();
    const og = $('meta[property="og:title"]');
    if (og) og.setAttribute("content", document.title);

    $$(".monogramme").forEach((el) => {
      el.innerHTML = `${ia}<span>&amp;</span>${ib}`;
    });
    $$(".sceau-monogramme").forEach((el) => {
      el.innerHTML = `${ia}<b>&amp;</b>${ib}`;
    });
  }

  /* ------------------------------------------------------ album */
  function dessinerAlbum() {
    const zone = $("#album-contenu");
    if (!zone) return;
    const album = C.album || {};
    const photos = album.photos || [];
    if (!photos.length) {
      zone.innerHTML = `<p class="album-vide">${echapper(album.messageVide || "Les photos arrivent bientôt.")}</p>`;
      return;
    }
    zone.innerHTML = `<div class="album-grille">${photos
      .map(
        (p, i) => `<div class="album-carte"><img src="${echapper(p.src || p)}" alt="${echapper(
          p.alt || `Photo du mariage ${i + 1}`
        )}" loading="lazy"></div>`
      )
      .join("")}</div>`;
  }

  /* ------------------------------------------------------ histoire */
  function dessinerHistoire() {
    const zone = $("#chronologie");
    const jalons = C.histoire || [];
    if (!zone || !jalons.length) return;
    const estVideo = (src) => /\.(mp4|webm|mov|m4v)(\?|$)/i.test(String(src || ""));
    zone.innerHTML = jalons
      .map((j) => {
        const blocs = Array.isArray(j.texte) ? j.texte : [j.texte];
        const paragraphes = blocs.map((t) => `<p>${echapper(t)}</p>`).join("");
        const videoSrc = j.video || (estVideo(j.photo) ? j.photo : "");
        const poster = j.video && j.photo && !estVideo(j.photo) ? ` poster="${echapper(j.photo)}"` : "";
        const media = videoSrc
          ? `<video src="${echapper(videoSrc)}"${poster} controls playsinline preload="metadata"></video>`
          : `<img src="${echapper(j.photo)}" alt="${echapper(j.titre)}" loading="lazy">`;
        return `<article class="jalon apparait">
        <span class="jalon-losange" aria-hidden="true"></span>
        <div class="jalon-photo">
          ${media}
        </div>
        <div class="jalon-texte">
          <h3>${echapper(j.titre)}</h3>
          ${paragraphes}
        </div>
      </article>`;
      })
      .join("");
  }

  /* ------------------------------------------------------ interlude */
  function dessinerInterlude() {
    const zone = $("#strophe");
    const interlude = C.interlude;
    const lignes = Array.isArray(interlude) ? interlude : (interlude && interlude.lignes) || [];
    if (!zone || !lignes.length) return;
    zone.innerHTML = lignes
      .map((l) => `<p class="strophe-ligne">${echapper(l)}</p>`)
      .join("");
  }

  /* ------------------------------------------------------ bénédiction */
  function dessinerBenediction() {
    const zone = $("#benediction-texte");
    const tags = $("#hashtags");
    const b = C.benediction || {};
    if (zone && b.lignes) {
      zone.innerHTML =
        b.lignes.map((l) => `<p>${echapper(l)}</p>`).join("") +
        (b.signature ? `<p class="benediction-signature">${echapper(b.signature)}</p>` : "");
    }
    if (tags && b.hashtags) {
      tags.innerHTML = b.hashtags.map((h) => `<span>${echapper(h)}</span>`).join("");
    }
  }

  /* ------------------------------------------------------ programme */
  const ICONES = {
    accueil: '<path d="M4 11l8-7 8 7v9a1 1 0 0 1-1 1h-5v-6H10v6H5a1 1 0 0 1-1-1z"/>',
    alliances: '<circle cx="9" cy="14" r="5"/><circle cx="15" cy="14" r="5"/><path d="M10.4 4.2L12 2.6l1.6 1.6L12 5.8z"/>',
    diner: '<path d="M7 3v8M5 3v5a2 2 0 0 0 4 0V3M7 11v10M17 21V3c-2 1-3 4-3 7s1 4 3 4"/>',
    lune: '<path d="M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5z"/><path d="M17 3l.5 1.3L18.8 5l-1.3.5L17 6.8l-.5-1.3L15.2 5l1.3-.7z"/>',
    priere: '<path d="M12 21s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 11c0 5.6-7 10-7 10z"/>',
    photo: '<rect x="3" y="6" width="18" height="14" rx="2.5"/><circle cx="12" cy="13" r="3.4"/><path d="M8.5 6l1.4-2h4.2L15.5 6"/>',
    musique: '<circle cx="7" cy="18" r="3"/><circle cx="18" cy="16" r="3"/><path d="M10 18V7l11-2v11"/>',
  };

  function dessinerProgramme() {
    const liste = $("#deroule");
    const etapes = (C.programme && C.programme.etapes) || [];
    if (!liste || !etapes.length) return;
    liste.innerHTML = etapes
      .map(
        (e) => `<li>
        <span class="etape-icone" aria-hidden="true"><svg viewBox="0 0 24 24">${ICONES[e.icone] || ICONES.priere}</svg></span>
        <span class="etape-heure">${echapper(e.heure)}</span>
        <span class="etape-libelle">${echapper(e.libelle)}</span>
      </li>`
      )
      .join("");
  }

  /* ------------------------------------------------------ galerie + lightbox */
  function preparerGalerie() {
    const piste = $("#pellicule-piste");
    const photos = C.galerie || [];
    if (!piste || !photos.length) return;

    piste.innerHTML = photos
      .map(
        (p, i) => `<button class="galerie-carte" type="button" data-index="${i}" aria-label="Agrandir la photo ${i + 1}">
        <img src="${echapper(p.src)}" alt="${echapper(p.alt || `Photo ${i + 1}`)}" loading="lazy">
      </button>`
      )
      .join("");

    // Contrôles de défilement
    const btnPrev = $("#galerie-prev");
    const btnNext = $("#galerie-next");
    const btnToggle = $("#galerie-toggle");
    let enLecture = !mouvementReduit;
    let survole = false;
    let minuterieAuto = null;

    function pas() {
      const carte = piste.querySelector(".galerie-carte");
      return carte ? carte.offsetWidth + 22 : 280;
    }

    function avancer(sens) {
      const maxScroll = piste.scrollWidth - piste.clientWidth;
      if (maxScroll <= 0) return;
      if (sens > 0 && piste.scrollLeft >= maxScroll - 8) {
        piste.scrollTo({ left: 0, behavior: mouvementReduit ? "auto" : "smooth" });
      } else if (sens < 0 && piste.scrollLeft <= 8) {
        piste.scrollTo({ left: maxScroll, behavior: mouvementReduit ? "auto" : "smooth" });
      } else {
        piste.scrollBy({ left: sens * pas(), behavior: mouvementReduit ? "auto" : "smooth" });
      }
    }

    function majBoutonLecture() {
      if (!btnToggle) return;
      btnToggle.classList.toggle("en-pause", !enLecture);
      btnToggle.setAttribute("aria-pressed", String(!enLecture));
      btnToggle.setAttribute("aria-label", enLecture ? "Arrêter le défilement" : "Reprendre le défilement");
    }

    function demarrerAuto() {
      clearInterval(minuterieAuto);
      if (!enLecture) return;
      minuterieAuto = setInterval(() => {
        if (!survole && lightbox && lightbox.hidden) avancer(1);
      }, 3600);
    }

    if (btnPrev) btnPrev.addEventListener("click", () => avancer(-1));
    if (btnNext) btnNext.addEventListener("click", () => avancer(1));
    if (btnToggle) {
      btnToggle.addEventListener("click", () => {
        enLecture = !enLecture;
        majBoutonLecture();
        if (enLecture) demarrerAuto();
        else clearInterval(minuterieAuto);
      });
    }
    piste.addEventListener("mouseenter", () => { survole = true; });
    piste.addEventListener("mouseleave", () => { survole = false; });
    piste.addEventListener("touchstart", () => { survole = true; }, { passive: true });
    piste.addEventListener("touchend", () => { survole = false; }, { passive: true });
    majBoutonLecture();
    demarrerAuto();

    // Lightbox
    const lightbox = $("#lightbox");
    const lbImg = $("#lb-image");
    const lbCompteur = $("#lb-compteur");
    const lbTelecharger = $("#lb-telecharger");
    const lbFermer = $("#lb-fermer");
    const lbPrev = $("#lb-prev");
    const lbNext = $("#lb-next");
    let indexCourant = 0;

    function afficherPhoto(i) {
      indexCourant = (i + photos.length) % photos.length;
      const p = photos[indexCourant];
      if (lbImg) {
        lbImg.src = p.src;
        lbImg.alt = p.alt || `Photo ${indexCourant + 1}`;
      }
      if (lbCompteur) lbCompteur.textContent = `Photo ${indexCourant + 1} sur ${photos.length}`;
      if (lbTelecharger) {
        lbTelecharger.href = p.src;
        lbTelecharger.setAttribute("download", p.src.split("/").pop() || `photo-${indexCourant + 1}.jpeg`);
      }
    }

    function ouvrirLightbox(i) {
      if (!lightbox) return;
      afficherPhoto(i);
      lightbox.hidden = false;
      document.body.style.overflow = "hidden";
      if (lbFermer) lbFermer.focus();
    }

    function fermerLightbox() {
      if (!lightbox || lightbox.hidden) return;
      lightbox.hidden = true;
      document.body.style.overflow = "";
    }

    piste.addEventListener("click", (e) => {
      const btn = e.target.closest(".galerie-carte");
      if (!btn) return;
      ouvrirLightbox(Number(btn.dataset.index) || 0);
    });

    if (lbFermer) lbFermer.addEventListener("click", fermerLightbox);
    $$("[data-lb-fermer]").forEach((el) => el.addEventListener("click", fermerLightbox));
    if (lbPrev) lbPrev.addEventListener("click", () => afficherPhoto(indexCourant - 1));
    if (lbNext) lbNext.addEventListener("click", () => afficherPhoto(indexCourant + 1));

    document.addEventListener("keydown", (e) => {
      if (!lightbox || lightbox.hidden) return;
      if (e.key === "Escape") fermerLightbox();
      else if (e.key === "ArrowLeft") afficherPhoto(indexCourant - 1);
      else if (e.key === "ArrowRight") afficherPhoto(indexCourant + 1);
    });
  }

  /* ------------------------------------------------------ livre d'or */
  function preparerLivreDor() {
    const grille = $("#grille-mots");
    const btnOuvrir = $("#ouvrir-livre-dor");
    const form = $("#form-livre-dor");
    const btnAnnuler = $("#gb-annuler");
    const inputNom = $("#gb-nom");
    const inputMsg = $("#gb-message");
    const compteur = $("#gb-compteur");
    const btnPublier = $("#gb-publier");
    const statut = $("#gb-statut");
    if (!grille) return;

    const CLE_STORAGE = "invitation-livre-dor-v1";
    const inclinaisons = ["-1.1deg", "0.8deg", "-0.6deg", "1deg", "-0.8deg", "0.5deg"];

    function chargerLocaux() {
      try {
        const brut = localStorage.getItem(CLE_STORAGE);
        return brut ? JSON.parse(brut) : [];
      } catch (_) {
        return [];
      }
    }

    function sauverLocaux(liste) {
      try {
        localStorage.setItem(CLE_STORAGE, JSON.stringify(liste));
      } catch (_) {}
    }

    function afficherMots(distants = []) {
      const initiaux = (C.livreDor && C.livreDor.messages) || [];
      const locaux = chargerLocaux();
      const vus = new Set();
      const tous = [];
      for (const m of [...distants, ...locaux, ...initiaux]) {
        if (!m || !m.nom || !m.message) continue;
        const cle = `${String(m.nom).trim().toLowerCase()}::${String(m.message).trim().toLowerCase()}`;
        if (vus.has(cle)) continue;
        vus.add(cle);
        tous.push(m);
      }
      grille.innerHTML = tous
        .map(
          (m, i) => `<article class="carte-mot" style="--inclinaison: ${inclinaisons[i % inclinaisons.length]}">
          <p>${echapper(m.message)}</p>
          <div class="carte-mot-auteur">${echapper(m.nom)}</div>
        </article>`
        )
        .join("");
    }

    let messagesDistants = [];
    afficherMots();

    const endpoint = C.livreDor && C.livreDor.endpoint;
    if (endpoint) {
      fetch(endpoint)
        .then((res) => (res.ok ? res.json() : []))
        .then((data) => {
          if (Array.isArray(data)) {
            messagesDistants = data;
            afficherMots(messagesDistants);
          }
        })
        .catch(() => {});
    }

    if (!btnOuvrir || !form) return;

    function majValidation() {
      const nomOk = (inputNom.value || "").trim().length > 0;
      const msg = inputMsg.value || "";
      if (compteur) compteur.textContent = `${msg.length} / 500`;
      btnPublier.disabled = !(nomOk && msg.trim().length > 0);
    }

    btnOuvrir.addEventListener("click", () => {
      btnOuvrir.hidden = true;
      form.hidden = false;
      statut.textContent = "";
      inputNom.focus();
    });

    if (btnAnnuler) {
      btnAnnuler.addEventListener("click", () => {
        form.hidden = true;
        btnOuvrir.hidden = false;
        statut.textContent = "";
      });
    }

    inputNom.addEventListener("input", majValidation);
    inputMsg.addEventListener("input", majValidation);

    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      const nom = (inputNom.value || "").trim();
      const message = (inputMsg.value || "").trim();
      if (!nom || !message) return;

      btnPublier.disabled = true;
      statut.textContent = "Publication en cours…";

      if (endpoint) {
        try {
          await fetch(endpoint, {
            method: "POST",
            mode: "no-cors",
            body: new URLSearchParams({ nom, message }),
          });
        } catch (_) {
          statut.textContent = "Enregistré localement (connexion indisponible).";
        }
      }

      const locaux = chargerLocaux();
      locaux.unshift({ nom, message });
      sauverLocaux(locaux);
      afficherMots(messagesDistants);

      form.reset();
      majValidation();
      statut.textContent = "Merci ! Votre mot a bien été ajouté au livre d’or.";
      setTimeout(() => {
        form.hidden = true;
        btnOuvrir.hidden = false;
      }, 1500);
    });
  }

  /* ------------------------------------------------------ capsule temporelle */
  function dessinerCapsule() {
    const grille = $("#grille-capsule");
    const lettres = C.capsule || [];
    if (!grille || !lettres.length) return;
    const { a: ia, b: ib } = initiales();

    grille.innerHTML = lettres
      .map(
        (l, i) => `<div class="capsule-item" data-capsule="${i}">
        <button class="capsule-bouton" type="button" aria-expanded="false" aria-label="Ouvrir la lettre de ${echapper(l.nom)}">
          <div class="capsule-enveloppe">
            <div class="capsule-rabat">
              <svg viewBox="0 0 320 118" preserveAspectRatio="none" aria-hidden="true">
                <path d="M0 0 H320 L160 116 Z" fill="#f7eee0"/>
                <path d="M0 0 L160 116 L320 0" fill="none" stroke="#b58f55" stroke-opacity=".55" stroke-width="1.2"/>
              </svg>
            </div>
            <div class="capsule-poche">
              <svg viewBox="0 0 320 210" preserveAspectRatio="none" aria-hidden="true">
                <path d="M0 0 L160 105 L0 210 Z" fill="#f3e7d5"/>
                <path d="M320 0 L160 105 L320 210 Z" fill="#f3e7d5"/>
                <path d="M0 210 L160 105 L320 210 Z" fill="#fbf5ea"/>
                <path d="M0 210 L160 105 L320 210" fill="none" stroke="#b58f55" stroke-opacity=".32" stroke-width="1"/>
              </svg>
            </div>
            <span class="capsule-sceau" aria-hidden="true">
              <img src="assets/sceau.svg" alt="">
              <span class="sceau-monogramme">${ia}<b>&amp;</b>${ib}</span>
            </span>
          </div>
          <span class="capsule-nom">${echapper(l.nom)}</span>
        </button>
        <div class="capsule-lettre" aria-hidden="true">
          <div class="capsule-lettre-interieur">
            <div class="capsule-lettre-carte">
              <p>${echapper(l.message)}</p>
              <div class="capsule-lettre-sig">${echapper(l.nom)}</div>
            </div>
          </div>
        </div>
      </div>`
      )
      .join("");

    grille.addEventListener("click", (e) => {
      const btn = e.target.closest(".capsule-bouton");
      if (!btn) return;
      const item = btn.closest(".capsule-item");
      const lettre = item.querySelector(".capsule-lettre");
      const ouverte = item.classList.toggle("ouverte");
      btn.setAttribute("aria-expanded", String(ouverte));
      if (lettre) lettre.setAttribute("aria-hidden", String(!ouverte));
    });
  }

  /* ------------------------------------------------------ clôture & partage */
  function preparerCloture() {
    const zone = $("#cloture-lignes");
    const lignes = (C.textes && C.textes.cloture) || [];
    if (zone && lignes.length) {
      zone.innerHTML = lignes.map((l) => `<p>${echapper(l)}</p>`).join("");
    }

    const btnPartager = $("#bouton-partager");
    const statut = $("#statut-partage");
    if (btnPartager) {
      btnPartager.addEventListener("click", async () => {
        const url = window.location.href.split("#")[0];
        const titre = document.title;
        if (navigator.share) {
          try {
            await navigator.share({ title: titre, url });
            if (statut) statut.textContent = "Merci d’avoir partagé notre invitation.";
            return;
          } catch (_) {}
        }
        try {
          await navigator.clipboard.writeText(url);
          if (statut) statut.textContent = "Lien copié dans le presse-papiers.";
        } catch (_) {
          if (statut) statut.textContent = url;
        }
      });
    }
  }

  /* ------------------------------------------------------ musique */
  function preparerMusique() {
    const btn = $("#bouton-musique");
    const audio = $("#audio-fond");
    if (!btn || !audio || !C.musique) return;
    audio.src = C.musique;
    btn.hidden = false;

    const maj = () => {
      const muet = audio.paused;
      btn.classList.toggle("muet", muet);
      btn.setAttribute("aria-label", muet ? "Activer la musique" : "Couper la musique");
    };
    btn.addEventListener("click", () => {
      if (audio.paused) audio.play().then(maj).catch(() => {});
      else {
        audio.pause();
        maj();
      }
    });
    maj();
    window.__demarrerMusique = () => {
      audio.play().then(maj).catch(() => {});
    };
  }

  /* ------------------------------------------------------ enveloppe */
  const intro = $("#intro");
  const enveloppe = $("#enveloppe");
  const site = $("#site");
  let ouvert = false;

  function afficherSite(anime) {
    try { sessionStorage.setItem("invitation-ouverte", "1"); } catch (_) {}
    racine.classList.remove("verrouille");
    site.removeAttribute("aria-hidden");
    site.classList.add("visible");
    window.scrollTo(0, 0);
    if (window.__demarrerMusique && anime) window.__demarrerMusique();
    if (anime && intro) {
      intro.classList.add("quitte");
      setTimeout(() => {
        intro.remove();
        const h1 = $("#titre-principal");
        if (h1) h1.focus({ preventScroll: true });
      }, 1300);
    } else if (intro) {
      intro.remove();
    }
  }

  async function ouvrirEnveloppe() {
    if (ouvert) return;
    ouvert = true;
    if (navigator.vibrate) navigator.vibrate(16);

    const duree = mouvementReduit ? 0.2 : 1;
    enveloppe.classList.add("brise");
    await attendre(520 * duree);
    enveloppe.classList.add("ouvre");
    await attendre(780 * duree);
    enveloppe.classList.add("lettre-sort");
    await attendre(1500 * duree);
    afficherSite(true);
  }

  const sceau = $("#sceau");
  if (sceau) sceau.addEventListener("click", ouvrirEnveloppe);
  if (enveloppe) {
    enveloppe.addEventListener("click", (e) => {
      if (e.target.closest("#sceau")) return;
      ouvrirEnveloppe();
    });
  }

  /* ------------------------------------------------------ observation & scroll */
  function observerSections() {
    const sections = $$(".section");
    const elements = $$(".apparait");
    const lignesInterlude = $$(".strophe-ligne");

    if (!("IntersectionObserver" in window)) {
      sections.forEach((s) => s.classList.add("est-visible"));
      elements.forEach((el) => el.classList.add("est-visible"));
      lignesInterlude.forEach((l) => l.classList.add("illuminee"));
      return;
    }

    const ioSection = new IntersectionObserver(
      (entrees) => {
        entrees.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("est-visible");
            ioSection.unobserve(e.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    sections.forEach((s) => ioSection.observe(s));

    const ioApparait = new IntersectionObserver(
      (entrees) => {
        entrees.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("est-visible");
            ioApparait.unobserve(e.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    elements.forEach((el) => ioApparait.observe(el));

    // Illumination ligne par ligne de l'interlude poétique
    const ioLigne = new IntersectionObserver(
      (entrees) => {
        entrees.forEach((e) => {
          if (e.isIntersecting) {
            const idx = lignesInterlude.indexOf(e.target);
            setTimeout(() => e.target.classList.add("illuminee"), Math.max(0, idx) * 180);
            ioLigne.unobserve(e.target);
          }
        });
      },
      { threshold: 0.35 }
    );
    lignesInterlude.forEach((l) => ioLigne.observe(l));
  }

  function suivreDefilement() {
    const barre = $("#progression-barre");
    const nav = $("#barre-nav");
    const hero = $("#accueil");
    const liens = $$(".nav-lien");
    const cibles = liens
      .map((a) => ({ lien: a, section: $(a.getAttribute("href")) }))
      .filter((x) => x.section);

    const maj = () => {
      const y = window.scrollY;
      const total = document.documentElement.scrollHeight - window.innerHeight;
      if (barre) barre.style.width = total > 0 ? `${Math.min(100, (y / total) * 100)}%` : "0%";

      if (nav && hero) {
        const seuil = hero.offsetHeight * 0.65;
        nav.classList.toggle("visible", y > seuil);
      }

      const repere = y + window.innerHeight * 0.35;
      let courant = null;
      for (const item of cibles) {
        if (item.section.offsetTop <= repere) courant = item;
      }
      liens.forEach((a) => a.classList.toggle("actif", Boolean(courant && courant.lien === a)));
    };

    window.addEventListener("scroll", maj, { passive: true });
    window.addEventListener("resize", maj);
    maj();
  }

  /* ------------------------------------------------------ compte à rebours */
  function compteARebours() {
    const zone = $("#compte-a-rebours");
    const final = $("#compteur-final");
    if (!C.unionLe) return;
    const cible = new Date(C.unionLe).getTime();

    const tic = () => {
      const reste = cible - Date.now();
      if (reste <= 0) {
        const jours = Math.max(0, Math.floor(-reste / 864e5));
        const mot = jours <= 1 ? "jour" : "jours";
        const texte = jours === 0 ? "C’est aujourd’hui !" : `Mariés depuis ${jours} ${mot}`;
        if (zone) {
          zone.classList.add("arrive");
          zone.textContent = texte;
        }
        if (final) final.textContent = texte;
        return false;
      }
      const j = Math.floor(reste / 864e5);
      const h = Math.floor((reste % 864e5) / 36e5);
      const m = Math.floor((reste % 36e5) / 6e4);
      if (zone) {
        const ej = zone.querySelector('[data-cd="j"]');
        const eh = zone.querySelector('[data-cd="h"]');
        const em = zone.querySelector('[data-cd="m"]');
        if (ej) ej.textContent = j;
        if (eh) eh.textContent = String(h).padStart(2, "0");
        if (em) em.textContent = String(m).padStart(2, "0");
      }
      if (final) {
        final.textContent = `Dans ${j} ${j <= 1 ? "jour" : "jours"}`;
      }
      return true;
    };
    if (tic()) {
      const minuteur = setInterval(() => { if (!tic()) clearInterval(minuteur); }, 20000);
    }
  }

  /* ------------------------------------------------------ cartes */
  function preparerCartes() {
    const lieu = C.lieu || {};
    const co = lieu.coordonnees;
    const destination = co ? `${co.lat},${co.lng}` : lieu.nom || "";
    const q = co ? destination : encodeURIComponent(destination);

    const liens = {
      google: `https://www.google.com/maps/dir/?api=1&destination=${q}`,
      apple: co
        ? `https://maps.apple.com/?daddr=${q}&q=${encodeURIComponent(lieu.nom || "")}`
        : `https://maps.apple.com/?daddr=${q}`,
      waze: co ? `https://waze.com/ul?ll=${q}&navigate=yes` : `https://waze.com/ul?q=${q}&navigate=yes`,
    };

    const g = $("#ouvrir-google"), a = $("#ouvrir-apple"), w = $("#ouvrir-waze");
    if (g) g.href = liens.google;
    if (a) a.href = liens.apple;
    if (w) w.href = liens.waze;

    const carte = $("#carte");
    if (carte && "IntersectionObserver" in window) {
      const io = new IntersectionObserver(
        (entrees) => {
          if (entrees[0].isIntersecting) {
            carte.src = `https://maps.google.com/maps?q=${q}&z=16&output=embed&hl=fr`;
            io.disconnect();
          }
        },
        { rootMargin: "500px" }
      );
      io.observe(carte);
    }

    const feuille = $("#feuille-cartes");
    const ouvrirFeuille = () => { if (feuille) feuille.hidden = false; };
    const fermerFeuille = () => { if (feuille) feuille.hidden = true; };
    if (feuille) {
      $$("[data-fermer]", feuille).forEach((el) => el.addEventListener("click", fermerFeuille));
      $$(".feuille-option", feuille).forEach((el) =>
        el.addEventListener("click", () => setTimeout(fermerFeuille, 300))
      );
    }

    const ua = navigator.userAgent;
    const iOS = /iPad|iPhone|iPod/.test(ua) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
    const itineraire = $("#itineraire");
    if (itineraire) {
      itineraire.href = liens.google;
      itineraire.addEventListener("click", (e) => {
        if (iOS) { e.preventDefault(); ouvrirFeuille(); }
      });
    }
    const autres = $("#autres-applis");
    if (autres) autres.addEventListener("click", ouvrirFeuille);

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") fermerFeuille();
    });
  }

  /* ------------------------------------------------------ WhatsApp */
  function ajouterContacts() {
    const boite = $("#boutons-wa");
    const modele = $("#icone-wa");
    if (!boite || !modele) return;
    (C.contacts || []).forEach(({ nom, numero }) => {
      const a = document.createElement("a");
      a.className = "wa-btn";
      a.href = `https://wa.me/${String(numero).replace(/\D/g, "")}?text=${encodeURIComponent(`Assalamou aleykoum ${nom} ! `)}`;
      a.target = "_blank";
      a.rel = "noopener";
      a.setAttribute("aria-label", `Écrire à ${nom} sur WhatsApp`);
      a.append(modele.content.cloneNode(true), document.createTextNode(nom));
      boite.appendChild(a);
    });
  }

  /* ------------------------------------------------------ RSVP */
  function preparerRsvp() {
    const form = $("#formulaire-rsvp");
    const confirmation = $("#confirmation");
    const erreur = $("#rsvp-erreur");
    const bouton = $("#rsvp-envoyer");
    if (!form) return;

    const rsvp = C.rsvp || {};
    const numero = String(rsvp.whatsapp || (C.contacts && C.contacts[0] && C.contacts[0].numero) || "")
      .replace(/\D/g, "");

    function message(entree) {
      const debut = entree.presence === "Présent(e)" ? "Je serai présent(e)" : "Je ne pourrai pas être présent(e)";
      return `Assalamou aleykoum ! RSVP mariage ${C.prenoms.a} & ${C.prenoms.b} — ${debut} le ${C.dateLongue}. Nom : ${entree.nom}.`;
    }

    function remercier(entree) {
      const prenom = entree.nom.split(" ")[0];
      const texte = $("#confirmation-texte");
      if (texte) {
        texte.innerHTML =
          entree.presence === "Présent(e)"
            ? `Merci ${echapper(prenom)}, nous avons hâte de vous retrouver le ${C.dateCourte.replace(/ · /g, "/")} !`
            : `Merci ${echapper(prenom)} de nous avoir prévenus. Vous serez dans nos cœurs et nos prières.`;
      }
      form.hidden = true;
      if (confirmation) confirmation.hidden = false;
      else form.reset();
    }

    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      const nom = (form.nom.value || "").trim();
      const coche = form.querySelector('input[name="presence"]:checked');
      if (!nom) {
        erreur.textContent = "Merci d’indiquer votre nom et prénom.";
        form.nom.focus();
        return;
      }
      if (!coche) {
        erreur.textContent = "Merci d’indiquer si vous serez présent(e).";
        return;
      }
      erreur.textContent = "";
      const entree = { nom, presence: coche.value };

      if (rsvp.endpoint) {
        bouton.disabled = true;
        bouton.textContent = "Envoi…";
        try {
          await fetch(rsvp.endpoint, {
            method: "POST",
            mode: "no-cors",
            body: new URLSearchParams(entree),
          });
        } catch (_) {
          bouton.disabled = false;
          bouton.textContent = "Confirmer ma présence";
          erreur.textContent = "L’envoi n’a pas abouti. Vérifiez votre connexion et réessayez.";
          return;
        }
        remercier(entree);
        return;
      }

      if (!numero) {
        erreur.textContent = "Aucun numéro WhatsApp n’est configuré dans config.js.";
        return;
      }
      window.open(`https://wa.me/${numero}?text=${encodeURIComponent(message(entree))}`, "_blank", "noopener");
      remercier(entree);
    });

    const encore = $("#rsvp-encore");
    if (encore) {
      encore.addEventListener("click", () => {
        form.reset();
        form.hidden = false;
        if (confirmation) confirmation.hidden = true;
        bouton.disabled = false;
        bouton.textContent = "Confirmer ma présence";
        const premier = $("#rsvp-nom");
        if (premier) premier.focus();
      });
    }
  }

  /* ------------------------------------------------------ démarrage */
  function demarrer() {
    hydrater();
    dessinerAlbum();
    dessinerHistoire();
    dessinerInterlude();
    dessinerBenediction();
    dessinerProgramme();
    preparerGalerie();
    preparerLivreDor();
    dessinerCapsule();
    preparerCloture();
    preparerMusique();
    observerSections();
    suivreDefilement();
    compteARebours();
    preparerCartes();
    ajouterContacts();
    preparerRsvp();

    const chargeur = $("#chargeur");
    const images = [
      "assets/filigrane-coin.svg",
      "assets/gypsophile.svg",
      "assets/sceau.svg",
    ];
    const precharger = (src) =>
      new Promise((res) => { const i = new Image(); i.onload = i.onerror = res; i.src = src; });
    const polices = document.fonts ? document.fonts.ready : Promise.resolve();

    Promise.race([
      Promise.all([...images.map(precharger), polices]),
      attendre(4500),
    ]).then(() => {
      if (chargeur) chargeur.classList.add("cache");
      let dejaVu = false;
      try { dejaVu = !!sessionStorage.getItem("invitation-ouverte"); } catch (_) {}
      const params = new URLSearchParams(location.search);
      const forcer = params.has("ouvert");
      if ((dejaVu || forcer) && intro) {
        ouvert = true;
        afficherSite(false);
        const cible = params.get("chapitre");
        if (cible) {
          const el = document.getElementById(cible);
          if (el) requestAnimationFrame(() => el.scrollIntoView({ behavior: "auto" }));
        }
      } else if (intro) {
        requestAnimationFrame(() => intro.classList.add("prete"));
      }
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", demarrer);
  } else {
    demarrer();
  }
})();

/* ==========================================================
   Lecteur d'ambiance : joue UNIQUEMENT les fichiers que tu choisis
   (le nom du fichier est historique : il pilote toujours le lecteur du site)
   - Chargé APRÈS main.js : réutilise setAudioState(), t() et AUDIO_VOLUME.
   - Jamais de lecture automatique : tout démarre au clic (bouton ou touche Espace,
     qui déclenche ce même bouton).
   - AUCUN son n'est joué par défaut : tant que CHOSEN_TRACKS est vide, le bouton affiche
     un message (« Aucune musique choisie ») au lieu de lancer quoi que ce soit.
   - Pour choisir ta musique : dépose tes fichiers dans assets/audio/ puis ajoute-les ci-dessous.
     Chemins RELATIFS, casse exacte (GitHub Pages y est sensible). Vérifie les droits avant de
     pousser un fichier protégé sur GitHub (sinon ajoute-le au .gitignore : il ne jouera qu'en local).
   - Une piste absente ou illisible est sautée ; s'il n'en reste aucune, le bouton affiche l'état d'erreur.
   ========================================================== */
(() => {
  "use strict";

  // Dit à main.js de ne pas installer son propre lecteur (un seul <audio>, un seul pilote).
  window.FR_PLAYLIST_ACTIVE = true;

  // === TES FICHIERS ===
  // Exemple : { title: "Mon titre", genre: "Mon style", genreEn: "My style", src: "assets/audio/mon-fichier.mp3" }
  // (src peut aussi être une liste de formats essayés dans l'ordre : ["…/a.mp3", "…/a.wav"])
  const CHOSEN_TRACKS = [
    {
      title: "Nuit Vice City",
      genre: "Synthé nocturne",
      genreEn: "Night synth",
      src: "assets/audio/vice-city-night-drive.wav"
    },
    // Pistes de type LIEN (pas de fichier hébergé, pas de <audio>) : s'ouvrent dans un nouvel onglet.
    {
      title: "Flower In A Hurricane (ft. Tame Impala, SZA, King Gizzard & the Lizard Wizard)",
      genre: "Ambiance VI · Nuit néon · lien externe",
      genreEn: "VI ambience · Neon night · external link",   // optionnel : genre affiché quand le site est en anglais
      href: "https://www.youtube.com/watch?v=5dPwBWvmcbQ"
    },
    {
      title: "My Only Vice (avec The Weeknd)",
      genre: "Justice · lien externe",
      genreEn: "Justice · external link",
      href: "https://www.youtube.com/results?search_query=Justice+The+Weeknd+My+Only+Vice+GTA+VI"
    }
  ];

  const LINKS = CHOSEN_TRACKS.filter((t) => t.href);   // pistes-liens : jamais lues par <audio>
  const TRACKS = CHOSEN_TRACKS.filter((t) => t.src).map((t) => ({ title: t.title || "", genre: t.genre || "", genreEn: t.genreEn || t.genre || "", srcs: [].concat(t.src) }));

  let index = 0;            // piste sélectionnée
  let ready = false;        // une source est chargée : un clic peut simplement reprendre
  let run = 0;              // numéro de la dernière demande de lecture (ignore les résultats périmés)
  let starting = 0;         // demandes en cours (les erreurs de chargement sont gérées par start())
  const missing = new Set();   // indices des pistes introuvables / illisibles : inutile de les redemander

  const $ = (id) => document.getElementById(id);
  const tr = (key) => (typeof t === "function" ? t(key) : key);

  /** Affiche le titre et le genre actifs (appelée aussi au changement de langue, via updateAudioUi). */
  function render() {
    const title = $("audio-track-title");
    const genre = $("audio-track-genre");
    if (!title || !genre) return;
    if (!TRACKS.length) {                       // rien de choisi : message, aucun son
      title.textContent = tr("audio.none");
      genre.textContent = tr("audio.none_hint");
      return;
    }
    const track = TRACKS[index];
    title.textContent = track.title;
    title.title = track.title;                  // titre long tronqué à l'écran : infobulle avec le texte complet
    genre.textContent = document.documentElement.lang === "en" ? track.genreEn : track.genre;
  }
  window.FrPlaylist = { render };

  /** Affiche chaque piste-lien comme un vrai <a> (nouvel onglet, sans <audio>). */
  function renderLinks() {
    const first = $("audio-track-title");
    const box = first && first.parentElement;
    if (!box) return;
    LINKS.forEach((l) => {
      const a = document.createElement("a");
      a.className = "audio-track__link";
      a.href = l.href;
      a.target = "_blank";
      a.rel = "noopener noreferrer";
      a.textContent = "↗ " + l.title;
      a.title = l.title;
      box.appendChild(a);
    });
  }

  function announce() {
    const status = $("audio-status");
    if (status) status.textContent = tr("audio.status_on") + " — " + TRACKS[index].title;
  }

  function announceNone() {
    const status = $("audio-status");
    if (status) status.textContent = tr("audio.none") + " — " + tr("audio.none_hint");
  }

  /** Essaie les pistes à partir de `from`. true = lecture lancée, false = demande périmée ; lève si rien n'est lisible. */
  async function start(audio, from) {
    const my = ++run;
    for (let k = 0; k < TRACKS.length; k++) {
      const i = (from + k) % TRACKS.length;
      const track = TRACKS[i];
      if (missing.has(i)) continue;
      index = i; render();
      for (const src of track.srcs) {
        audio.src = src; audio.load();
        try {
          await audio.play();
          if (my !== run) return false;
          ready = true;
          return true;
        } catch (err) {
          if (my !== run) return false;
          if (err && (err.name === "AbortError" || err.name === "NotAllowedError")) throw err;
          console.info("[playlist] source ignorée :", src, "-", err && err.name);
        }
      }
      missing.add(i);
    }
    throw Object.assign(new Error("aucune piste lisible"), { name: "NotSupportedError" });
  }

  function init() {
    const audio = $("ambient-audio");
    const btn = $("audio-toggle");
    const nextBtn = $("audio-next");
    if (!audio || !btn) return;
    audio.volume = typeof AUDIO_VOLUME === "number" ? AUDIO_VOLUME : 0.25;
    audio.loop = false;       // la lecture enchaîne les pistes (le HTML garde `loop` pour l'ancien lecteur)
    render();
    renderLinks();
    // « Suivant » n'a de sens qu'avec au moins 2 pistes : grisé sinon, actif dès qu'une 2ᵉ est déclarée
    if (nextBtn) nextBtn.disabled = TRACKS.length <= 1;

    async function begin(from) {
      if (!TRACKS.length) { render(); announceNone(); return; }   // aucun fichier défini : on n'invente pas de son
      starting++;
      try {
        if (await start(audio, from)) { setAudioState("playing"); announce(); }
      } catch (err) {
        if (err && err.name === "AbortError") return;           // interrompu par une pause ou une autre piste
        ready = false;
        if (err && err.name === "NotAllowedError") { setAudioState("paused"); return; }
        console.warn("[playlist] lecture impossible :", err && err.name, err && err.message);
        missing.clear();                                         // le prochain clic retente tout
        setAudioState("error");
      } finally {
        starting--;
      }
    }

    btn.addEventListener("click", () => {
      if (!audio.paused) {                                       // lecture en cours (ou démarrage) -> pause
        audio.pause();
        setAudioState("paused");
        return;
      }
      if (ready) {                                               // reprise de la piste en pause
        audio.play().catch((err) => {
          if (err && err.name === "AbortError") return;
          ready = false;
          begin(index);
        });
        return;
      }
      begin(index);
    });

    if (nextBtn) nextBtn.addEventListener("click", () => begin((index + 1) % TRACKS.length));

    // Fin de piste : on enchaîne (s'il n'y en a qu'une de lisible, elle repart)
    audio.addEventListener("ended", () => begin((index + 1) % TRACKS.length));

    // Erreur en cours de lecture (réseau coupé, fichier corrompu…) : piste suivante.
    // Pendant start(), ce sont les rejets de play() qui gèrent les échecs.
    audio.addEventListener("error", () => {
      if (starting) return;
      console.warn("[playlist] erreur du lecteur | source :", audio.currentSrc, "| code :", audio.error && audio.error.code);
      ready = false;
      missing.add(index);
      begin((index + 1) % TRACKS.length);
    });

    // Le bouton suit l'état réel du lecteur (touches multimédia, écran verrouillé, appel entrant…)
    audio.addEventListener("playing", () => { if (audioState !== "playing") setAudioState("playing"); });
    audio.addEventListener("pause", () => { if (audioState === "playing" && !audio.ended) setAudioState("paused"); });
  }

  document.addEventListener("DOMContentLoaded", init);
})();

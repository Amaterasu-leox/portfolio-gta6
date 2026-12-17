/* ==========================================================
   Traduction FR / EN
   - Les textes sont repérés par l'attribut data-i18n="clé"
   - Le bouton #lang-toggle bascule la langue
   - Le choix est mémorisé dans localStorage
   ========================================================== */

const translations = {
  fr: {
    "skip.link": "Aller au contenu",
    "nav.profile": "Profil",
    "nav.missions": "Missions",
    "nav.skills": "Compétences",
    "nav.characters": "Personnages",
    "nav.contact": "Contact",
    "top.aria": "Retour en haut",
    "nav.aria": "Navigation principale",
    "nav.open": "Ouvrir le menu",
    "nav.close": "Fermer le menu",
    "lang.aria": "Changer de langue (actuellement : français)",

    "meta.title": "Portfolio — Vice City Edition",
    "meta.description": "Portfolio développeur inspiré de GTA 6 : ambiance Vice City, néons et coucher de soleil.",

    "hero.tag": "Bienvenue à Vice City",
    "hero.role": "Développeur Back-End Python / Full-Stack Junior",
    "hero.subtitle": "APIs, bases de données et interfaces web — construits proprement, livrés avec style.",
    "hero.cta1": "Voir les missions",
    "hero.cta2": "Fiche personnage",

    "profile.title": "Fiche personnage",
    "profile.avatar_alt": "Illustration de Jason Duval, personnage de GTA 6 : un homme au regard dur, en chemise bleue à motifs de palmiers sur un t-shirt blanc, braquant un pistolet devant les gratte-ciel pastel de Vice City",
    "profile.alias": "Alias : « The Backend Kid »",
    "profile.bio": "Développeur passionné par Python et le web. J'aime concevoir des APIs robustes, structurer des bases de données et donner vie à des interfaces soignées.",
    "profile.class": "Classe",
    "profile.class_val": "Développeur Back-End Python / Full-Stack Junior",
    "profile.base": "Base",
    "profile.weapon": "Arme principale",
    "profile.status": "Statut",
    "profile.status_val": "Ouvert aux opportunités",
    "profile.cta": "Me contacter",
    "tip.alias": "Mon pseudo de dev, façon GTA.",
    "tip.base": "Mon environnement de travail : Ubuntu sous WSL.",
    "tip.weapon": "Le langage que je maîtrise le mieux.",

    "missions.title": "Missions",
    "missions.m1": "API REST de gestion de tâches : CRUD complet, validation des données et persistance MySQL.",
    "missions.m2": "Application de to-do complète : interface web dynamique connectée à une API et une base de données.",
    "missions.m3": "Portfolio personnel avec un terminal interactif pour explorer mon profil en ligne de commande.",
    "missions.demo": "Démo live",
    "missions.details": "Voir le détail",
    "missions.filter": "Filtrer par techno",
    "filter.all": "Tous",
    "missions.count_one": "{n} / {total} mission affichée",
    "missions.count_other": "{n} / {total} missions affichées",
    "filter.reset": "Tout afficher",
    "status.done": "Terminé",
    "status.wip": "En cours",
    "status.supervised": "Projet encadré",

    "modal.close": "Fermer la fenêtre",
    "modal.context": "Contexte",
    "modal.arch": "Architecture",
    "modal.solved": "Ce qui a été résolu",
    "modal.repo": "Code source sur GitHub",
    "modal.demo": "Démo en ligne",
    "modal.profile": "Mon profil GitHub",
    "modal.no_repo": "Le dépôt de ce projet n'est pas encore public : en attendant, tu retrouves mes autres projets sur mon profil.",

    "proj.m1.context": "Mon premier projet back-end : une API REST pour gérer une liste de tâches. Il m'a servi à comprendre le parcours complet d'une requête, de la route jusqu'à la base de données.",
    "proj.m1.arch": [
      "FastAPI : routes REST sur la ressource /tasks (lecture, création, modification, suppression)",
      "Pydantic : schémas de validation des données entrantes et sortantes",
      "MySQL : persistance des tâches",
      "Swagger UI : documentation interactive générée automatiquement"
    ],
    "proj.m1.solved": [
      "Rejeter proprement les requêtes invalides, avec des erreurs HTTP explicites",
      "Garder les données au-delà du redémarrage du serveur grâce à MySQL",
      "Tester l'API sans client externe grâce à la documentation Swagger"
    ],

    "proj.m2.context": "Une application de to-do complète pour relier les trois couches d'une application web : une interface dynamique, une API et une base de données.",
    "proj.m2.arch": [
      "Front : HTML, CSS et JavaScript natif, avec des appels fetch vers l'API",
      "API : FastAPI (routes CRUD et validation des données)",
      "Base de données : MySQL"
    ],
    "proj.m2.solved": [
      "Garder l'interface synchronisée avec la base : l'affichage se met à jour après chaque réponse de l'API",
      "Faire dialoguer le front et l'API (format JSON, CORS)",
      "Afficher des retours clairs à l'utilisateur en cas d'erreur"
    ],

    "proj.m3.context": "Mon portfolio personnel, conçu sans framework, avec un mini-terminal où le visiteur explore mon profil en tapant des commandes (help, skills, projects…).",
    "proj.m3.arch": [
      "HTML5 sémantique et CSS3 (variables, Grid, Flexbox)",
      "JavaScript natif : une fonction d'initialisation par fonctionnalité (terminal, filtres, modales, traduction)",
      "Site bilingue FR / EN, langue mémorisée dans le navigateur",
      "Hébergé via GitHub, avec une vérification automatique (GitHub Actions)"
    ],
    "proj.m3.solved": [
      "Rendre le site accessible : navigation au clavier, rôles ARIA, respect de prefers-reduced-motion",
      "Traduire toute la page, y compris les textes générés en JavaScript",
      "Garder une base légère : aucune dépendance, aucune étape de build"
    ],

    "skills.title": "Compétences",
    "skills.hint": "Survole ou touche un outil pour voir comment je l'utilise.",
    "skills.back": "Back-end",
    "skills.front": "Front-end",
    "skills.tools": "Environnement & Outils",
    "skill.python": "Mon langage principal : scripts, logique métier et APIs.",
    "skill.fastapi": "Je crée mes routes REST, la validation avec Pydantic et la documentation Swagger automatique.",
    "skill.mysql": "Je modélise les tables et je fais persister les données de mes APIs.",
    "skill.html": "Je structure mes pages avec un HTML sémantique et accessible.",
    "skill.css": "Mises en page Grid et Flexbox, variables CSS et animations, comme sur ce portfolio.",
    "skill.js": "Interactions en JavaScript natif, sans framework : menu, filtres, traduction.",
    "skill.vscode": "Mon éditeur au quotidien, relié à WSL pour développer directement dans Linux.",
    "skill.wsl": "Mon environnement de développement : terminal Linux, Python et Git sous Windows.",
    "skill.github": "Versionnement et hébergement de mes projets, avec l'historique des modifications.",

    "characters.title": "Personnages",
    "characters.intro": "Les visages de GTA 6 à Leonida : fiches courtes, sans spoiler.",
    "char.lucia.role": "Protagoniste",
    "char.lucia.desc": "Une des deux têtes d'affiche du jeu. Elle forme avec Jason un duo de hors-la-loi à Leonida.",
    "char.jason.role": "Protagoniste",
    "char.jason.desc": "L'autre tête d'affiche. Il voudrait une vie tranquille, mais les circonstances en décident autrement.",
    "char.cal.role": "Allié de Jason",
    "char.cal.desc": "Un proche de Jason, plutôt du genre à rester en retrait des coups de feu.",
    "char.boobie.role": "Homme d'affaires",
    "char.boobie.desc": "Figure de la vie nocturne de Vice City, connu pour ses affaires dans les clubs.",
    "char.dre.role": "Scène rap",
    "char.dre.desc": "Un nom de la scène rap locale, très présent sur les réseaux.",
    "char.raul.role": "Braqueur",
    "char.raul.desc": "Un spécialiste des braquages de banque, qui en a fait un art.",
    "char.brian.role": "Pègre locale",
    "char.brian.desc": "Un personnage de l'entourage de Jason et Cal, côté pègre de Leonida.",

    "audio.play": "Lancer la musique",
    "audio.pause": "Pause",
    "audio.original": "Écouter l'original",
    "audio.error": "Audio indisponible — réessayer",
    "audio.status_on": "Musique d'ambiance en lecture",
    "audio.status_off": "Musique d'ambiance en pause",
    "audio.next": "Piste suivante",
    "audio.tag": "Ambiance GTA VI · nuit néon",
    "audio.none": "Aucune musique choisie",
    "audio.none_hint": "Ajoute un fichier dans fr-playlist.js",

    "contact.title": "Contact",
    "contact.intro": "Une mission à me confier ? Écris-moi, je réponds vite.",
    "contact.email_label": "E-mail",
    "contact.copy": "Cliquer pour copier",
    "contact.copied": "Copié !",
    "contact.copy_error": "Copie impossible — sélectionne l'adresse",
    "contact.github_hint": "Voir mes dépôts →",

    "footer.text": "Fait avec du néon et du café.",
    "footer.nav_aria": "Raccourcis vers les sections",
    "footer.lang": "Langue : Français"
  },

  en: {
    "skip.link": "Skip to content",
    "nav.profile": "Profile",
    "nav.missions": "Missions",
    "nav.skills": "Skills",
    "nav.characters": "Characters",
    "nav.contact": "Contact",
    "top.aria": "Back to top",
    "nav.aria": "Main navigation",
    "nav.open": "Open menu",
    "nav.close": "Close menu",
    "lang.aria": "Switch language (currently: English)",

    "meta.title": "Portfolio — Vice City Edition",
    "meta.description": "Developer portfolio inspired by GTA 6: Vice City vibes, neon lights and sunset.",

    "hero.tag": "Welcome to Vice City",
    "hero.role": "Python Back-End / Junior Full-Stack Developer",
    "hero.subtitle": "APIs, databases and web interfaces — built cleanly, delivered with style.",
    "hero.cta1": "View missions",
    "hero.cta2": "Character sheet",

    "profile.title": "Character sheet",
    "profile.avatar_alt": "Illustration of Jason Duval, a GTA 6 character: a hard-eyed man in a blue palm-print shirt over a white T-shirt, aiming a pistol in front of Vice City's pastel skyscrapers",
    "profile.alias": "Alias: \"The Backend Kid\"",
    "profile.bio": "Developer passionate about Python and the web. I love designing robust APIs, structuring databases and bringing polished interfaces to life.",
    "profile.class": "Class",
    "profile.class_val": "Python Back-End / Junior Full-Stack Developer",
    "profile.base": "Base",
    "profile.weapon": "Main weapon",
    "profile.status": "Status",
    "profile.status_val": "Open to opportunities",
    "profile.cta": "Contact me",
    "tip.alias": "My dev nickname, GTA-style.",
    "tip.base": "My working environment: Ubuntu on WSL.",
    "tip.weapon": "The language I know best.",

    "missions.title": "Missions",
    "missions.m1": "Task management REST API: full CRUD, data validation and MySQL persistence.",
    "missions.m2": "Complete to-do app: dynamic web interface connected to an API and a database.",
    "missions.m3": "Personal portfolio with an interactive terminal to explore my profile from the command line.",
    "missions.demo": "Live demo",
    "missions.details": "View details",
    "missions.filter": "Filter by tech",
    "filter.all": "All",
    "missions.count_one": "{n} / {total} mission shown",
    "missions.count_other": "{n} / {total} missions shown",
    "filter.reset": "Show all",
    "status.done": "Done",
    "status.wip": "In progress",
    "status.supervised": "Supervised project",

    "modal.close": "Close dialog",
    "modal.context": "Context",
    "modal.arch": "Architecture",
    "modal.solved": "What I solved",
    "modal.repo": "Source code on GitHub",
    "modal.demo": "Live demo",
    "modal.profile": "My GitHub profile",
    "modal.no_repo": "This project's repository isn't public yet: in the meantime, you can find my other projects on my profile.",

    "proj.m1.context": "My first back-end project: a REST API to manage a task list. It taught me the full journey of a request, from the route down to the database.",
    "proj.m1.arch": [
      "FastAPI: REST routes on the /tasks resource (read, create, update, delete)",
      "Pydantic: validation schemas for incoming and outgoing data",
      "MySQL: task persistence",
      "Swagger UI: automatically generated interactive documentation"
    ],
    "proj.m1.solved": [
      "Cleanly rejecting invalid requests with explicit HTTP errors",
      "Keeping data across server restarts thanks to MySQL",
      "Testing the API without an external client thanks to Swagger docs"
    ],

    "proj.m2.context": "A complete to-do app to connect the three layers of a web application: a dynamic interface, an API and a database.",
    "proj.m2.arch": [
      "Front: plain HTML, CSS and JavaScript, with fetch calls to the API",
      "API: FastAPI (CRUD routes and data validation)",
      "Database: MySQL"
    ],
    "proj.m2.solved": [
      "Keeping the interface in sync with the database: the display updates after every API response",
      "Making the front end and the API talk to each other (JSON format, CORS)",
      "Showing clear feedback to the user when something fails"
    ],

    "proj.m3.context": "My personal portfolio, built without a framework, with a mini terminal where visitors explore my profile by typing commands (help, skills, projects…).",
    "proj.m3.arch": [
      "Semantic HTML5 and CSS3 (variables, Grid, Flexbox)",
      "Plain JavaScript: one init function per feature (terminal, filters, modals, translation)",
      "Bilingual FR / EN site, language remembered in the browser",
      "Hosted through GitHub, with automated checks (GitHub Actions)"
    ],
    "proj.m3.solved": [
      "Making the site accessible: keyboard navigation, ARIA roles, prefers-reduced-motion support",
      "Translating the whole page, including text generated in JavaScript",
      "Keeping a lightweight base: no dependency, no build step"
    ],

    "skills.title": "Skills",
    "skills.hint": "Hover or tap a tool to see how I use it.",
    "skills.back": "Back-end",
    "skills.front": "Front-end",
    "skills.tools": "Environment & Tools",
    "skill.python": "My main language: scripts, business logic and APIs.",
    "skill.fastapi": "I build REST routes, Pydantic validation and automatic Swagger documentation.",
    "skill.mysql": "I model tables and persist the data of my APIs.",
    "skill.html": "I structure my pages with semantic, accessible HTML.",
    "skill.css": "Grid and Flexbox layouts, CSS variables and animations, like on this portfolio.",
    "skill.js": "Plain JavaScript interactions, no framework: menu, filters, translation.",
    "skill.vscode": "My daily editor, connected to WSL to develop directly inside Linux.",
    "skill.wsl": "My development environment: Linux terminal, Python and Git on Windows.",
    "skill.github": "Versioning and hosting for my projects, with the full change history.",

    "characters.title": "Characters",
    "characters.intro": "The faces of GTA 6 in Leonida: short profiles, no spoilers.",
    "char.lucia.role": "Protagonist",
    "char.lucia.desc": "One of the game's two leads. She teams up with Jason as an outlaw duo in Leonida.",
    "char.jason.role": "Protagonist",
    "char.jason.desc": "The other lead. He wants an easy life, but circumstances keep getting in the way.",
    "char.cal.role": "Jason's ally",
    "char.cal.desc": "Someone close to Jason, more the type to stay out of the line of fire.",
    "char.boobie.role": "Businessman",
    "char.boobie.desc": "A Vice City nightlife figure, known for his dealings in the clubs.",
    "char.dre.role": "Rap scene",
    "char.dre.desc": "A name on the local rap scene, very active on social media.",
    "char.raul.role": "Bank robber",
    "char.raul.desc": "A bank-heist specialist who has turned robbery into an art.",
    "char.brian.role": "Local underworld",
    "char.brian.desc": "A figure in Jason and Cal's circle, on the Leonida underworld side.",

    "audio.play": "Play music",
    "audio.pause": "Pause",
    "audio.original": "Listen to original",
    "audio.error": "Audio unavailable — retry",
    "audio.status_on": "Ambient music playing",
    "audio.status_off": "Ambient music paused",
    "audio.next": "Next track",
    "audio.tag": "GTA VI ambience · neon night",
    "audio.none": "No music chosen",
    "audio.none_hint": "Add a file in fr-playlist.js",

    "contact.title": "Contact",
    "contact.intro": "Got a mission for me? Drop me a line, I reply fast.",
    "contact.email_label": "Email",
    "contact.copy": "Click to copy",
    "contact.copied": "Copied!",
    "contact.copy_error": "Couldn't copy — select the address",
    "contact.github_hint": "Browse my repos →",

    "footer.text": "Made with neon and coffee.",
    "footer.nav_aria": "Section shortcuts",
    "footer.lang": "Language: English"
  }
};

const DEFAULT_LANG = "fr";
const STORAGE_KEY = "portfolio-lang";

/** Langue sauvegardée par l'utilisateur, sinon français (défaut). */
function getInitialLang() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved && translations[saved]) return saved;
  } catch (_) { /* localStorage indisponible */ }
  return DEFAULT_LANG;
}

let currentLang = DEFAULT_LANG;

/** Traduit un libellé accessible selon la langue courante. */
function t(key) {
  return translations[currentLang][key];
}

/** Applique une langue à toute la page. */
function setLang(lang) {
  if (!translations[lang]) lang = DEFAULT_LANG;
  currentLang = lang;
  const dict = translations[lang];

  // Textes
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.dataset.i18n;
    if (dict[key] !== undefined) el.textContent = dict[key];
  });

  // Attribut alt des images
  document.querySelectorAll("[data-i18n-alt]").forEach((el) => {
    const key = el.dataset.i18nAlt;
    if (dict[key] !== undefined) el.setAttribute("alt", dict[key]);
  });

  // Libellés accessibles (aria-label)
  document.querySelectorAll("[data-i18n-aria]").forEach((el) => {
    const key = el.dataset.i18nAria;
    if (dict[key] !== undefined) el.setAttribute("aria-label", dict[key]);
  });

  document.documentElement.lang = lang;
  document.title = dict["meta.title"];
  const meta = document.querySelector('meta[name="description"]');
  if (meta) meta.setAttribute("content", dict["meta.description"]);

  // Bouton de langue : option active en surbrillance + état accessible
  document.querySelectorAll("#lang-toggle [data-lang]").forEach((opt) => {
    opt.classList.toggle("is-active", opt.dataset.lang === lang);
  });
  const toggle = document.getElementById("lang-toggle");
  if (toggle) toggle.setAttribute("aria-label", dict["lang.aria"]);

  // Indicateur de langue du footer
  const pill = document.getElementById("footer-lang-code");
  if (pill) pill.textContent = lang.toUpperCase();

  // Compteur du filtre (texte traduit)
  applyFilter();

  // Le libellé du bouton audio dépend de son état (lecture / pause / erreur)
  updateAudioUi();

  // Le libellé du burger dépend de son état (ouvert / fermé)
  syncBurgerLabel();

  try { localStorage.setItem(STORAGE_KEY, lang); } catch (_) { /* ignoré */ }
}

/* ==========================================================
   Menu mobile (< 800 px)
   ========================================================== */
const MOBILE_QUERY = window.matchMedia("(max-width: 800px)");

function syncBurgerLabel() {
  const burger = document.getElementById("nav-burger");
  if (!burger) return;
  const open = burger.getAttribute("aria-expanded") === "true";
  burger.setAttribute("aria-label", t(open ? "nav.close" : "nav.open"));
}

function setMenu(open) {
  const burger = document.getElementById("nav-burger");
  const links = document.getElementById("nav-links");
  if (!burger || !links) return;
  burger.setAttribute("aria-expanded", String(open));
  links.classList.toggle("is-open", open);
  const backdrop = document.getElementById("nav-backdrop");
  if (backdrop) backdrop.classList.toggle("is-open", open);
  syncBurgerLabel();
}

function initMobileMenu() {
  const burger = document.getElementById("nav-burger");
  const links = document.getElementById("nav-links");
  if (!burger || !links) return;

  burger.addEventListener("click", () => {
    setMenu(burger.getAttribute("aria-expanded") !== "true");
  });

  // Ferme le menu après un clic sur un lien
  links.addEventListener("click", (e) => {
    if (e.target.closest("a")) setMenu(false);
  });

  // Échap : ferme et rend le focus au burger
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && burger.getAttribute("aria-expanded") === "true") {
      setMenu(false);
      burger.focus();
    }
  });

  // Clic sur l'arrière-plan (backdrop) ou en dehors de la barre de navigation
  const backdrop = document.getElementById("nav-backdrop");
  if (backdrop) backdrop.addEventListener("click", () => setMenu(false));
  document.addEventListener("click", (e) => {
    if (!e.target.closest(".nav")) setMenu(false);
  });

  // Retour en desktop : on réinitialise
  MOBILE_QUERY.addEventListener("change", (e) => {
    if (!e.matches) setMenu(false);
  });
}

/* ==========================================================
   Scroll spy : surligne le lien de la section visible
   ========================================================== */
function initScrollSpy() {
  const links = [...document.querySelectorAll('.nav__links a[href^="#"]')];
  const byId = new Map(links.map((a) => [a.getAttribute("href").slice(1), a]));
  const sections = [...byId.keys()].map((id) => document.getElementById(id)).filter(Boolean);
  if (!sections.length || !("IntersectionObserver" in window)) return;

  const setActive = (id) => {
    links.forEach((a) => {
      const on = a.getAttribute("href") === "#" + id;
      a.classList.toggle("is-active", on);
      if (on) a.setAttribute("aria-current", "true"); else a.removeAttribute("aria-current");
    });
  };

  // Bande d'observation fine, au milieu haut du viewport
  const visible = new Set();
  const update = () => {
    // En bas de page, la dernière section (courte) peut ne jamais croiser la bande
    const atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4;
    // Sinon : section visible la plus haute ; aucune (Hero) => rien de surligné
    const current = atBottom ? sections[sections.length - 1] : sections.find((s) => visible.has(s.id));
    setActive(current ? current.id : "");
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((e) => (e.isIntersecting ? visible.add(e.target.id) : visible.delete(e.target.id)));
    update();
  }, { rootMargin: "-35% 0px -60% 0px" });

  sections.forEach((s) => observer.observe(s));
  window.addEventListener("scroll", update, { passive: true });
}

/* ==========================================================
   Contact : copie de l'e-mail en un clic
   ========================================================== */
async function copyText(text) {
  if (navigator.clipboard && window.isSecureContext) {
    await navigator.clipboard.writeText(text);
    return;
  }
  // Repli (http / file://)
  const ta = document.createElement("textarea");
  ta.value = text;
  ta.setAttribute("readonly", "");
  ta.style.cssText = "position:fixed;top:-100px;opacity:0";
  document.body.appendChild(ta);
  ta.select();
  const ok = document.execCommand("copy");
  ta.remove();
  if (!ok) throw new Error("copy failed");
}

function initCopyEmail() {
  const btn = document.getElementById("copy-email");
  const hint = document.getElementById("copy-hint");
  if (!btn || !hint) return;
  let timer;

  btn.addEventListener("click", async () => {
    let key = "contact.copied";
    try { await copyText(btn.dataset.email); } catch (_) { key = "contact.copy_error"; }
    hint.textContent = t(key);
    btn.classList.toggle("is-copied", key === "contact.copied");

    clearTimeout(timer);
    timer = setTimeout(() => {
      hint.textContent = t("contact.copy");   // relu la langue courante
      btn.classList.remove("is-copied");
    }, 2200);
  });
}

/* ==========================================================
   Barre de progression, retour en haut, parallaxe du Hero
   (un seul écouteur de scroll, limité à une exécution par frame)
   ========================================================== */
const REDUCED_MOTION = window.matchMedia("(prefers-reduced-motion: reduce)");

function initScrollUi() {
  const bar = document.getElementById("progress-bar");
  const toTop = document.getElementById("to-top");
  const hero = document.getElementById("hero");
  let ticking = false;

  const update = () => {
    ticking = false;
    const y = window.scrollY;
    const max = document.documentElement.scrollHeight - window.innerHeight;

    if (bar) bar.style.transform = "scaleX(" + (max > 0 ? Math.min(y / max, 1) : 0) + ")";
    if (toTop) toTop.classList.toggle("is-visible", y > 600);

    // Parallaxe : uniquement tant que le Hero est visible, jamais en reduced-motion
    if (hero && !REDUCED_MOTION.matches && y < hero.offsetHeight) {
      hero.style.setProperty("--py", y);
    }
  };

  window.addEventListener("scroll", () => {
    if (!ticking) { ticking = true; requestAnimationFrame(update); }
  }, { passive: true });
  window.addEventListener("resize", update);
  // Si la préférence change en cours de visite : on coupe / reprend la parallaxe
  REDUCED_MOTION.addEventListener("change", () => {
    if (REDUCED_MOTION.matches && hero) hero.style.removeProperty("--py");
    else update();
  });
  update();

  if (toTop) toTop.addEventListener("click", () => window.scrollTo({ top: 0 }));
}

/* ==========================================================
   Apparition au défilement (reveal)
   ========================================================== */
function initReveal() {
  if (REDUCED_MOTION.matches || !("IntersectionObserver" in window)) return;

  const targets = document.querySelectorAll(
    ".section__title, .contact__intro, .skills__hint, .characters__intro, .character, .filters, .profile, .profile__cta, .mission, .skill-group, .contact__card"
  );
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (!e.isIntersecting) return;
      e.target.classList.add("is-visible");
      observer.unobserve(e.target);
    });
  }, { threshold: 0.12, rootMargin: "0px 0px -6% 0px" });

  targets.forEach((el) => {
    // Léger décalage entre frères (cartes d'une même grille)
    const index = [...el.parentElement.children].indexOf(el);
    el.style.setProperty("--d", (index % 4) * 0.08 + "s");
    el.classList.add("reveal");
    observer.observe(el);
  });
}

/* ==========================================================
   Infobulles de la fiche : survol / focus en CSS, clic ou tap ici
   ========================================================== */
function initTips() {
  const tips = [...document.querySelectorAll(".has-tip")];
  if (!tips.length) return;
  const closeAll = (except) => tips.forEach((t) => { if (t !== except) t.classList.remove("is-open"); });

  tips.forEach((el) => {
    el.addEventListener("click", () => {
      closeAll(el);
      el.classList.toggle("is-open");
    });
  });
  document.addEventListener("click", (e) => { if (!e.target.closest(".has-tip")) closeAll(); });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") closeAll(); });
}

/* ==========================================================
   Missions : filtres par technologie
   ========================================================== */
let currentFilter = "all";

/** Affiche/masque les cartes selon le filtre et met à jour le compteur. */
function applyFilter() {
  const cards = document.querySelectorAll(".mission");
  let shown = 0;

  cards.forEach((card) => {
    const techs = (card.dataset.tech || "").split(" ");
    const match = currentFilter === "all" || techs.includes(currentFilter);
    const wasHidden = card.classList.contains("is-filtered-out");
    card.classList.toggle("is-filtered-out", !match);
    if (!match) return;
    shown++;
    if (wasHidden && !REDUCED_MOTION.matches) {   // petite animation de ré-apparition (jamais en reduced-motion)
      card.classList.add("pop-in");
      card.addEventListener("animationend", () => card.classList.remove("pop-in"), { once: true });
    }
  });

  const count = document.getElementById("filters-count");
  if (count) count.textContent = t(shown === 1 ? "missions.count_one" : "missions.count_other").replace("{n}", shown).replace("{total}", cards.length);

  // « Tout afficher » : visible uniquement quand un filtre est actif
  const reset = document.getElementById("filters-reset");
  if (reset) reset.hidden = currentFilter === "all";
}

function initFilters() {
  const buttons = [...document.querySelectorAll(".filter")];
  buttons.forEach((btn) => {
    btn.addEventListener("click", () => {
      currentFilter = btn.dataset.filter;
      buttons.forEach((b) => {
        const on = b === btn;
        b.classList.toggle("is-active", on);
        b.setAttribute("aria-pressed", String(on));
      });
      applyFilter();
    });
  });

  const reset = document.getElementById("filters-reset");
  if (reset) reset.addEventListener("click", () => {
    const all = buttons.find((b) => b.dataset.filter === "all");
    if (all) { all.click(); all.focus(); }   // le bouton se masque : on rend le focus au filtre « Tous »
  });
}

/* ==========================================================
   Missions : fenêtre de détails (<dialog> natif)
   Échap, piège à focus et arrière-plan inerte gérés par le navigateur
   ========================================================== */
const GITHUB_PROFILE = "https://github.com/Amaterasu-leox";

// Données non traduites ; les textes sont dans le dictionnaire (clés proj.<id>.*)
const PROJECTS = {
  m1: { name: "Task Manager API", status: "wip", tech: ["Python", "FastAPI", "MySQL"],
        repo: GITHUB_PROFILE + "/task-manager-api" },
  m2: { name: "Full-Stack To-Do App", status: "supervised", tech: ["HTML/CSS/JS", "FastAPI", "MySQL"],
        repo: null },
  m3: { name: "Portfolio & Terminal", status: "done", tech: ["HTML/CSS/JS", "GitHub"],
        repo: GITHUB_PROFILE + "/portfolio-leo", demo: "https://amaterasu-leox.github.io/portfolio-leo/" }
};

function makeLink(href, label, primary) {
  const a = document.createElement("a");
  a.href = href;
  a.target = "_blank";
  a.rel = "noopener noreferrer";
  a.className = "btn " + (primary ? "btn--primary" : "btn--ghost");
  a.textContent = label;
  return a;
}

function fillList(id, items) {
  const ul = document.getElementById(id);
  ul.replaceChildren(...items.map((text) => {
    const li = document.createElement("li");
    li.textContent = text;
    return li;
  }));
}

/** Remplit la fenêtre avec le projet demandé, dans la langue courante (textContent uniquement). */
function renderModal(id) {
  const p = PROJECTS[id];
  if (!p) return;

  const status = document.getElementById("modal-status");
  status.className = "modal__status status-tag status-tag--" + p.status;
  status.textContent = t("status." + p.status);

  document.getElementById("modal-title").textContent = p.name;
  document.getElementById("modal-tags").replaceChildren(...p.tech.map((name) => {
    const li = document.createElement("li");
    li.textContent = name;
    return li;
  }));
  document.getElementById("modal-context").textContent = t("proj." + id + ".context");
  fillList("modal-arch", t("proj." + id + ".arch"));
  fillList("modal-solved", t("proj." + id + ".solved"));

  const links = document.getElementById("modal-links");
  links.replaceChildren();
  if (p.repo) {
    links.append(makeLink(p.repo, t("modal.repo"), true));
  } else {
    links.append(makeLink(GITHUB_PROFILE, t("modal.profile"), true));
  }
  if (p.demo) links.append(makeLink(p.demo, t("modal.demo"), false));
  if (!p.repo) {
    const note = document.createElement("p");
    note.className = "modal__note";
    note.textContent = t("modal.no_repo");
    links.append(note);
  }
}

function initModal() {
  const dlg = document.getElementById("project-modal");
  const openers = document.querySelectorAll("[data-open]");
  if (!dlg || typeof dlg.showModal !== "function") {   // très vieux navigateur : on garde le lien GitHub
    openers.forEach((b) => { b.hidden = true; });
    return;
  }
  let lastTrigger = null;
  let downOnBackdrop = false;

  openers.forEach((btn) => {
    btn.addEventListener("click", () => {
      lastTrigger = btn;
      renderModal(btn.dataset.open);
      dlg.querySelector(".modal__panel").scrollTop = 0;
      try {
        dlg.showModal();                    // le focus va sur le bouton Fermer
        document.body.classList.add("is-modal");
      } catch (_) {
        document.body.classList.remove("is-modal");   // jamais de page bloquée si l'ouverture échoue
      }
    });
  });

  document.getElementById("modal-close").addEventListener("click", () => dlg.close());

  // Clic sur le fond (::backdrop) : la cible est le <dialog> lui-même.
  // L'appui ET le relâchement doivent avoir lieu sur le fond : sélectionner du texte
  // dans la fenêtre puis relâcher en dehors ne la ferme pas.
  dlg.addEventListener("pointerdown", (e) => { downOnBackdrop = e.target === dlg; });
  dlg.addEventListener("click", (e) => {
    if (e.target === dlg && downOnBackdrop) dlg.close();
    downOnBackdrop = false;
  });

  // Échap, bouton ou fond : tous passent par l'événement close
  dlg.addEventListener("close", () => {
    document.body.classList.remove("is-modal");
    if (lastTrigger && lastTrigger.isConnected) lastTrigger.focus();   // le focus revient sur la carte d'origine
  });
}

/* ==========================================================
   Musique d'ambiance
   - Jamais de lecture automatique : démarre uniquement au clic
   - Volume modéré par défaut ; erreurs de chargement gérées sans rien casser
   ========================================================== */
const AUDIO_VOLUME = 0.25;
// Piste cible (fichiers à déposer en local, ignorés par Git). Le 1er format lisible est utilisé.
// Chemins RELATIFS, casse exacte (GitHub Pages est sensible à la casse).
const AUDIO_SOURCES = [
  { src: "assets/audio/flower-in-a-hurricane.mp3", type: "audio/mpeg" },
  { src: "assets/audio/flower-in-a-hurricane.wav", type: "audio/wav" }
];
let audioState = "idle";   // idle | playing | paused | error

/** Met à jour le libellé et l'apparence du bouton (appelée aussi au changement de langue). */
function updateAudioUi() {
  const btn = document.getElementById("audio-toggle");
  const label = document.getElementById("audio-label");
  if (!btn || !label) return;
  const key = audioState === "playing" ? "audio.pause" : audioState === "error" ? "audio.error" : "audio.play";
  label.textContent = t(key);
  btn.classList.toggle("is-playing", audioState === "playing");
  btn.classList.toggle("is-error", audioState === "error");
  // Playlist d'ambiance (fr-playlist.js) : titre et genre dans la langue active
  if (window.FrPlaylist) window.FrPlaylist.render();
}

function setAudioState(state) {
  audioState = state;
  updateAudioUi();
  // Annonce vocale uniquement lors d'un vrai changement d'état (pas au changement de langue)
  const status = document.getElementById("audio-status");
  if (!status) return;
  const msg = { playing: "audio.status_on", paused: "audio.status_off", error: "audio.error" }[state];
  status.textContent = msg ? t(msg) : "";
}

function initAudio() {
  const audio = document.getElementById("ambient-audio");
  const btn = document.getElementById("audio-toggle");
  if (!audio || !btn) return;
  // La playlist d'ambiance (fr-playlist.js) pilote le lecteur : on n'installe pas un second gestionnaire.
  // Sans ce script, ce lecteur d'origine (AUDIO_SOURCES) reste le repli.
  if (window.FR_PLAYLIST_ACTIVE) return;
  audio.volume = AUDIO_VOLUME;

  // preload="none" (dans le HTML) : rien n'est téléchargé avant le clic.
  // Les sources sont essayées UNE PAR UNE avec src + play() : si une source échoue (404, serveur qui
  // renvoie une page HTML à la place du fichier, format illisible…), on passe à la suivante.
  // Un jeu de <source> ne le garantit pas : une fois un fichier "trouvé", un échec de décodage
  // bloque la lecture sans essayer les sources suivantes.
  let index = 0;       // source actuellement retenue
  let loaded = false;  // audio.src est posé

  /** Charge et lance la lecture en essayant chaque source à partir de `index`. */
  async function playFromSources() {
    let lastErr = null;
    for (; index < AUDIO_SOURCES.length; index++) {
      const { src } = AUDIO_SOURCES[index];
      if (!loaded || !audio.src.endsWith(src)) { audio.src = src; audio.load(); loaded = true; }
      try {
        await audio.play();
        return;                                               // succès : `index` reste sur la bonne source
      } catch (err) {
        if (err && (err.name === "AbortError" || err.name === "NotAllowedError")) throw err;
        lastErr = err;
        console.info("[audio] source ignorée (essai suivant) :", src, "-", err && err.name);
      }
    }
    index = 0; loaded = false;                                // prochain essai : tout reprendre
    throw lastErr || new Error("aucune source audio");
  }

  // Erreur en cours de lecture (réseau coupé, fichier corrompu…). Pendant le chargement initial,
  // c'est playFromSources() qui gère les échecs : on ne les compte pas deux fois.
  let busy = false;    // évite les play() concurrents (double clic / double tap)
  audio.addEventListener("error", () => {
    if (busy) return;
    console.warn("[audio] erreur du lecteur | source :", audio.currentSrc, "| code :", audio.error && audio.error.code);
    index = 0; loaded = false;
    setAudioState("error");
  });

  // Le bouton suit l'état réel du lecteur : touches multimédia, écran verrouillé,
  // appel entrant ou pause système sur mobile changent la lecture sans passer par notre clic.
  audio.addEventListener("playing", () => { if (audioState !== "playing") setAudioState("playing"); });
  audio.addEventListener("pause", () => { if (audioState === "playing") setAudioState("paused"); });

  btn.addEventListener("click", async () => {
    if (busy) return;
    if (!audio.paused) {                       // lecture en cours (ou démarrage) -> pause
      audio.pause();
      setAudioState("paused");
      return;
    }
    busy = true;
    try {
      await playFromSources();
      setAudioState("playing");
    } catch (err) {
      if (err && err.name === "AbortError") return;           // play() interrompu par un pause()/load()
      // NotAllowedError : lecture refusée par le navigateur ; autre : aucune source lisible
      console.warn("[audio] lecture impossible :", err && err.name, err && err.message);
      setAudioState(err && err.name === "NotAllowedError" ? "paused" : "error");
    } finally {
      busy = false;
    }
  });
}

/* ==========================================================
   Raccourcis clavier + easter egg
   - Échap : déjà géré (<dialog> natif, menu mobile, infobulles) : rien à ajouter ici
   - Espace : lecture / pause de la musique (sauf si un champ ou un bouton a le focus)
   - Saisie de VICECITY : notification façon code de triche GTA
   ========================================================== */
const CHEAT_CODE = "VICECITY";
const CHEAT_MESSAGE = "CHEAT ACTIVATED — RESPECT +";

function initShortcuts() {
  const audioBtn = document.getElementById("audio-toggle");
  // Éléments qui gèrent déjà l'espace ou la saisie : on ne touche à rien
  const INTERACTIVE = "input, textarea, select, button, a[href], summary, [contenteditable], [role='button']";
  const isTyping = (el) => !!el && !!el.closest && !!el.closest("input, textarea, select, [contenteditable]");

  let toast = null, hideTimer = 0;
  const showCheat = () => {
    if (!toast) {
      toast = document.createElement("div");
      toast.className = "cheat-toast";
      toast.setAttribute("role", "status");
      document.body.appendChild(toast);
    }
    toast.textContent = CHEAT_MESSAGE;      // réécrit pour que le lecteur d'écran l'annonce à chaque fois
    void toast.offsetWidth;                 // relance la transition si déjà visible
    toast.classList.add("is-visible");
    clearTimeout(hideTimer);
    hideTimer = setTimeout(() => toast.classList.remove("is-visible"), 3200);
  };

  let typed = "";
  document.addEventListener("keydown", (e) => {
    if (e.defaultPrevented || e.ctrlKey || e.metaKey || e.altKey) return;

    // Espace : lecture / pause
    if (e.code === "Space" || e.key === " ") {
      if (e.repeat || !audioBtn) return;
      if (e.target.closest && e.target.closest(INTERACTIVE)) return;
      if (document.querySelector("dialog[open]")) return;   // pas de musique « derrière » une modale
      e.preventDefault();                                   // pas de défilement de la page
      audioBtn.click();                                     // même chemin que le clic : gestion d'erreur incluse
      return;
    }

    // Easter egg : on n'écoute pas pendant la saisie dans un champ
    if (isTyping(e.target) || e.key.length !== 1) return;
    typed = (typed + e.key.toUpperCase()).slice(-CHEAT_CODE.length);
    if (typed === CHEAT_CODE) {
      typed = "";
      showCheat();
    }
  });
}

document.addEventListener("DOMContentLoaded", () => {
  setLang(getInitialLang());
  initMobileMenu();
  initScrollSpy();
  initScrollUi();
  initReveal();
  initTips();
  initFilters();
  initModal();
  // L'audio est un bonus : s'il échoue, le reste du site doit continuer à fonctionner
  try { initAudio(); } catch (_) { /* ignoré */ }
  initCopyEmail();
  initShortcuts();

  const toggle = document.getElementById("lang-toggle");
  if (toggle) {
    toggle.addEventListener("click", () => {
      setLang(currentLang === "fr" ? "en" : "fr");
    });
  }
});

/* ==========================================================================
   Kevin Diakité — Portfolio
   Interactions + i18n FR/EN. Vanilla JS, no dependencies.
   ========================================================================== */
(() => {
  'use strict';

  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ------------------------------------------------------------------ */
  /* Nav state                                                          */
  /* ------------------------------------------------------------------ */
  const nav = $('#siteNav');
  const onScroll = () => {
    if (nav) nav.classList.toggle('is-scrolled', window.scrollY > 8);
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ------------------------------------------------------------------ */
  /* Mobile menu                                                        */
  /* ------------------------------------------------------------------ */
  const menuBtn = $('#menuBtn');
  const mobileMenu = $('#mobileMenu');

  const setMenu = (open) => {
    if (!menuBtn || !mobileMenu) return;
    menuBtn.classList.toggle('is-open', open);
    menuBtn.setAttribute('aria-expanded', String(open));
    const label = dictionaries?.[lang]?.[open ? 'nav.close' : 'nav.open'];
    menuBtn.setAttribute('aria-label', label || (open ? 'Fermer le menu' : 'Ouvrir le menu'));
    mobileMenu.classList.toggle('is-open', open);
    mobileMenu.setAttribute('aria-hidden', String(!open));
    document.body.style.overflow = open ? 'hidden' : '';
    if (open) {
      const first = mobileMenu.querySelector('a');
      if (first) first.focus({ preventScroll: true });
    }
  };

  menuBtn?.addEventListener('click', () => setMenu(!mobileMenu.classList.contains('is-open')));
  $$('a', mobileMenu || document.createElement('div')).forEach((a) => {
    a.addEventListener('click', () => setMenu(false));
  });

  /* ------------------------------------------------------------------ */
  /* Section highlighting                                               */
  /* ------------------------------------------------------------------ */
  const navLinks = $$('.nav-link');
  const sections = navLinks
    .map((link) => document.getElementById(link.dataset.section))
    .filter(Boolean);

  const setActive = () => {
    const marker = window.scrollY + window.innerHeight * 0.45;
    let current = null;
    sections.forEach((section) => {
      if (section.offsetTop <= marker) current = section;
    });
    navLinks.forEach((link) => {
      link.classList.toggle('is-active', !!current && link.dataset.section === current.id);
    });
  };
  window.addEventListener('scroll', setActive, { passive: true });
  setActive();

  /* ------------------------------------------------------------------ */
  /* Reveal on scroll                                                   */
  /* ------------------------------------------------------------------ */
  const revealEls = $$('.reveal');
  if ('IntersectionObserver' in window && !reduced) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-in');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1, rootMargin: '0px 0px -6% 0px' });
    revealEls.forEach((el) => io.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add('is-in'));
  }

  /* ------------------------------------------------------------------ */
  /* Counters                                                           */
  /* ------------------------------------------------------------------ */
  const animateCount = (el) => {
    const target = parseInt(el.dataset.count, 10) || 0;
    if (reduced) { el.textContent = String(target); return; }
    const start = performance.now();
    const duration = 1100;
    const step = (now) => {
      const t = Math.min((now - start) / duration, 1);
      el.textContent = String(Math.round(target * (1 - Math.pow(1 - t, 3))));
      if (t < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  };

  if ('IntersectionObserver' in window) {
    const cio = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) { animateCount(entry.target); cio.unobserve(entry.target); }
      });
    }, { threshold: 0.6 });
    $$('[data-count]').forEach((el) => cio.observe(el));
  } else {
    $$('[data-count]').forEach(animateCount);
  }

  /* ------------------------------------------------------------------ */
  /* i18n                                                               */
  /* ------------------------------------------------------------------ */
  const fr = {
    'a11y.skip': 'Aller au contenu',

    'nav.about': 'À propos',
    'nav.work': 'Projets',
    'nav.journey': 'Parcours',
    'nav.stack': 'Stack',
    'nav.contact': 'Contact',
    'nav.cta': 'Me contacter',
    'nav.menuTitle': 'Navigation',
    'nav.menuContact': 'Me retrouver',
    'nav.open': 'Ouvrir le menu',
    'nav.close': 'Fermer le menu',

    'hero.status': 'Disponible · stage alterné 2027',
    'hero.role': 'Ingénieur Data & IA',
    'hero.mobility': 'Mobilité France entière',
    'hero.leadStrong': 'Je livre des systèmes, pas des notebooks.',
    'hero.lead': 'Pipelines, modèles de scoring et agents LLM en production — trois ans chez Synelia pour Orange Côte d’Ivoire, aujourd’hui en MSc Big Data & IA à Epitech Lyon.',
    'hero.ctaWork': 'Voir mes projets',
    'hero.ctaCv': 'Télécharger le CV',
    'hero.expLabel': 'Expérience',
    'hero.expLink': 'Parcours complet',
    'hero.metrics': 'Résultats clés',

    'w1.label': 'Qualité de prédiction',
    'w1.sub': 'R² 0,97 · 1M+ lignes',
    'w2.label': 'Temps de diagnostic',
    'w2.sub': '15–40 min → < 2 min',
    'w3.label': 'Endpoints Nyuman',
    'w3.sub': 'd’autres API depuis',
    'w4.label': 'Paiements suivis',
    'w4.sub': 'FCFA ≈ 1,5 M€ · S1 2026',

    'about.kicker': 'À propos',
    'about.title': 'Ingénieur, pas seulement data scientist.',
    'about.p1': 'Je pars de données mal structurées et je livre des systèmes que les équipes utilisent vraiment. Chez Synelia, pour Orange Côte d’Ivoire, mes contrôles SQL couvrent 80 % de la base clients et mon agent de diagnostic a réduit de 90 % le temps d’analyse des incidents.',
    'about.p2': 'Mon terrain de jeu : les pipelines, les modèles et les agents qui doivent tourner demain matin. J’aime le moment où une métrique cesse d’être un chiffre et devient une décision.',
    'about.p3': 'Basé à Villeurbanne, mobilité partout en France. Français natif, anglais professionnel.',
    'about.cta': 'Travaillons ensemble',
    'about.role': 'Ingénieur Data & IA',
    'about.locLabel': 'Localisation',
    'about.loc': 'Villeurbanne, France',
    'about.mobilityLabel': 'Mobilité',
    'about.mobility': 'France entière',
    'about.langLabel': 'Langues',
    'about.lang': 'Français, anglais',
    'about.searchLabel': 'Recherche',
    'about.search': 'Stage alterné',
    'about.availLabel': 'Disponibilité',
    'about.avail': '2027',
    'about.stat1': 'ans d’expérience',
    'about.stat2': '% de qualité (R²)',

    'work.kicker': 'Projets sélectionnés',
    'work.title': 'Des projets qui tournent, pas des démos.',
    'work.moreTitle': 'Et aussi',
    'work.moreNote': 'livrés, testés, documentés',

    'p1.context': 'Orange Côte d’Ivoire',
    'p1.title': 'Agent de diagnostic fibre',
    'p1.desc': 'Un agent qui enchaîne les appels d’outils, classe chaque incident par cause racine et bascule sur un repli déterministe si le LLM échoue.',
    'p1.m1': 'temps de diagnostic',
    'p1.m2': 'incidents anticipés',
    'p2.context': 'Ma Box Orange',
    'p2.title': 'Scoring du prix d’intervention',
    'p2.desc': 'Modèle de régression intégré à l’application Ma Box Orange, validé par validation croisée sur plus d’un million de lignes.',
    'p2.m1': 'vs 51 % baseline',
    'p2.m2': 'paiements S1 2026',
    'p3.context': 'Nyuman',
    'p3.title': 'Marketplace clients / coiffeuses',
    'p3.desc': 'Architecture backend et 65 endpoints pour une marketplace en production : paiements, notifications, réservations.',
    'p3.m1': 'endpoints livrés',
    'p3.m2': 'réservations le 1er mois',
    'p4.context': 'Epitech Lyon',
    'p4.title': 'Citiz Helper — pipeline Médaillon',
    'p4.desc': 'Pipeline Bronze / Silver / Gold sur 4 sources ouvertes, pour scorer 8 032 sites candidats et simuler 10 scénarios d’implantation.',
    'p4.m1': 'sites scorés',
    'p4.m2': 'sources ouvertes',

    'work.m1': '— gestion de copropriété',
    'work.m2': '— télémédecine, hackathon AWS',
    'work.m3': '— application du festival',
    'work.m4': '— détection par vision',

    'journey.kicker': 'Parcours',
    'journey.title': 'Trois ans à livrer, et ça continue.',
    'journey.exp': 'Expérience',
    'journey.edu': 'Formation',
    'journey.lang': 'Langues',
    'journey.now': 'aujourd’hui',
    'journey.j1role': 'Responsable produit & technique',
    'journey.j1place': 'Lyon / remote',
    'journey.j1b1': 'Architecture backend (FastAPI, PostgreSQL, Redis) et 65 endpoints d’une marketplace déployée avec GitHub Actions.',
    'journey.j1b2': 'Paiements Paystack, notifications, parcours complet de la recherche à la réservation.',
    'journey.j1b3': '20+ prestataires et 100 réservations dès le premier mois.',
    'journey.j2role': 'Ingénieur Data & IA — freelance',
    'journey.j2place': 'Orange Côte d’Ivoire, Abidjan / remote',
    'journey.j2b1': 'Scoring du prix d’une intervention : R² de 97 % contre 51 % pour la règle en place, sur plus d’un million de lignes.',
    'journey.j2b2': 'Agent de diagnostic fibre (Mastra, Kafka, Elasticsearch) : diagnostic de 15–40 min à moins de 2 min.',
    'journey.j2b3': 'Contrôles SQL quotidiens sur 80 % de la base clients, 35 % de comptes mal configurés détectés.',
    'journey.j2b4': 'Consolidation de 4 sources clients, de 30 s à 10 s, avec schéma commun et contrôles de cohérence.',
    'journey.edu1tag': 'En cours',
    'journey.edu2': 'Licence Informatique — Génie Logiciel',
    'journey.fr': 'Français',
    'journey.frLevel': 'Natif',
    'journey.en': 'Anglais',
    'journey.enLevel': 'Professionnel',

    'stack.kicker': 'Stack',
    'stack.title': 'Les outils changent. La rigueur reste.',
    'stack.g1': 'Data & IA',
    'stack.g1d': 'Pipelines, modélisation et agents qui doivent tenir en production.',
    'stack.g2': 'Backend & Frontend',
    'stack.g2d': 'Des interfaces et des API qui vont vite, ensemble.',
    'stack.g3': 'Infra & Cloud',
    'stack.g3d': 'Le déploiement fait partie du produit.',
    'stack.g4': 'Pratiques',
    'stack.g4d': 'La partie invisible qui évite les régressions.',
    'stack.t1': 'Tests unitaires',
    'stack.t2': 'Revues de code',
    'stack.t3': 'Documentation',
    'stack.t4': 'Agile',
    'stack.t5': 'Cadrage métier',

    'contact.kicker': 'Contact',
    'contact.titleA': 'Un problème à résoudre ?',
    'contact.titleB': 'Parlons-en.',
    'contact.lead': 'Je cherche un stage alterné partout en France — et je réponds vite.',
    'contact.email': 'Écrire un email',
    'contact.copy': 'Copier l’email',
    'contact.cvTitle': 'CV',
    'contact.cvNote': 'Choisir une version',

    'footer.note': 'Conçu à Lyon · Sans framework',
    'footer.top': 'Retour en haut',

    'modal.context': 'Contexte',
    'modal.approach': 'Ce que j’ai fait',
    'modal.result': 'Résultat',
    'modal.close': 'Fermer',
    'modal.visit': 'Voir le site',
    'toast.copied': 'Email copié',
    'toast.failed': 'Copie impossible — sélectionnez l’email'
  };

  const en = {
    'a11y.skip': 'Skip to content',

    'nav.about': 'About',
    'nav.work': 'Work',
    'nav.journey': 'Journey',
    'nav.stack': 'Stack',
    'nav.contact': 'Contact',
    'nav.cta': 'Get in touch',
    'nav.menuTitle': 'Navigation',
    'nav.menuContact': 'Find me',
    'nav.open': 'Open menu',
    'nav.close': 'Close menu',

    'hero.status': 'Available · 2027 alternating internship',
    'hero.role': 'Data & AI Engineer',
    'hero.mobility': 'Open to relocate across France',
    'hero.leadStrong': 'I ship systems, not notebooks.',
    'hero.lead': 'Pipelines, scoring models and LLM agents in production — three years at Synelia for Orange Côte d’Ivoire, now in the MSc Big Data & AI at Epitech Lyon.',
    'hero.ctaWork': 'See my work',
    'hero.ctaCv': 'Download résumé',
    'hero.expLabel': 'Experience',
    'hero.expLink': 'Full journey',
    'hero.metrics': 'Key results',

    'w1.label': 'Prediction quality',
    'w1.sub': 'R² 0.97 · 1M+ rows',
    'w2.label': 'Diagnosis time',
    'w2.sub': '15–40 min → < 2 min',
    'w3.label': 'Nyuman endpoints',
    'w3.sub': 'more APIs since',
    'w4.label': 'Payments tracked',
    'w4.sub': 'FCFA ≈ €1.5M · H1 2026',

    'about.kicker': 'About',
    'about.title': 'An engineer, not just a data scientist.',
    'about.p1': 'I start from messy data and ship systems teams actually use. At Synelia, for Orange Côte d’Ivoire, my SQL checks cover 80% of the customer base and my diagnostic agent cut incident analysis time by 90%.',
    'about.p2': 'My playground: pipelines, models and agents that have to be running tomorrow morning. I love the moment a metric stops being a number and becomes a decision.',
    'about.p3': 'Based in Villeurbanne, open to relocation across France. Native French, professional English.',
    'about.cta': 'Let’s work together',
    'about.role': 'Data & AI Engineer',
    'about.locLabel': 'Location',
    'about.loc': 'Villeurbanne, France',
    'about.mobilityLabel': 'Mobility',
    'about.mobility': 'Nationwide (France)',
    'about.langLabel': 'Languages',
    'about.lang': 'French, English',
    'about.searchLabel': 'Looking for',
    'about.search': 'Alternating internship',
    'about.availLabel': 'Availability',
    'about.avail': '2027',
    'about.stat1': 'years of experience',
    'about.stat2': '% prediction quality (R²)',

    'work.kicker': 'Selected work',
    'work.title': 'Projects that run, not demos.',
    'work.moreTitle': 'Also',
    'work.moreNote': 'shipped, tested, documented',

    'p1.context': 'Orange Côte d’Ivoire',
    'p1.title': 'Fiber diagnostic agent',
    'p1.desc': 'An agent that chains tool calls, classifies every incident by root cause, and falls back to a deterministic path if the LLM fails.',
    'p1.m1': 'diagnosis time',
    'p1.m2': 'incidents anticipated',
    'p2.context': 'Ma Box Orange',
    'p2.title': 'Intervention pricing model',
    'p2.desc': 'A regression model shipped inside the Ma Box Orange app, cross-validated on over a million rows.',
    'p2.m1': 'vs 51% baseline',
    'p2.m2': 'payments H1 2026',
    'p3.context': 'Nyuman',
    'p3.title': 'Clients / stylists marketplace',
    'p3.desc': 'Backend architecture and 65 endpoints for a live marketplace: payments, notifications, bookings.',
    'p3.m1': 'endpoints shipped',
    'p3.m2': 'bookings in month one',
    'p4.context': 'Epitech Lyon',
    'p4.title': 'Citiz Helper — medallion pipeline',
    'p4.desc': 'A Bronze / Silver / Gold pipeline over 4 open datasets, scoring 8,032 candidate sites and simulating 10 placement scenarios.',
    'p4.m1': 'sites scored',
    'p4.m2': 'open datasets',

    'work.m1': '— property management',
    'work.m2': '— telemedicine, AWS hackathon',
    'work.m3': '— festival app',
    'work.m4': '— vision-based detection',

    'journey.kicker': 'Journey',
    'journey.title': 'Three years of shipping, and counting.',
    'journey.exp': 'Experience',
    'journey.edu': 'Education',
    'journey.lang': 'Languages',
    'journey.now': 'now',
    'journey.j1role': 'Product & technical lead',
    'journey.j1place': 'Lyon / remote',
    'journey.j1b1': 'Backend architecture (FastAPI, PostgreSQL, Redis) and 65 endpoints for a marketplace deployed with GitHub Actions.',
    'journey.j1b2': 'Paystack payments, notifications, a complete journey from search to booking.',
    'journey.j1b3': '20+ providers and 100 bookings in the first month.',
    'journey.j2role': 'Data & AI engineer — freelance',
    'journey.j2place': 'Orange Côte d’Ivoire, Abidjan / remote',
    'journey.j2b1': 'Intervention pricing model: R² of 97% versus 51% for the existing rule, on over a million rows.',
    'journey.j2b2': 'Fiber diagnostic agent (Mastra, Kafka, Elasticsearch): diagnosis from 15–40 min down to under 2 min.',
    'journey.j2b3': 'Daily SQL checks on 80% of the customer base, 35% of misconfigured accounts detected.',
    'journey.j2b4': 'Consolidation of 4 customer sources, from 30s to 10s, with a shared schema and consistency checks.',
    'journey.edu1tag': 'In progress',
    'journey.edu2': 'BSc Computer Science — Software Engineering',
    'journey.fr': 'French',
    'journey.frLevel': 'Native',
    'journey.en': 'English',
    'journey.enLevel': 'Professional',

    'stack.kicker': 'Stack',
    'stack.title': 'Tools change. Rigor stays.',
    'stack.g1': 'Data & AI',
    'stack.g1d': 'Pipelines, modelling and agents that must hold up in production.',
    'stack.g2': 'Backend & Frontend',
    'stack.g2d': 'Interfaces and APIs that move fast, together.',
    'stack.g3': 'Infra & Cloud',
    'stack.g3d': 'Deployment is part of the product.',
    'stack.g4': 'Practices',
    'stack.g4d': 'The invisible work that prevents regressions.',
    'stack.t1': 'Unit testing',
    'stack.t2': 'Code reviews',
    'stack.t3': 'Documentation',
    'stack.t4': 'Agile',
    'stack.t5': 'Stakeholder discovery',

    'contact.kicker': 'Contact',
    'contact.titleA': 'Got a problem to solve?',
    'contact.titleB': 'Let’s talk.',
    'contact.lead': 'I’m looking for an alternating internship anywhere in France — and I reply fast.',
    'contact.email': 'Send an email',
    'contact.copy': 'Copy email',
    'contact.cvTitle': 'Résumé',
    'contact.cvNote': 'Pick a version',

    'footer.note': 'Designed in Lyon · No framework',
    'footer.top': 'Back to top',

    'modal.context': 'Context',
    'modal.approach': 'What I did',
    'modal.result': 'Outcome',
    'modal.close': 'Close',
    'modal.visit': 'Visit website',
    'toast.copied': 'Email copied',
    'toast.failed': 'Copy failed — select the email'
  };

  const dictionaries = { fr, en };
  const originals = new WeakMap();
  let lang = 'fr';

  try { lang = localStorage.getItem('kd-lang') === 'en' ? 'en' : 'fr'; } catch (e) { /* ignore */ }

  const applyLang = (next) => {
    lang = next === 'en' ? 'en' : 'fr';
    const dict = dictionaries[lang];

    $$('[data-i18n]').forEach((el) => {
      const key = el.dataset.i18n;
      if (!originals.has(el)) originals.set(el, el.textContent);
      const value = dict[key];
      el.textContent = value != null ? value : originals.get(el);
    });

    document.documentElement.lang = lang;
    const seg = $('#langToggle');
    if (seg) {
      seg.classList.toggle('is-en', lang === 'en');
      seg.setAttribute('aria-label', lang === 'en' ? 'Passer en français' : 'Switch to English');
    }

    $$('[data-i18n-aria]').forEach((el) => {
      const value = dict[el.dataset.i18nAria];
      if (value) el.setAttribute('aria-label', value);
    });

    if (menuBtn) {
      const menuLabel = dict[menuBtn.classList.contains('is-open') ? 'nav.close' : 'nav.open'];
      if (menuLabel) menuBtn.setAttribute('aria-label', menuLabel);
    }

    document.title = lang === 'en'
      ? 'Kevin Diakité — Data & AI Engineer'
      : 'Kevin Diakité — Ingénieur Data & IA';

    const desc = document.querySelector('meta[name="description"]');
    if (desc) {
      desc.setAttribute('content', lang === 'en'
        ? 'Portfolio of Kevin Diakité, Data & AI engineer in Lyon. Pipelines, scoring models and LLM agents shipped for Orange Côte d’Ivoire.'
        : 'Portfolio de Kevin Diakité, ingénieur Data & IA à Lyon. Pipelines, modèles de scoring et agents LLM en production pour Orange Côte d’Ivoire.');
    }

    try { localStorage.setItem('kd-lang', lang); } catch (e) { /* ignore */ }

    if (modal?.open && currentProject) renderModal(currentProject);
  };

  $('#langToggle')?.addEventListener('click', () => applyLang(lang === 'fr' ? 'en' : 'fr'));

  /* ------------------------------------------------------------------ */
  /* Projects                                                           */
  /* ------------------------------------------------------------------ */
  const projects = {
    fibre: {
      year: '2026',
      context: { fr: 'Orange Côte d’Ivoire', en: 'Orange Côte d’Ivoire' },
      title: { fr: 'Agent de diagnostic fibre', en: 'Fiber diagnostic agent' },
      role: { fr: 'Conception & déploiement — Synelia / Orange CI', en: 'Design & deployment — Synelia / Orange CI' },
      contextText: {
        fr: 'Les équipes d’exploitation réseau recevaient des incidents fibre sans diagnostic fiable, avec 15 à 40 minutes d’analyse manuelle par cas.',
        en: 'Network operations teams received fiber incidents without a reliable diagnosis, with 15 to 40 minutes of manual analysis per case.'
      },
      approach: {
        fr: 'J’ai conçu un agent (Mastra) qui enchaîne les appels d’outils sur Kafka et Elasticsearch, classe chaque incident par cause racine et bascule sur un repli déterministe si le LLM échoue.',
        en: 'I designed an agent (Mastra) that chains tool calls across Kafka and Elasticsearch, classifies every incident by root cause, and falls back to a deterministic path if the LLM fails.'
      },
      result: {
        fr: 'Le diagnostic passe sous les 2 minutes, 85 % des incidents sont anticipés, et l’agent tourne en exploitation.',
        en: 'Diagnosis now takes under 2 minutes, 85% of incidents are anticipated, and the agent runs in production.'
      },
      tags: ['Mastra', 'Kafka', 'Elasticsearch', 'LLM', 'Déterministe']
    },
    scoring: {
      year: '2026',
      context: { fr: 'Ma Box Orange', en: 'Ma Box Orange' },
      title: { fr: 'Scoring du prix d’intervention', en: 'Intervention pricing model' },
      role: { fr: 'Data Scientist — Synelia / Orange CI', en: 'Data Scientist — Synelia / Orange CI' },
      contextText: {
        fr: 'Le prix d’une intervention après-vente était fixé par une règle métier, avec une qualité de prédiction de 51 %.',
        en: 'After-sales intervention pricing was set by a business rule, with 51% prediction quality.'
      },
      approach: {
        fr: 'Régression entraînée sur plus d’un million de lignes, avec validation croisée, contrôles de cohérence et suivi de dérive en production.',
        en: 'A regression trained on over a million rows, with cross-validation, consistency checks and drift monitoring in production.'
      },
      result: {
        fr: 'R² de 97 % sur un jeu de test séparé. Intégré à Ma Box Orange : 1 milliard FCFA (≈ 1,5 M€) de paiements au premier semestre 2026.',
        en: 'R² of 97% on a held-out test set. Shipped in Ma Box Orange: 1 billion FCFA (≈ €1.5M) in payments in the first half of 2026.'
      },
      tags: ['Python', 'scikit-learn', 'pandas', 'Cross-validation', 'Monitoring']
    },
    nyuman: {
      year: '2025 —',
      context: { fr: 'Nyuman', en: 'Nyuman' },
      title: { fr: 'Marketplace clients / coiffeuses', en: 'Clients / stylists marketplace' },
      role: { fr: 'Responsable produit & technique', en: 'Product & technical lead' },
      url: 'https://nyuman.app',
      urlLabel: 'nyuman.app',
      contextText: {
        fr: 'Une marketplace qui connecte clients et coiffeuses, de la recherche au paiement.',
        en: 'A marketplace connecting clients and stylists, from search to payment.'
      },
      approach: {
        fr: 'Architecture FastAPI / PostgreSQL / Redis, 65 endpoints, paiements Paystack, notifications et CI/CD avec GitHub Actions.',
        en: 'FastAPI / PostgreSQL / Redis architecture, 65 endpoints, Paystack payments, notifications and CI/CD with GitHub Actions.'
      },
      result: {
        fr: 'Plus de 20 prestataires et 100 réservations dès le premier mois.',
        en: '20+ providers and 100 bookings in the very first month.'
      },
      tags: ['FastAPI', 'PostgreSQL', 'Redis', 'Paystack', 'GitHub Actions']
    },
    citiz: {
      year: '2026',
      context: { fr: 'Epitech Lyon', en: 'Epitech Lyon' },
      title: { fr: 'Citiz Helper — pipeline Médaillon', en: 'Citiz Helper — medallion pipeline' },
      role: { fr: 'Projet d’école — data engineering', en: 'School project — data engineering' },
      contextText: {
        fr: 'Où implanter des stations d’autopartage ? La décision reposait sur de l’intuition.',
        en: 'Where should car-sharing stations be placed? The decision relied on intuition.'
      },
      approach: {
        fr: 'Pipeline Médaillon (Bronze, Silver, Gold) sur 4 sources ouvertes, scoring de 8 032 sites sur 5 critères et 10 scénarios simulés dans un tableau de bord.',
        en: 'A medallion pipeline (Bronze, Silver, Gold) over 4 open datasets, scoring 8,032 sites on 5 criteria and simulating 10 scenarios in a dashboard.'
      },
      result: {
        fr: 'Une short-list d’implantations classées par utilité, réutilisable par n’importe quelle collectivité.',
        en: 'A shortlist of placements ranked by usefulness, reusable by any city.'
      },
      tags: ['Python', 'Medallion', 'Open data', 'Scoring', 'Dashboard']
    }
  };

  const modal = $('#projectModal');
  const modalClose = $('#modalClose');
  let currentProject = null;

  const renderModal = (id) => {
    const project = projects[id];
    if (!project) return;
    currentProject = id;

    const cardIcon = document.querySelector(`.project[data-project="${id}"] .app-icon`);
    const modalIcon = $('#modalIcon');
    if (modalIcon) {
      modalIcon.className = cardIcon ? cardIcon.className.replace('app-icon--sm', '').trim() : 'app-icon app-icon--blue';
      modalIcon.innerHTML = cardIcon ? cardIcon.innerHTML : '';
    }

    $('#modalEyebrow').textContent = `${project.context[lang]} · ${project.year}`;
    $('#modalTitle').textContent = project.title[lang];
    $('#modalRole').textContent = project.role[lang];
    $('#modalContext').textContent = project.contextText[lang];
    $('#modalApproach').textContent = project.approach[lang];
    $('#modalResult').textContent = project.result[lang];

    const tags = $('#modalTags');
    tags.innerHTML = '';
    project.tags.forEach((tag) => {
      const span = document.createElement('span');
      span.textContent = tag;
      tags.appendChild(span);
    });

    const link = $('#modalLink');
    if (link) {
      if (project.url) {
        link.href = project.url;
        $('#modalLinkText').textContent = `${dictionaries[lang]['modal.visit']} · ${project.urlLabel}`;
        link.hidden = false;
      } else {
        link.hidden = true;
      }
    }

    $$('[data-i18n]', modal).forEach((el) => {
      const value = dictionaries[lang][el.dataset.i18n];
      if (value) el.textContent = value;
    });
  };

  const openProject = (id) => {
    if (!modal) return;
    renderModal(id);
    if (typeof modal.showModal === 'function') modal.showModal();
    else modal.setAttribute('open', '');
    document.body.style.overflow = 'hidden';
  };

  const closeProject = () => {
    if (!modal) return;
    if (modal.open && typeof modal.close === 'function') modal.close();
    else modal.removeAttribute('open');
    document.body.style.overflow = '';
    currentProject = null;
  };

  $$('.project').forEach((card) => {
    const id = card.dataset.project;
    card.addEventListener('click', () => openProject(id));
    card.addEventListener('keydown', (event) => {
      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        openProject(id);
      }
    });
  });

  modalClose?.addEventListener('click', closeProject);
  modal?.addEventListener('click', (event) => {
    if (event.target === modal) closeProject();
  });
  modal?.addEventListener('close', () => {
    document.body.style.overflow = '';
    currentProject = null;
  });

  /* ------------------------------------------------------------------ */
  /* Copy email + toast                                                 */
  /* ------------------------------------------------------------------ */
  const toast = $('#toast');
  let toastTimer;

  const showToast = (message) => {
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add('is-visible');
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => toast.classList.remove('is-visible'), 2200);
  };

  $('#copyEmail')?.addEventListener('click', async (event) => {
    const email = event.currentTarget.dataset.email;
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(email);
      } else {
        const field = document.createElement('textarea');
        field.value = email;
        field.style.position = 'fixed';
        field.style.opacity = '0';
        document.body.appendChild(field);
        field.select();
        const ok = document.execCommand('copy');
        field.remove();
        if (!ok) throw new Error('copy-failed');
      }
      showToast(dictionaries[lang]['toast.copied']);
    } catch (error) {
      showToast(dictionaries[lang]['toast.failed']);
    }
  });

  /* ------------------------------------------------------------------ */
  /* Misc                                                               */
  /* ------------------------------------------------------------------ */
  const year = $('#year');
  if (year) year.textContent = String(new Date().getFullYear());

  window.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') setMenu(false);
  });

  applyLang(lang);
})();

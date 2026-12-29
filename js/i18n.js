/* =========================================================
   i18n FR / EN
   Le HTML est écrit en français (langue source). Quand la page est en anglais,
   chaque élément [data-i18n="clé"] reçoit la traduction EN[clé] (HTML autorisé),
   et [data-i18n-attr="attribut:clé;attribut:clé"] traduit des attributs.
   La langue est choisie dans le <head> (avant le rendu) : ?lang= > choix enregistré
   > langue du navigateur. Les textes générés en JS utilisent I18N.L("fr", "en").
   Ce script s'exécute avant main.js, donc avant le découpage des titres animés.
   ========================================================= */
(() => {
  "use strict";

  const EN = {
    /* meta */
    "meta.title": "Jean Emmanuel Ahossi · Backend Developer & Cybersecurity Enthusiast",
    "meta.desc": "Jean Emmanuel Ahossi, Node.js and NestJS backend developer based in Abidjan, Côte d'Ivoire, passionate about software development and cybersecurity.",
    "meta.ogDesc": "Node.js and NestJS backend developer based in Abidjan, Côte d'Ivoire, passionate about software development and cybersecurity.",
    "meta.locale": "en_US",
    "meta.localeAlt": "fr_FR",

    /* nav */
    "nav.logo": "Jean Emmanuel Ahossi, back to top",
    "nav.aria": "Main navigation",
    "nav.menu": "Mobile menu",
    "nav.about": "About",
    "nav.pipeline": "Roadmap",
    "nav.projects": "Projects",
    "nav.journey": "Experience",
    "nav.certs": "Certificates",
    "nav.cta": "Contact me",
    "nav.theme": "Switch between light and dark theme",
    "nav.lang": "Switch the site to French",
    "nav.burger": "Open menu",

    /* hero */
    "hero.title": "I build solid <em>applications</em>, with <em class=\"accent\">cybersecurity</em> as my <em>guiding thread.</em>",
    "hero.sub": "<b>Node.js</b> and <b>NestJS</b> backend developer based in Abidjan, Côte d'Ivoire. Passionate about <b>software development</b> and <b>cybersecurity</b>, also exploring DevOps and Cloud to better deploy and protect what I build.",
    "hero.cta": "View my projects",
    "hero.wa": "Message me on WhatsApp",
    "hero.alt": "Portrait of Jean Emmanuel Ahossi",
    "hero.status": "<span class=\"pulse\" aria-hidden=\"true\"></span>Open to opportunities · remote or on-site",

    /* about */
    "about.text": "I hold a Bachelor's degree in Computer Engineering, graduated with highest honors. Since 2025, I've shipped a wide range of projects: NestJS APIs, web apps and a mobile app, at a company, in a student club and as part of a team. I like starting from a real need, modeling data cleanly and delivering code that is readable, tested and ready to deploy.",
    "about.a.k": "What I do",
    "about.a.h": "Backend developer",
    "about.a.p": "REST APIs, JWT authentication, role-based access control, Prisma ORM. Skills I already use in projects and at work.",
    "about.b.k": "How I work",
    "about.b.h": "Autonomous &amp; team player",
    "about.b.p": "Tech watch, fast learning and Scrum. Comfortable owning a project alone or collaborating with others.",
    "about.c.k": "By the numbers",
    "about.c.h": "<span class=\"js-stat-projects\">8</span> projects",
    "about.c.p": "<span class=\"js-stat-live\">6</span> with a live demo",
    "about.d.p": "Côte d'Ivoire · UTC+0",
    "about.e.k": "Right now",
    "about.e.h": "Master's MBDS · Mobile Computing, Big Data &amp; Cloud",
    "about.e.p": "French dual degree · ESATIC (Abidjan) &amp; Université Côte d'Azur (France) · 1st year (2026–2028)",
    "about.f.k": "Languages",
    "about.f.h": "French · English",
    "about.f.p": "French: fluent. English: A2 (CEFR), improving.",

    /* pipeline */
    "pipe.title": "My <em>path</em> in four steps",
    "pipe.intro": "From backend development toward cybersecurity and reliable deployment: the first step is my core foundation, the next ones reflect what I'm exploring and building.",
    "pipe.b1": "<svg width=\"13\" height=\"13\" aria-hidden=\"true\"><use href=\"#i-check\"/></svg>Mastered",
    "pipe.b2": "<i class=\"spin\" aria-hidden=\"true\"></i>In progress",
    "pipe.b3": "<svg width=\"13\" height=\"13\" aria-hidden=\"true\"><use href=\"#i-clock\"/></svg>Next step",
    "pipe.b4": "<svg width=\"13\" height=\"13\" aria-hidden=\"true\"><use href=\"#i-target\"/></svg>Cybersecurity focus",
    "pipe.p1": "My core craft. I design robust, structured and maintainable REST APIs with Node.js, Express and NestJS.",
    "pipe.p2": "Packaging my APIs into reproducible containers with Docker and Linux on personal projects.",
    "pipe.p3": "Automating continuous integration, testing and cloud deployment — at the heart of my Master's degree at ESATIC.",
    "pipe.p4": "Going deeper into application and offensive security: OWASP, code analysis, image scanning and secrets management across the full lifecycle.",

    /* skills */
    "skills.title": "The tools of my <em>trade</em>",
    "skills.tabs": "Skill categories",
    "skills.tab.lang": "Languages",
    "skills.tab.sec": "Security",

    /* projects */
    "proj.title": "What I've <em>shipped</em>",
    "proj.intro": "Real-world web, mobile and API projects spanning software development and security. Filter to explore each side.",
    "proj.filterAria": "Filter projects",
    "proj.filter.all": "All",
    "proj.filter.dev": "Dev",
    "proj.filter.cyber": "Cyber",
    "proj.prev": "Previous project",
    "proj.next": "Next project",
    "proj.drag": "drag",

    /* journey */
    "journey.title": "Experience &amp; <em>education</em>",
    "journey.exp": "Experience",
    "journey.edu": "Education",
    "journey.x1.head": "<h4>Web &amp; Mobile Developer</h4><time>Apr – Jun 2026</time>",
    "journey.x1.org": "Final-year bachelor's project, Abidjan",
    "journey.x1.p": "End-to-end design and development of DispoMed: NestJS API, PostgreSQL database with Prisma and React Native mobile app.",
    "journey.x2.head": "<h4>Backend Developer</h4><time>Dec 2025 – Apr 2026</time>",
    "journey.x2.p": "Backend development at a company, focused on access security (authentication, sessions, access control) and API performance.",
    "journey.x3.head": "<h4>Backend Developer</h4><time>Nov 2025</time>",
    "journey.x3.org": "Robotics Club, Computer Science Department, IUA",
    "journey.x3.p": "Built the API for the club's RFID attendance system and integrated it with the Arduino readers.",
    "journey.e1.head": "<h4>Master's MBDS · Mobile Computing, Big Data &amp; Cloud</h4><time>2026 – 2028</time>",
    "journey.e1.org": "ESATIC, Abidjan · Université Côte d'Azur, France",
    "journey.e1.p": "French–Ivorian dual degree. Cloud, distributed systems and large-scale data.",
    "journey.e2.head": "<h4>Bachelor's Degree in Computer Engineering</h4><time>2023 – 2026</time>",
    "journey.e2.org": "Institut Universitaire d'Abidjan (IUA)",
    "journey.e2.p": "<span class=\"pill-hl\">Graduated with highest honors</span>",
    "journey.e3.head": "<h4>Baccalaureate, Series D (math &amp; life sciences)</h4><time>2020 – 2023</time>",

    /* certificates */
    "certs.title": "My <em>certificates</em>",
    "certs.intro": "Courses I have completed and passed. Click a card to open the original certificate. My upcoming cybersecurity and DevOps certifications will be added here.",
    "certs.empty1": "My upcoming cybersecurity and DevOps certifications are in preparation.",
    "certs.empty2": "I'll publish them here and on LinkedIn as soon as I earn them.",
    "certs.empty3": "Follow my journey on LinkedIn",

    /* tiktok */
    "tt.title": "On <em>TikTok</em>",
    "tt.intro": "I also share my projects, what I learn in development and cybersecurity, and behind-the-scenes moments from my journey.",
    "tt.cta": "Visit @jean_emmvnuel667",

    /* contact / footer */
    "contact.title": "A <em>web / backend</em> project or a <em>cybersecurity</em> challenge?",
    "contact.sub": "I'm ready to work on backend development and driven by cybersecurity and DevOps: internship, work-study, freelance or just a chat. WhatsApp is the fastest way to reach me.",
    "contact.waAria": "Message me on WhatsApp at +225 07 04 52 64 37",
    "contact.wa": "Message me on WhatsApp",
    "contact.copy": "Copy email address",
    "footer.top": "Back to top",
  };

  const html = document.documentElement;
  const lang = html.lang === "en" ? "en" : "fr";

  if (lang === "en") {
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const v = EN[el.dataset.i18n];
      if (v == null) return console.warn("i18n: clé manquante", el.dataset.i18n);
      el.innerHTML = v;
    });
    document.querySelectorAll("[data-i18n-attr]").forEach((el) =>
      el.dataset.i18nAttr.split(";").forEach((pair) => {
        const [attr, key] = pair.split(":").map((s) => s.trim());
        if (EN[key] == null) return console.warn("i18n: clé manquante", key);
        el.setAttribute(attr, EN[key]);
      })
    );
  }
  html.classList.add("i18n-done");

  window.I18N = {
    lang,
    L: (fr, en) => (lang === "en" ? en : fr),
    /* Changer de langue recharge la page (les titres animés sont découpés au chargement),
       sans rejouer l'écran de démarrage et en gardant la position de défilement. */
    set(next) {
      if (next === lang) return;
      try {
        localStorage.setItem("lang", next);
        sessionStorage.setItem("i18n-scroll", String(Math.round(scrollY)));
        sessionStorage.setItem("i18n-skip-loader", "1");
      } catch {}
      const url = new URL(location.href);
      if (url.searchParams.has("lang")) { url.searchParams.set("lang", next); location.replace(url); }
      else location.reload();
    },
  };
})();

const GH = "https://github.com/Shargathx/";
const CV = {
  en: "cv/CV_Martin_Saarevali_ENG.pdf",
  et: "cv/CV_Martin_Saarevali_EE.pdf",
};
const PROJECTS = [
  {
    img: "images/Cinemini.png",
    repo: GH + "Cinimini_project",
    tags: ["Web app", "Team of 5", "Project manager"],
    en: {
      t: "Minikino",
      d: "Final result of a two-week internship project completed at Tallinn University. The goal of the project was to create a web solution for a client that allows media to be manipulated, in order to teach children and young people about the influence and manipulative power of media (for example, how removing colors from an image changes the emotions it evokes). The team had five members and I served as project manager. The work followed agile development methods.",
    },
    et: {
      t: "Minikino",
      d: "Tallinna Ülikoolis valminud kahenädalase praktikaprojekti lõpptulemus. Projekti eesmärk oli luua tellijale veebilahendus, mis võimaldab meediat manipuleerida, et õpetada lastele ja noortele meedia mõju ning manipulatsiooni võimalusi (näiteks kuidas pildilt värvide eemaldamine mõjutab emotsioone). Meeskonda kuulus viis liiget ning täitsin projektijuhi rolli. Töö toimus agiilseid arendusmeetodeid järgides.",
    },
  },
  {
    img: "images/LostPearls.png",
    links: [
      { label: "Frontend", repo: GH + "LostPearlsFront" },
      { label: "Backend", repo: GH + "LostPearlsBack" },
    ],
    tags: ["Vue.js", "JavaScript", "Java", "SQL", "Team project"],
    en: {
      t: "LostPearls",
      d: "As part of the ValiIT! program, we developed a web application as a team, aiming to offer people new places to discover across Estonia, along with a small trivia game. I took part in both frontend and backend development, using Vue.js, JavaScript and Java. This was my first time working with Java; I also worked with databases and helped build the data exchange between the frontend and backend. We followed object-oriented programming principles, and a working MVP was completed in three weeks.",
    },
    et: {
      t: "LostPearls",
      d: "ValiIT! kursuse raames arendasime meeskonnatööna veebirakenduse, mille eesmärk oli pakkuda inimestele uusi avastamisrõõme üle Eesti koos väikese trivia-mänguga. Osalesin nii frontendi kui ka backendi arendamises, kasutades Vue.js-i, JavaScripti ja Javat. Projekti käigus töötasin esimest korda Javaga, puutusin kokku andmebaasidega ning aitasin luua frontendi ja backendi vahelise andmevahetuse. Arenduses järgisime objektorienteeritud programmeerimise põhimõtteid ning kolme nädalaga valmis toimiv MVP.",
    },
  },
  {
    img: "images/SoulRush.jpg",
    repo: GH + "Soul-Rush",
    tags: ["GDevelop 5", "2D game", "Team project"],
    en: {
      t: "Soul Rush",
      d: "A 2D boss-rush game being developed as a team project in GDevelop 5, with combat built around deflecting attacks and breaking a boss's posture. The project includes automated Node.js checks that can run before each push.",
    },
    et: {
      t: "Soul Rush",
      d: "Meeskonnaprojektina GDevelop 5-s arendatav 2D boss‑rush-tüüpi mäng, mille võitlussüsteem põhineb rünnakute tõrjumisel ja vastase tasakaalu murdmisel. Projektis on automatiseeritud Node.js-i kontrollid, mida saab käivitada enne iga push'i.",
    },
  },
  {
    img: "images/mushroom-finder.png",
    repo: GH + "MushroomFinder_SMIT",
    tags: ["Angular", "Leaflet", "Java", "SQL"],
    en: {
      t: "Mushroom Finder",
      d: "A map application for saving mushroom locations, with an Angular and Leaflet frontend, a Java backend and a SQL database. Includes location locking, error handling and API documentation.",
    },
    et: {
      t: "Mushroom Finder",
      d: "Kaardirakendus seenekohtade salvestamiseks, mille frontend põhineb Angularil ja Leafletil ning mis kasutab Java backendi ja SQL-andmebaasi. Rakenduses on asukohtade lukustamine, veakäsitlus ja API dokumentatsioon.",
    },
  },
  {
    img: "images/web-shop.png",
    links: [
      { label: "Frontend", repo: GH + "oo2026-frontend" },
      { label: "Backend", repo: GH + "oo2026-backend" },
    ],
    tags: ["React", "TypeScript", "Java", "Spring Boot"],
    en: {
      t: "Web Shop (course project)",
      d: "A web shop built during coursework, with a React and TypeScript frontend and a Java Spring Boot backend, including product and category management.",
    },
    et: {
      t: "Veebipood (kursuseprojekt)",
      d: "Õppetöö käigus loodud veebipood, millel on React'i ja TypeScripti frontend ning Java Spring Booti backend, sealhulgas toodete ja kategooriate haldus.",
    },
  },
  {
    img: "images/herokuapp-tests.png",
    repo: GH + "Herokuapp-Test-through",
    tags: ["Playwright", "Test automation", "JavaScript"],
    en: {
      t: "Automated Testing Scripts",
      d: "Developed and improved automation scripts using the Herokuapp website, starting from basic actions such as clicking and progressing to more complex structures (e.g., while-loops and element assertions). This project helped strengthen my skills in testing and test automation.",
    },
    et: {
      t: "Automatiseeritud testide kirjutamine",
      d: "Kasutasin veebisaiti Herokuapp erinevate automatiseerimisskriptide arendamiseks ja täiustamiseks, alustades lihtsamatest toimingutest, nagu klikkimised, kuni keerukamate struktuurideni (näiteks while-loopid ja elementide kontrollimine (assertions)), arendades sellega oma testimise ja testide automatiseerimise oskusi.",
    },
  },
  {
    img: "images/GuessingGame.png",
    repo: GH + "Guessing-Game",
    tags: ["JavaScript", "IntelliJ", "Playwright"],
    en: {
      t: "Guessing Game",
      d: "Developed a small JavaScript-based game to practice coding, logical thinking, and explore development using IntelliJ. Later continued development using Playwright and Visual Studio Code. The game was also used as a basis for writing test cases.",
    },
    et: {
      t: "Guessing Game",
      d: "Kirjutasin JavaScripti baasil väikese mängu, et harjutada koodi kirjutamist ja loogilist mõtlemist ning uurida, mida saan IntelliJ abil luua. Hiljem jätkasin arendamist Playwrighti ja Visual Studio Code-i abil. Lisaks kasutasin seda mängu testjuhtumite kirjutamise alusena.",
    },
  },
  {
    img: "images/test-cases.png",
    repo: GH + "Guessing-Game/blob/main/Guessing%20Game/Tests/Test%20Cases.md",
    tags: ["Manual testing", "Test cases"],
    en: {
      t: "Test Cases for Guessing Game",
      d: "Created comprehensive test cases covering all key functionalities to ensure correct behavior and minimize potential defects. The tests validate button visibility, difficulty selection, player input, game reset functionality, and timer behavior.",
    },
    et: {
      t: "Testjuhtumid Guessing Game'i jaoks",
      d: "Testjuhtumid, mis on loodud Guessing Game-i jaoks ning mis katavad kõik olulised funktsioonid, et tagada mängu täielik toimimine ja minimeerida võimalikke vigu. Need testid valideerivad nuppude nähtavust, raskusastme valikut, mängija sisestatud numbreid, mängu lähtestamist ja taimeri käitumist.",
    },
  },
];

const I18N = {
  en: {
    nav_projects: "Projects",
    nav_about: "Experience",
    nav_skills: "Skills",
    nav_contact: "Contact",
    show_email: "Show email",
    eyebrow: "Tallinn, Estonia",
    role: "Junior Developer / QA Tester / Manual Tester",
    lead: "Second-year Computer Science student at Tallinn University, focusing on software development and quality assurance. I enjoy finding what breaks, and building things that don't.",
    cta_projects: "See my projects",
    cta_cv: "Download CV (PDF)",
    lb_close: "Close",
    projects_h: "Projects",
    projects_sub:
      "A selection of my work. Each card links to the source code on GitHub.",
    view: "View on GitHub",
    exp_h: "Experience",
    edu_h: "Education",
    skills_h: "Skills",
    other_h: "Other skills",
    lang_h: "Languages",
    loc: "Based in Tallinn, Estonia",
    exp: [
      {
        t: "ValiIT! Education Program – Full Stack Developer",
        w: "2025",
        d: "An intensive 3.5-month retraining program consisting of 6 weeks of classroom studies and 8 weeks of internship in an IT company. I gained practical skills in software development and it prepared me to start working as a developer. As part of the program, our team completed a full development cycle, resulting in a functional web application.",
      },
      {
        t: "Self-taught JavaScript Experience",
        w: "",
        d: "After completing a 40-hour Udemy course, I gained a solid understanding of testing methodologies. I have practiced both manual and automated testing using tools such as JIRA and Katalon. In addition, I have used Postman for performance testing, Selenium for creating a simple number game, and Playwright for writing automated JavaScript tests.",
      },
      {
        t: "Student Assistant",
        w: "current",
        d: "I share my knowledge and provide support and guidance to those who need or want it.",
      },
      {
        t: "Video Editor at All Media Eesti AS",
        w: "2020–2023",
        d: "I was responsible for news editing and live broadcast delivery, including organizing and improving recorded material (e.g., color correction and stabilization) and managing archived content. I also worked with graphic design using tools such as After Effects and Photoshop.",
      },
    ],
    edu: [
      {
        t: "Tallinn University – Computer Science, software development",
        w: "2025–2028 (in progress)",
        d: "Studies so far have built a foundation in programming (Python and object-oriented programming), web development and databases, and have also covered application programming and software testing fundamentals. Other coursework includes a software development project, interaction design, and discrete and applied mathematics with theoretical computer science.",
      },
      {
        t: "Tallinn School of Economics – Social Media Specialist",
        w: "2018–2020",
        d: "Strategic creation and management of social media campaigns, publishing and performance analysis with a focus on SEO and key performance indicators to achieve optimal results. In addition, creation and editing of photo and video content.",
      },
      { t: "Pirita School of Economics", w: "2010–2013", d: "" },
    ],
    tech: [
      ["Frontend","HTML, CSS, JavaScript, Vue.js"],
      ["Backend","Java, Python, Object-Oriented Programming, Spring Boot, REST APIs"],
      ["Databases","SQL, PostgreSQL"],
      ["Software Development Processes","Agile methodologies, pair programming, code reviews"],
      ["Teamwork","Experience working in a team across the full development lifecycle, team leadership and mentoring"],
      ["Manual Testing","Basic knowledge of manual testing techniques and methodologies"],
      ["Test Automation","Playwright and Selenium (JavaScript)"],
      ["API Testing","Postman (RESTful APIs)"],
      ["Performance Testing","Basic knowledge of performance testing tools (JMeter)"],
      ["Project Management Tools","JIRA, Trello"],
      ["Database Testing","Basic knowledge of writing SQL queries and validating databases"],
      ["Creative Software","After Effects, Premiere Pro, Photoshop, Illustrator, Audition"],
      ["AI Tools","prompt engineering, AI-assisted development and testing, CI/CD pipelines in GitHub"],
    ],
    other: [
      "Critical, analytical, and creative thinking",
      "Prioritizing problem-solving over assigning blame",
      "Strong attention to detail",
      "Persistence",
      "Curiosity and patience",
      "Communication",
      "Bug documentation and tracking",
      "Time management and teamwork",
    ],
    langs: ["Estonian – native", "English – fluent"],
  },
  et: {
    nav_projects: "Projektid",
    nav_about: "Kogemus",
    nav_skills: "Oskused",
    nav_contact: "Kontakt",
    show_email: "Näita e-posti",
    eyebrow: "Tallinn, Eesti",
    role: "Juuniorarendaja / QA testija / manuaaltestija",
    lead: "Tallinna Ülikooli infotehnoloogia teise aasta tudeng tarkvaraarenduse suunal, huvitatud arendusest ja kvaliteedi tagamisest. Mulle meeldib leida, mis katki läheb, ja ehitada asju, mis ei lähe.",
    cta_projects: "Vaata projekte",
    cta_cv: "Lae CV alla (PDF)",
    lb_close: "Sulge",
    projects_h: "Projektid",
    projects_sub: "Valik minu töödest. Iga kaart viib lähtekoodini GitHubis.",
    view: "Vaata GitHubis",
    exp_h: "Kogemus",
    edu_h: "Haridus",
    skills_h: "Oskused",
    other_h: "Muud oskused",
    lang_h: "Keeled",
    loc: "Asukoht: Tallinn, Eesti",
    exp: [
      {
        t: "ValiIT! täiendõppeprogramm – Full Stack arendaja",
        w: "2025",
        d: "Intensiivne 3,5-kuuline ümberõppeprogramm, mis koosnes 6-nädalasest auditoorsest õppest ja 8-nädalasest praktikast IT-ettevõttes. Omandasin praktilised oskused tarkvaraarenduses ning valmisoleku alustada tööd arendajana. Programmi raames läbisime meeskonnaga täismahus arendusprotsessi, mille tulemusena valmis töötav veebilahendus.",
      },
      {
        t: "Iseseisvalt omandatud JavaScripti kogemus",
        w: "",
        d: "Pärast 40-tunnise Udemy kursuse läbimist sain põhjaliku arusaama testimismetoodikatest. Olen harjutanud nii manuaalset kui ka automatiseeritud testimist, kasutades selliseid tööriistu nagu JIRA ja Katalon. Lisaks olen kasutanud Postmani jõudlustestimiseks, Seleniumit lihtsa numbrimängu loomiseks ning Playwrighti automatiseeritud JavaScripti testide kirjutamiseks.",
      },
      {
        t: "Õpilasassistent",
        w: "praegu",
        d: "Jagan oma teadmisi ning pakun tuge ja juhendamist neile, kes seda vajavad või soovivad.",
      },
      {
        t: "Videomonteerija ettevõttes All Media Eesti AS",
        w: "2020–2023",
        d: "Vastutasin uudiste montaaži ja otseülekannete edastamise eest, sealhulgas salvestatud materjali korrastamise, parandamise (nt värvikorrektsioon ja stabiliseerimine) ning arhiivisisu haldamise eest. Lisaks tegelesin graafilise disainiga, kasutades tööriistu nagu After Effects ja Photoshop.",
      },
    ],
    edu: [
      {
        t: "Tallinna Ülikool – Infotehnoloogia, tarkvaraarenduse suund",
        w: "2025–2028 (omandamisel)",
        d: "Õpingute käigus on omandatud programmeerimise alused (Python ja objektorienteeritud programmeerimine) ning veebiarenduse ja andmebaaside põhialused; lisaks rakenduste programmeerimine ja tarkvara testimise alused. Õppetöö on hõlmanud ka tarkvaraarenduse projekti, interaktsioonidisaini ning diskreetset ja praktilist matemaatikat koos teoreetilise informaatikaga.",
      },
      {
        t: "Tallinna Majanduskool – Sotsiaalmeedia spetsialist",
        w: "2018–2020",
        d: "Sotsiaalmeediakampaaniate strateegiline loomine, avaldamine ja tulemuste analüüs, keskendudes SEO-le ja võtmenäitajate jälgimisele, et saavutada maksimaalsed tulemused. Lisaks foto- ja videosisu loomine ja monteerimine.",
      },
      { t: "Pirita majandusgümnaasium", w: "2010–2013", d: "" },
    ],
    tech: [
      ["Frontend","HTML, CSS, JavaScript, Vue.js"],
      ["Backend","Java, Python, objektorienteeritud programmeerimine, Spring Boot, REST API-d"],
      ["Andmebaasid","SQL, PostgreSQL"],
      ["Tarkvaraarenduse protsessid","Agile metoodikad, paarisprogrammeerimine, koodireviewd"],
      ["Meeskonnatöö","Täieliku arendustsükli kogemus meeskonnatööna, meeskonna juhtimine ja juhendamine"],
      ["Manuaalne testimine","Põhiteadmised manuaalsetest testimistehnikatest ning -metoodikatest"],
      ["Testide automatiseerimine","Playwright ja Selenium (JavaScript)"],
      ["API testimine","Postman (RESTful API-d)"],
      ["Jõudlustestimine","Põhiteadmised jõudlustestimise tööriistadest (JMeter)"],
      ["Projektijuhtimine","JIRA, Trello"],
      ["Andmebaaside testimine","Põhiteadmised SQL päringutest ja andmebaaside valideerimisest"],
      ["Loovtarkvara","After Effects, Premiere Pro, Photoshop, Illustrator, Audition"],
      ["Tehisintellekti tööriistad","Promptimine, tehisintellekti-toega arendus ja testimine, CI/CD pipeline'id GitHubis"],
    ],
    other: [
      "Kriitiline, analüütiline ja loov mõtlemine",
      "Lahenduste leidmise prioriteetimine süüdistamise asemel",
      "Tähelepanu detailidele",
      "Püsivus",
      "Uudishimu ja kannatlikkus",
      "Kommunikatsioon",
      "Leitud vigade (bug-ide) dokumenteerimine ja jälgimine",
      "Aja planeerimine ja meeskonnatöö",
    ],
    langs: ["Eesti keel – emakeel", "Inglise keel – kõrgtase"],
  },
};

/* ---------- RENDER ---------- */
const $ = (s) => document.querySelector(s);
const esc = (s) =>
  s.replace(
    /[&<>"]/g,
    (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c],
  );
function render(lang) {
  const T = I18N[lang];
  document.documentElement.lang = lang;
  $("#cvbtn").href = lang === "et" ? CV.et : CV.en;
  document.getElementById("lbx").setAttribute("aria-label", T.lb_close);
  document.querySelectorAll("[data-i]").forEach((el) => {
    el.textContent = T[el.dataset.i];
  });
  /* project cards are built once; a language switch only swaps their text (no rebuild = no flicker, images stay loaded) */
  const grid = $("#grid");
  if (!grid.children.length) {
    grid.innerHTML = PROJECTS.map(
      (p, i) => `<article class="card" data-p="${i}">
      <div class="shot"><img src="${p.img}" alt="" loading="lazy"
        onload="var q=this.parentNode;q.classList.add('ok');q.tabIndex=0;q.setAttribute('role','button')"
        onerror="this.closest('.shot').remove()"></div>
      <div class="body"><h3></h3>
        <div class="tags">${p.tags.map((t) => `<span class="tag">${esc(t)}</span>`).join("")}</div>
        <p></p>
        <div class="links">${(p.links || [{ repo: p.repo }]).map((l) => `<a class="btn" href="${l.repo}" data-label="${l.label || ""}" target="_blank" rel="noopener"></a>`).join("")}</div></div></article>`,
    ).join("");
  }
  grid.querySelectorAll(".card").forEach((card) => {
    const p = PROJECTS[card.dataset.p],
      c = p[lang];
    card.querySelector("h3").textContent = c.t;
    card.querySelector("p").textContent = c.d;
    card.querySelectorAll(".links .btn").forEach((a) => {
      a.textContent = (a.dataset.label || T.view) + " \u2192";
    });
    const im = card.querySelector("img");
    if (im) im.alt = c.t + " screenshot";
    const ph = card.querySelector(".ph b");
    if (ph) ph.textContent = c.t;
  });
  const block = (a) =>
    a
      .map(
        (i) =>
          `<div class="item"><h3>${esc(i.t)}</h3>${i.w ? `<div class="when">${esc(i.w)}</div>` : ""}${i.d ? `<p>${esc(i.d)}</p>` : ""}</div>`,
      )
      .join("");
  $("#exp").innerHTML = block(T.exp);
  $("#edu").innerHTML = block(T.edu);
  $("#tech").innerHTML = T.tech
    .map(
      ([k, v]) =>
        `<div class="skillrow"><b>${esc(k)}</b><div class="chips">${v
          .split(/,\s*(?![^()]*\))/)
          .map((x) => `<span class="chip">${esc(x)}</span>`)
          .join("")}</div></div>`,
    )
    .join("");
  $("#other").innerHTML = T.other
    .map((x) => `<span class="chip">${esc(x)}</span>`)
    .join("");
  $("#langs").innerHTML = T.langs
    .map((x) => `<span class="chip">${esc(x)}</span>`)
    .join("");
  document
    .querySelectorAll(".lang button")
    .forEach((b) => b.setAttribute("aria-pressed", b.dataset.lang === lang));
  try {
    localStorage.setItem("lang", lang);
  } catch (e) {}
}
document
  .querySelectorAll(".lang button")
  .forEach((b) => b.addEventListener("click", () => render(b.dataset.lang)));
let start = "en";
try {
  start =
    localStorage.getItem("lang") ||
    ((navigator.language || "").startsWith("et") ? "et" : "en");
} catch (e) {}
render(start);

/* ---------- LIGHTBOX ---------- */
const lb = $("#lb"),
  lbimg = $("#lbimg"),
  lbcap = $("#lbcap"),
  lbx = $("#lbx");
let lbFrom = null;
function openLb(shot) {
  const im = shot.querySelector("img");
  if (!im) return;
  lbFrom = shot;
  lbimg.src = im.currentSrc || im.src;
  lbimg.alt = im.alt;
  lbcap.textContent = shot.closest(".card").querySelector("h3").textContent;
  lb.hidden = false;
  document.body.style.overflow = "hidden";
  lbx.focus();
}
function closeLb() {
  if (lb.hidden) return;
  lb.hidden = true;
  document.body.style.overflow = "";
  if (lbFrom) lbFrom.focus();
}
$("#grid").addEventListener("click", (e) => {
  const s = e.target.closest(".shot.ok");
  if (s) openLb(s);
});
$("#grid").addEventListener("keydown", (e) => {
  if (
    (e.key === "Enter" || e.key === " ") &&
    e.target.classList &&
    e.target.classList.contains("ok")
  ) {
    e.preventDefault();
    openLb(e.target);
  }
});
lb.addEventListener("click", (e) => {
  if (e.target !== lbimg) closeLb();
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") closeLb();
});

/* ---------- SHOW EMAIL ---------- */
$("#showmail").addEventListener("click", (e) => {
  const address = [
    ["martin", "saarevali"].join("."),
    ["hotmail", "com"].join("."),
  ].join(String.fromCharCode(64));
  const link = document.createElement("a");
  link.href = "mailto:" + address;
  link.textContent = address;
  e.currentTarget.replaceWith(link);
  link.focus();
});

/* ---------- SCROLL REVEAL + ACTIVE NAV ---------- */
(function () {
  if (!("IntersectionObserver" in window)) return;
  document.documentElement.classList.add("js-reveal");
  const targets = document.querySelectorAll(
    "#projects h2,#projects .sub,.card,#about .cols>div,#skills h2,#skills .cols>div",
  );
  targets.forEach((t) => t.classList.add("reveal"));
  let queue = 0;
  const column = (el) =>
    new Set(
      [...el.parentNode.children]
        .map((c) => c.offsetLeft)
        .filter((x) => x < el.offsetLeft),
    ).size;
  const io = new IntersectionObserver(
    (es) => {
      es.filter((e) => e.isIntersecting).forEach((e) => {
        const el = e.target;
        io.unobserve(el);
        const step = el.classList.contains("card") ? column(el) : queue++ % 3;
        setTimeout(() => el.classList.add("in"), step * 90);
      });
      setTimeout(() => {
        queue = 0;
      }, 400);
    },
    { threshold: 0.12, rootMargin: "0px 0px -6% 0px" },
  );
  targets.forEach((t) => io.observe(t));

  const links = [...document.querySelectorAll(".nav a.l")];
  const secs = ["projects", "about", "skills", "contact"].map((id) =>
    document.getElementById(id),
  );
  const nio = new IntersectionObserver(
    (es) => {
      es.forEach((e) => {
        if (e.isIntersecting)
          links.forEach((a) =>
            a.setAttribute(
              "aria-current",
              a.getAttribute("href") === "#" + e.target.id,
            ),
          );
      });
    },
    { rootMargin: "-45% 0px -50% 0px" },
  );
  secs.forEach((s) => s && nio.observe(s));
  addEventListener(
    "scroll",
    () => {
      if (scrollY < 200)
        links.forEach((a) => a.removeAttribute("aria-current"));
    },
    { passive: true },
  );
})();

/* ---------- BACKGROUND: glass cubes in three blur layers ----------
   - Slow tumbling wireframe cubes with faint glass faces.
   - Pointer: touched edge slivers and face panes splinter off, tumble away and fade, then fly back and re-form.
   - Click: a ripple runs outwards and splinters whatever it crosses.
   - Parallax: distant cubes shift less than near ones as the pointer moves. */
(function () {
  const cvs = [...document.querySelectorAll(".bg canvas.cb")];
  if (!cvs.length || !cvs[0].getContext) return;
  const ctxs = cvs.map((c) => c.getContext("2d"));
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const dark = window.matchMedia("(prefers-color-scheme: dark)");
  /* ---- tuning ---- */
  const SEG = 16; /* slivers per edge */
  const GRID = 4; /* each glass face is a GRID x GRID set of panes */
  const RADIUS = 15; /* pointer reach for edge slivers (px) */
  const PANE_RADIUS = 24; /* pointer reach for glass panes (px) */
  const MIN_PUSH = 10,
    MAX_PUSH = 34; /* how far pieces fly (px) */
  const SPIN = 2.2; /* max tumble (radians) */
  const OUT = 0.22,
    HOLD = 0.3,
    BACK = 1.5; /* seconds: fly out, stay scattered, fly back and re-form */
  const RIPPLE_SPEED = 520,
    RIPPLE_MAX = 420,
    RIPPLE_BAND = 20; /* click ripple: px/s, reach (px), thickness (px) */
  const PARALLAX = [16, 9, 4]; /* px of shift for near / mid / far layers */
  const FACE_ALPHA = 0; /* glass faces: 0 = off (wireframe only), 1 = on, 2 = stronger */
  /* ---------------- */
  const TOTAL = OUT + HOLD + BACK;
  let W = 0,
    H = 0,
    dpr = 1,
    cubes = [];
  const V = [
    [-1, -1, -1],
    [1, -1, -1],
    [1, 1, -1],
    [-1, 1, -1],
    [-1, -1, 1],
    [1, -1, 1],
    [1, 1, 1],
    [-1, 1, 1],
  ];
  const E = [
    [0, 1],
    [1, 2],
    [2, 3],
    [3, 0],
    [4, 5],
    [5, 6],
    [6, 7],
    [7, 4],
    [0, 4],
    [1, 5],
    [2, 6],
    [3, 7],
  ];
  const F = [
    [0, 1, 2, 3],
    [4, 5, 6, 7],
    [0, 3, 7, 4],
    [1, 2, 6, 5],
    [0, 1, 5, 4],
    [3, 2, 6, 7],
  ];
  const NE = E.length * SEG,
    NF = F.length * GRID * GRID;
  const rnd = (a, b) => a + Math.random() * (b - a);
  const outEase = (t) => 1 - Math.pow(1 - t, 3);
  const ioEase = (t) =>
    t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
  /* 0 = in place, 1 = fully scattered; the way back is the exact reverse of the way out */
  const scatter = (a) =>
    a <= 0
      ? 0
      : a < OUT
        ? outEase(a / OUT)
        : a < OUT + HOLD
          ? 1
          : a < TOTAL
            ? 1 - ioEase((a - OUT - HOLD) / BACK)
            : 0;

  /* pointer path since the last frame (so fast sweeps do not skip pieces), clicks, parallax */
  let mx = null,
    my = null,
    px = null,
    py = null,
    moved = false,
    parx = 0,
    pary = 0,
    tx = 0,
    ty = 0;
  const ripples = [];
  addEventListener(
    "pointermove",
    (e) => {
      if (reduce) return;
      if (!moved) {
        px = mx === null ? e.clientX : mx;
        py = my === null ? e.clientY : my;
        moved = true;
      }
      mx = e.clientX;
      my = e.clientY;
      tx = (mx / W - 0.5) * 2;
      ty = (my / H - 0.5) * 2;
    },
    { passive: true },
  );
  addEventListener(
    "pointerdown",
    (e) => {
      if (!reduce && ripples.length < 4)
        ripples.push({ x: e.clientX, y: e.clientY, t: 0 });
    },
    { passive: true },
  );
  document.addEventListener("pointerleave", () => {
    mx = my = px = py = null;
    tx = ty = 0;
  });
  addEventListener("blur", () => {
    mx = my = px = py = null;
    tx = ty = 0;
  });
  function nearPath(x, y, r) {
    /* within r of the pointer's path? returns [dist, dx, dy] */
    const dx = mx - px,
      dy = my - py,
      l2 = dx * dx + dy * dy;
    let t = l2 ? ((x - px) * dx + (y - py) * dy) / l2 : 0;
    t = Math.max(0, Math.min(1, t));
    const ex = x - (px + t * dx),
      ey = y - (py + t * dy),
      d = Math.hypot(ex, ey);
    return d < r ? [d, ex, ey] : null;
  }
  function onRipple(x, y) {
    /* is (x,y) on the front of a click ripple? returns [dist, dx, dy] */
    for (const r of ripples) {
      const dx = x - r.x,
        dy = y - r.y,
        d = Math.hypot(dx, dy),
        R = r.t * RIPPLE_SPEED;
      if (Math.abs(d - R) < RIPPLE_BAND) return [d, dx, dy];
    }
    return null;
  }

  function resize() {
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    W = innerWidth;
    H = innerHeight;
    cvs.forEach((c, i) => {
      c.width = W * dpr;
      c.height = H * dpr;
      ctxs[i].setTransform(dpr, 0, 0, dpr, 0, 0);
    });
    const n = Math.round(Math.min(28, Math.max(11, (W * H) / 48000)));
    cubes = Array.from({ length: n }, () => {
      const d = Math.random(); /* 0 = near, 1 = far */
      const tier = d < 0.34 ? 0 : d < 0.68 ? 1 : 2;
      return {
        x: rnd(0, W),
        y: rnd(0, H),
        tier,
        s: 70 - d * 48 + rnd(-6, 6) /* far cubes are smaller */,
        a: 0.17 - d * 0.08 /* and a bit fainter */,
        rx: rnd(0, 6.28),
        ry: rnd(0, 6.28),
        rz: rnd(0, 6.28),
        wx: rnd(-0.18, 0.18),
        wy: rnd(-0.22, 0.22),
        wz: rnd(-0.12, 0.12),
        vx: rnd(-9, 9) * (1 - d * 0.4),
        vy: rnd(-7, -2) * (1 - d * 0.4),
        ea: new Float32Array(NE).fill(99),
        eox: new Float32Array(NE),
        eoy: new Float32Array(NE),
        erot: new Float32Array(NE),
        fa: new Float32Array(NF).fill(99),
        fox: new Float32Array(NF),
        foy: new Float32Array(NF),
        frot: new Float32Array(NF),
        elive: new Uint8Array(E.length),
        flive: new Uint8Array(F.length),
      };
    });
  }

  function project(c) {
    const cx = Math.cos,
      sx = Math.sin;
    const ox = -parx * PARALLAX[c.tier],
      oy = -pary * PARALLAX[c.tier];
    return V.map(([x, y, z]) => {
      let y1 = y * cx(c.rx) - z * sx(c.rx),
        z1 = y * sx(c.rx) + z * cx(c.rx);
      let x2 = x * cx(c.ry) + z1 * sx(c.ry),
        z2 = -x * sx(c.ry) + z1 * cx(c.ry);
      let x3 = x2 * cx(c.rz) - y1 * sx(c.rz),
        y3 = x2 * sx(c.rz) + y1 * cx(c.rz);
      const p = 1 / (1 - z2 * 0.12);
      return [c.x + ox + x3 * c.s * p, c.y + oy + y3 * c.s * p, z2, x3, y3];
    });
  }

  function drawCube(ctx, c, dt) {
    const pts = project(c);
    const col = dark.matches ? "140,185,235" : "46,117,182",
      k = dark.matches ? 1.3 : 1,
      base = c.a * k;
    const live = !reduce;
    const ptr = live && mx !== null,
      rip = live && ripples.length > 0;
    const depth = 1 - c.tier / 2,
      rE = RADIUS * (1 + 0.25 * depth),
      rF = PANE_RADIUS * (1 + 0.25 * depth),
      push = 0.65 + 0.35 * depth;
    const bx0 = ptr ? Math.min(px, mx) - rF : 0,
      bx1 = ptr ? Math.max(px, mx) + rF : 0,
      by0 = ptr ? Math.min(py, my) - rF : 0,
      by1 = ptr ? Math.max(py, my) + rF : 0;
    const hitAt = (x, y, r) => {
      if (ptr) {
        const h = nearPath(x, y, r);
        if (h) return [h[0], h[1], h[2], 1];
      }
      if (rip) {
        const h = onRipple(x, y);
        if (h) return [h[0], h[1], h[2], 1.35];
      }
      return null;
    };
    const kick = (arrA, arrX, arrY, arrR, i, h) => {
      const [d, dx, dy, boost] = h,
        l = d || 1,
        ang = Math.atan2(dy / l, dx / l) + rnd(-0.9, 0.9),
        mag = rnd(MIN_PUSH, MAX_PUSH) * push * boost;
      arrA[i] = -rnd(0, 0.1);
      arrX[i] = Math.cos(ang) * mag;
      arrY[i] = Math.sin(ang) * mag;
      arrR[i] = rnd(-SPIN, SPIN);
    };
    const bb = (P) => {
      let x0 = 1e9,
        y0 = 1e9,
        x1 = -1e9,
        y1 = -1e9;
      for (const p of P) {
        if (p[0] < x0) x0 = p[0];
        if (p[0] > x1) x1 = p[0];
        if (p[1] < y0) y0 = p[1];
        if (p[1] > y1) y1 = p[1];
      }
      return [x0, y0, x1, y1];
    };
    const maybe = (box) => {
      if (rip)
        return true; /* ripple front can be anywhere: let per-piece test decide */
      return (
        ptr && box[2] >= bx0 && box[0] <= bx1 && box[3] >= by0 && box[1] <= by1
      );
    };

    /* ---------- glass faces (far to near) ---------- */
    if (FACE_ALPHA > 0) {
      const order = F.map((f, i) => {
        let z = 0;
        for (const v of f) z += pts[v][2];
        return [z / 4, i];
      }).sort((a, b) => a[0] - b[0]);
      for (const [, fi] of order) {
        const f = F[fi],
          P = f.map((v) => pts[v]);
        /* shade by how directly the face looks at the viewer */
        const ux = P[1][3] - P[0][3],
          uy = P[1][4] - P[0][4],
          uz = P[1][2] - P[0][2];
        const vx = P[3][3] - P[0][3],
          vy = P[3][4] - P[0][4],
          vz = P[3][2] - P[0][2];
        const nz = ux * vy - uy * vx,
          nl = Math.hypot(uy * vz - uz * vy, uz * vx - ux * vz, nz) || 1;
        const fa = base * FACE_ALPHA * (0.1 + 0.32 * Math.abs(nz / nl));
        const fill = `rgba(${col},${fa})`;
        const quad = (u, v) => {
          const a = [
              P[0][0] + (P[1][0] - P[0][0]) * u,
              P[0][1] + (P[1][1] - P[0][1]) * u,
            ],
            b = [
              P[3][0] + (P[2][0] - P[3][0]) * u,
              P[3][1] + (P[2][1] - P[3][1]) * u,
            ];
          return [a[0] + (b[0] - a[0]) * v, a[1] + (b[1] - a[1]) * v];
        };
        const test = maybe(bb(P));
        if (!test && !c.flive[fi]) {
          ctx.fillStyle = fill;
          ctx.beginPath();
          ctx.moveTo(P[0][0], P[0][1]);
          for (let i = 1; i < 4; i++) ctx.lineTo(P[i][0], P[i][1]);
          ctx.closePath();
          ctx.fill();
          continue;
        }
        let any = false;
        const shards = [];
        ctx.fillStyle = fill;
        ctx.beginPath();
        for (let gy = 0; gy < GRID; gy++)
          for (let gx = 0; gx < GRID; gx++) {
            const idx = fi * GRID * GRID + gy * GRID + gx;
            const u0 = gx / GRID,
              u1 = (gx + 1) / GRID,
              v0 = gy / GRID,
              v1 = (gy + 1) / GRID;
            const q = [quad(u0, v0), quad(u1, v0), quad(u1, v1), quad(u0, v1)];
            const cxp = (q[0][0] + q[2][0]) / 2,
              cyp = (q[0][1] + q[2][1]) / 2;
            if (test && c.fa[idx] >= TOTAL) {
              const h = hitAt(cxp, cyp, rF);
              if (h) kick(c.fa, c.fox, c.foy, c.frot, idx, h);
            }
            const a = c.fa[idx];
            if (a < TOTAL) {
              c.fa[idx] += dt;
              any = true;
            }
            const sf = scatter(a);
            if (sf <= 0) {
              ctx.moveTo(q[0][0], q[0][1]);
              for (let i = 1; i < 4; i++) ctx.lineTo(q[i][0], q[i][1]);
              ctx.closePath();
            } else shards.push([q, cxp, cyp, sf, idx]);
          }
        ctx.fill();
        if (shards.length) {
          /* shards share a few alpha levels, so each level is one fill */
          const bk = [[], [], [], [], [], []];
          for (const sh of shards)
            bk[Math.min(5, Math.round(sh[3] * 5))].push(sh);
          bk.forEach((list, lv) => {
            if (!list.length) return;
            ctx.fillStyle = `rgba(${col},${fa * (1 - (0.85 * lv) / 5)})`;
            ctx.beginPath();
            for (const [q, cxp, cyp, sf, idx] of list) {
              const th = c.frot[idx] * sf,
                cs = Math.cos(th),
                sn = Math.sin(th),
                ox = c.fox[idx] * sf,
                oy = c.foy[idx] * sf;
              q.forEach((p, i) => {
                const rx = p[0] - cxp,
                  ry = p[1] - cyp,
                  X = cxp + ox + rx * cs - ry * sn,
                  Y = cyp + oy + rx * sn + ry * cs;
                i ? ctx.lineTo(X, Y) : ctx.moveTo(X, Y);
              });
              ctx.closePath();
            }
            ctx.fill();
          });
        }
        c.flive[fi] = any ? 1 : 0;
      }
    }

    /* ---------- edges ---------- */
    const pieces = [];
    ctx.strokeStyle = `rgba(${col},${base})`;
    ctx.beginPath();
    for (let e = 0; e < E.length; e++) {
      const A = pts[E[e][0]],
        B = pts[E[e][1]];
      const ex = B[0] - A[0],
        ey = B[1] - A[1];
      const test = maybe([
        Math.min(A[0], B[0]),
        Math.min(A[1], B[1]),
        Math.max(A[0], B[0]),
        Math.max(A[1], B[1]),
      ]);
      if (!test && !c.elive[e]) {
        ctx.moveTo(A[0], A[1]);
        ctx.lineTo(B[0], B[1]);
        continue;
      } /* untouched edge: one line */
      let any = false;
      const hx = ex / SEG / 2,
        hy = ey / SEG / 2;
      for (let i = 0; i < SEG; i++) {
        const idx = e * SEG + i,
          tm = (i + 0.5) / SEG;
        const cx0 = A[0] + ex * tm,
          cy0 = A[1] + ey * tm;
        if (test && c.ea[idx] >= TOTAL) {
          const h = hitAt(cx0, cy0, rE);
          if (h) kick(c.ea, c.eox, c.eoy, c.erot, idx, h);
        }
        const a = c.ea[idx];
        if (a < TOTAL) {
          c.ea[idx] += dt;
          any = true;
        }
        const f = scatter(a);
        if (f <= 0) {
          ctx.moveTo(cx0 - hx, cy0 - hy);
          ctx.lineTo(cx0 + hx, cy0 + hy);
        } /* healthy sliver (batched) */ else {
          const th = c.erot[idx] * f,
            cs = Math.cos(th),
            sn = Math.sin(th);
          const qx = cx0 + c.eox[idx] * f,
            qy = cy0 + c.eoy[idx] * f;
          pieces.push([
            qx - (hx * cs - hy * sn),
            qy - (hx * sn + hy * cs),
            qx + (hx * cs - hy * sn),
            qy + (hx * sn + hy * cs),
            1 - 0.88 * f,
          ]);
        }
      }
      c.elive[e] = any ? 1 : 0;
    }
    ctx.stroke();
    if (pieces.length) {
      const bk = [[], [], [], [], [], []];
      for (const p of pieces)
        bk[Math.min(5, Math.round(((1 - p[4]) / 0.88) * 5))].push(p);
      bk.forEach((list, lv) => {
        if (!list.length) return;
        ctx.strokeStyle = `rgba(${col},${base * (1 - (0.88 * lv) / 5)})`;
        ctx.beginPath();
        for (const p of list) {
          ctx.moveTo(p[0], p[1]);
          ctx.lineTo(p[2], p[3]);
        }
        ctx.stroke();
      });
    }
  }

  let last = performance.now(),
    running = true;
  function frame(now) {
    const dt = Math.min((now - last) / 1000, 0.05);
    last = now;
    if (!reduce) {
      parx += (tx - parx) * Math.min(1, dt * 3);
      pary += (ty - pary) * Math.min(1, dt * 3); /* smooth parallax */
      for (const r of ripples) r.t += dt;
      for (let i = ripples.length - 1; i >= 0; i--)
        if (ripples[i].t * RIPPLE_SPEED > RIPPLE_MAX) ripples.splice(i, 1);
    }
    ctxs.forEach((x) => {
      x.clearRect(0, 0, W, H);
      x.lineWidth = 1.3;
      x.lineJoin = "round";
      x.lineCap = "round";
    });
    for (const c of cubes) {
      if (!reduce) {
        c.rx += c.wx * dt;
        c.ry += c.wy * dt;
        c.rz += c.wz * dt;
        c.x += c.vx * dt;
        c.y += c.vy * dt;
        const m = c.s * 1.8;
        if (c.x < -m) c.x = W + m;
        if (c.x > W + m) c.x = -m;
        if (c.y < -m) c.y = H + m;
        if (c.y > H + m) c.y = -m;
      }
      drawCube(ctxs[c.tier], c, dt);
    }
    moved = false;
    px = mx;
    py = my;
    if (running && !reduce) requestAnimationFrame(frame);
  }
  resize();
  addEventListener("resize", () => {
    resize();
    if (reduce) frame(performance.now());
  });
  document.addEventListener("visibilitychange", () => {
    running = !document.hidden;
    if (running && !reduce) {
      last = performance.now();
      requestAnimationFrame(frame);
    }
  });
  requestAnimationFrame(frame);
})();

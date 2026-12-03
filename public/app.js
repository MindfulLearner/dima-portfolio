// Portfolio di Joshua: HTML + CSS + JS, nessuna dipendenza, nessun build.
// Stesso layout della versione React. I dati del sito stanno tutti qui in cima.

const SOCIALS = [
  { name: "GitHub", link: "https://github.com/MindfulLearner", icon: "/svgIcons/github-svg.svg" },
  { name: "LinkedIn", link: "https://www.linkedin.com/in/joshua-dimaunahan-473977195/", icon: "/svgIcons/linkedin-svg.svg" },
  { name: "Gmail", link: "mailto:dimajosh1009@gmail.com", icon: "/svgIcons/gmail-svg.svg" },
  { name: "Twitter", link: "https://twitter.com/fungo93", icon: "/svgIcons/twitter-svg.svg" },
  { name: "Discord", link: "https://github.com/MindfulLearner", icon: "/svgIcons/discord-svg.svg" },
];

const SKILLS = [
  ["Next.js", "next-icon.png"], ["Typescript", "typescript-icon.png"], ["Tailwind", "tailwind-icon.png"],
  ["Docker", "docker-icon.png"], ["C#", "csharp-icon.png"], ["React", "react-icon.png"],
  ["Laravel", "laravel-icon.png"], ["C++", "cplusplus-icon.png"], ["Java", "java-icon.png"],
  ["Python", "python-icon.webp"], ["Vue.js", "vue-icon.png"], ["HTML", "html-icon.png"],
  ["CSS", "css-icon.png"], ["Git", "git-icon.png"], ["Figma", "figma-icon.png"],
  ["PHP", "php-icon.png"], ["Node", "node-icon.png"], ["MongoDB", "mongodb-icon.svg"],
  ["SQLite", "sqlite-icon.png"], ["Proxmox", "proxmox-icon.png"],
];

const SOFT = ["Communication", "Adaptability", "Problem-solving", "Collaboration", "Time Management", "Leadership", "Attention to Detail"];

// colori delle etichette, come nella versione React (sfondo chiaro, testo scuro)
const TAG_COLORS = ["teal", "blue", "yellow", "purple", "pink", "gray", "indigo", "green", "red", "orange"];

const WORKS = [
  { title: "LombBnB", role: "Full Stack Developer", year: "2024", description: "Project Manager", icon: "/lombnb/logo.png",
    link: "https://github.com/project-bnb/project-bnb-reports", button: "Link to Github Doc(ITA)", color: "#fed7aa", tags: [] },
  { title: "Svgestor", role: "Self-taught", year: "2024", description: "React Library", icon: "/svgestormaterial/svgestor-icon.png",
    link: "https://github.com/MindfulLearner/svgestor", button: "Link to Github Doc(ENG)", color: "#c084fc",
    tags: ["Tailwind", "React", "SVGO", "Library", "Nodejs", "Figma", "Learning", "OpenSource"] },
  { title: "Prometheus", role: "Self-taught", year: "2024", description: "Full Stack Developer", icon: "/prometheusmaterial/icon.svg",
    link: "https://github.com/prometheus-coding", button: "Link to Organization Github", color: "#60a5fa",
    tags: ["Tailwind", "React", "HTML", "CSS", "Figma", "Git", "Teamwork"] },
  { title: "DimaNet", role: "Self-taught", year: "2024", description: "Server Infrastructure", icon: "/icons/proxmox-icon.png",
    link: "https://github.com/MindfulLearner/dimaNet-homeLabServer", button: "Link to Documentation(IT)", color: "#fb923c",
    tags: ["Linux", "Nvim", "Docker", "Pentesting", "Proxmox", "ArchLinux", "Self-hosting", "NAS", "Learning"] },
  { title: "DimaFolio", role: "Self-taught", year: "2024", description: "Portfolio", icon: "/icons/react-icon.png",
    link: "https://github.com/MindfulLearner/dima-portfolio", button: "View the project!", color: "#3b82f6",
    tags: ["HTML", "CSS", "JavaScript", "Git", "Figma"] },
  { title: "Unieuro", role: "Employer", year: "2024", description: "Manager", icon: "/icons/unieuro-icon.png",
    link: "https://www.unieuro.it/online/", button: "Unieuro Website Shop!", color: "#f97316", tags: SOFT },
  { title: "McDonald", role: "Jolly", year: "2024", description: "Crew Member", icon: "/icons/mcdonald-icon.png",
    link: "https://www.mcdonalds.it/", button: "McDonald's Website", color: "#facc15", tags: SOFT },
];

// Menu in alto: stesse voci di VS Code, ma ognuna fa qualcosa di vero nel portfolio
const readOnly = () => toast("This editor is read-only: it's a portfolio 🙂", "info");
const MENU = {
  file: [["New File", readOnly], ["Open File...", () => openUrl(REPO + "public/app.js")], ["Open Folder...", () => openUrl(REPO.replace("/blob/", "/tree/") + "public")],
    ["Save", () => toast("Saved ✓", "success")], ["Save As...", readOnly], ["Save All", () => toast("Saved ✓", "success")],
    ["Close", () => toast("Window closing... just kidding", "warning")], ["Exit", () => toast("Application closing...", "error")]],
  edit: ["Undo", "Redo", "Cut", "Copy", "Paste", "Find", "Replace", "Find in Files"].map(l => [l, readOnly]),
  select: ["Select All", "Expand Selection", "Shrink Selection", "Select Line", "Select Word"].map(l => [l, readOnly]),
  view: [["Command Palette...", () => runInTerminal("help")], ["Explorer", () => goTo("explorer")],
    ["Terminal", () => terminals[0].focus()], ["Search", () => runInTerminal("ls")]],
  go: [["Presentation", () => goTo("presentation")], ["Skills", () => goTo("skills")], ["Contact", () => goTo("contact")],
    ...WORKS.map((w, i) => [w.title, () => goToWork(i)])],
  run: [["Start Debugging", () => runInTerminal("neofetch")], ["Run Without Debugging", () => runInTerminal("diceroll")],
    ["Stop", () => toast("Nothing is running", "warning")], ["Restart", () => location.reload()]],
  terminal: [["New Terminal", () => terminals[0].focus()], ["Split Terminal", () => terminals[1].focus()],
    ["Kill Terminal", () => terminals.forEach(t => t.clear())], ["Clear", () => terminals.forEach(t => t.clear())]],
  help: [["Welcome", () => goTo("presentation")], ["Show All Commands", () => runInTerminal("help")],
    ["Documentation", () => openUrl("https://github.com/MindfulLearner/dima-portfolio#readme")],
    ["Keyboard Shortcuts Reference", () => toast("Terminal: ↑ ↓ history, Tab completes, Esc skips the intro", "info")],
    ["About", () => runInTerminal("credits")]],
};

// L'explorer mostra i file veri del sito: cliccando un file di codice si apre il sorgente su GitHub
const REPO = "https://github.com/MindfulLearner/dima-portfolio/blob/master/";
const TREE = { name: "public", open: true, children: [
  { name: "index.html", status: "m" }, { name: "style.css", status: "n" }, { name: "app.js", status: "n" },
  { name: "icons", children: SKILLS.map(([, png]) => ({ name: png })) },
  { name: "svgIcons", children: SOCIALS.map(s => ({ name: s.icon.split("/").pop() })) },
  { name: "lombnb", children: [{ name: "logo.png" }] }, { name: "prometheusmaterial", children: [{ name: "icon.svg" }] },
  { name: "svgestormaterial", children: [{ name: "svgestor-icon.png" }] },
  { name: "manifest.json" }, { name: "robots.txt" }, { name: "favicon.ico" },
] };

// ---------- piccoli aiuti ----------
const $ = sel => document.querySelector(sel);
function el(tag, attrs = {}, ...children) {
  const node = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs)) {
    if (v == null || v === false) continue;
    if (k === "class") node.className = v;
    else if (k === "style") node.style.cssText = v;
    else if (k.startsWith("on")) node.addEventListener(k.slice(2), v);
    else node.setAttribute(k, v);
  }
  for (const c of children.flat()) if (c != null && c !== false) node.append(c.nodeType ? c : document.createTextNode(c));
  return node;
}
const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
const wait = ms => new Promise(r => setTimeout(r, ms));
const extLink = (href, ...kids) => el("a", { href, target: href.startsWith("mailto:") ? null : "_blank", rel: "noopener noreferrer" }, ...kids);

// ---------- 1. intro macOS ----------
async function intro() {
  const desk = $("#desktop");
  $("#clock").textContent = new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
  const icons = [["VSCode", "/favicon.ico"], ["React", "/icons/react-icon.png"], ["TypeScript", "/icons/typescript-icon.png"],
    ["Tailwind", "/icons/tailwind-icon.png"], ["Next.js", "/icons/next-icon.png"], ["Node.js", "/icons/node-icon.png"],
    ["Git", "/icons/git-icon.png"], ["Docker", "/icons/docker-icon.png"]];
  icons.forEach(([name, src], i) => $("#desktop-icons").append(
    el("div", { class: "desk-icon", style: `animation-delay:${0.2 + i * 0.1}s` }, el("div", {}, el("img", { src, alt: "" })), el("span", {}, name))));

  let done = false;
  const finish = () => {
    if (done) return; done = true;
    desk.classList.add("leaving");          // la finestra del terminale si allarga e diventa VS Code
    $("#vscode").inert = false;
    setTimeout(() => desk.remove(), reduceMotion ? 0 : 700);
  };
  $("#skip").addEventListener("click", finish);
  addEventListener("keydown", e => { if (e.key === "Escape") finish(); }, { once: true });
  if (reduceMotion || sessionStorage.getItem("intro-seen")) return finish();
  sessionStorage.setItem("intro-seen", "1");

  const mouse = $("#fake-mouse"), dock = $("#dock-terminal");
  await wait(1000);
  const r = dock.getBoundingClientRect();
  mouse.style.transform = `translate(${r.left + r.width / 2 - 4}px, ${r.top + r.height / 2 - 4}px)`;
  await wait(1500);
  if (done) return;
  dock.classList.add("clicked");
  desk.classList.add("term-open");
  await wait(400);
  for (const ch of "code .") { if (done) return; $("#typed").textContent += ch; await wait(100); }
  await wait(400);
  desk.classList.add("opening");
  await wait(500);
  finish();
}

// ---------- 2. VS Code ----------
function startVSCode() {
  buildMenu();
  buildSocials();
  buildSkills();
  buildWork();
  buildTree($("#tree"), TREE, "public");
  document.querySelectorAll(".term").forEach(t => terminals.push(makeTerminal(t)));
  // tab non attive e icona profilo: portano al pannello giusto
  document.querySelectorAll("[data-go]").forEach(b => {
    b.addEventListener("click", () => goTo(b.dataset.go));
    b.addEventListener("keydown", e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); goTo(b.dataset.go); } });
  });
  document.querySelectorAll("[data-toast]").forEach(b => b.addEventListener("click", () => toast(...b.dataset.toast.split("|"))));
}

const terminals = [];
const openUrl = url => window.open(url, "_blank", "noopener");
const runInTerminal = cmd => terminals[0].run(cmd);

// porta a un pannello: sul computer lo fa lampeggiare, sul telefono ci scorre
function goTo(name) {
  const panel = name === "explorer" ? $(".explorer") : $(`#panel-${name}`);
  if (!panel) return;
  if (matchMedia("(max-width: 820px)").matches) panel.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "start" });
  panel.classList.remove("flash");
  void panel.offsetWidth;            // riparte l'animazione anche se si clicca due volte
  panel.classList.add("flash");
  setTimeout(() => panel.classList.remove("flash"), 900);
}

function buildMenu() {
  const menu = $("#menu");
  const closeAll = () => menu.querySelectorAll("li.open").forEach(x => x.classList.remove("open"));
  for (const [title, items] of Object.entries(MENU)) {
    const li = el("li", {});
    const btn = el("button", { class: "menu-title",
      onclick: e => { e.stopPropagation(); const was = li.classList.contains("open"); closeAll(); if (!was) li.classList.add("open"); },
      onmouseenter: () => { if (menu.querySelector("li.open") && !li.classList.contains("open")) { closeAll(); li.classList.add("open"); } } }, title);
    li.append(btn, el("div", { class: "dropdown", role: "menu" }, items.map(([label, fn]) =>
      el("button", { role: "menuitem", onclick: e => { e.stopPropagation(); closeAll(); fn(); } }, label))));
    menu.append(li);
  }
  document.addEventListener("click", closeAll);
}

function buildSocials() {
  const track = $("#socials");
  // due copie uguali: il nastro scorre di metà e riparte senza scatti
  for (let r = 0; r < 4; r++) for (const s of SOCIALS) {
    track.append(el("a", { class: "social", href: s.link, target: s.link.startsWith("mailto:") ? null : "_blank", rel: "noopener noreferrer",
      "aria-label": s.name, "aria-hidden": r ? "true" : null, tabindex: r ? "-1" : null },
      el("span", { class: "social-icon", style: `--icon:url('${s.icon}')` })));
  }
}

function buildSkills() {
  const track = $("#skills");
  for (let r = 0; r < 2; r++) for (const [name, png] of SKILLS) {
    track.append(el("div", { class: "skill", "aria-hidden": r ? "true" : null }, el("img", { src: `/icons/${png}`, alt: "" }), el("span", {}, name)));
  }
}

let goToWork = () => {};

function buildWork() {
  const nav = $("#work-nav"), list = $("#work-list"), box = $("#work"), sections = [];
  const highlight = i => {
    const all = nav.querySelectorAll("button");
    all.forEach((b, k) => b.classList.toggle("on", k === i));
    // sul telefono la barra dei lavori scorre in orizzontale: porta in vista quello attivo
    if (nav.scrollWidth > nav.clientWidth) nav.scrollTo({ left: all[i].offsetLeft - 16, behavior: reduceMotion ? "auto" : "smooth" });
  };
  WORKS.forEach((w, i) => {
    const sec = el("article", { class: "job" },
      el("div", { class: "job-head" },
        el("img", { src: w.icon, alt: `${w.title} logo` }),
        el("div", { class: "job-text" }, el("div", { class: "job-meta" }, el("span", {}, w.role), el("span", {}, w.year)), el("h3", {}, w.title), el("div", {}, w.description)),
        el("a", { class: "job-btn", href: w.link, target: "_blank", rel: "noopener noreferrer", style: `background:${w.color}` }, w.button)),
      w.tags.length ? el("div", { class: "tags" }, w.tags.map((t, k) => el("span", { class: `tag-${TAG_COLORS[(k + i) % TAG_COLORS.length]}` }, t))) : null);
    sections.push(sec);
    list.append(sec);
    nav.append(el("button", { class: i ? "" : "on", onclick: () => goToWork(i) }, w.title));
  });

  // menu laterale, menu "go" e comando "work" usano tutti questa funzione
  let locked = null;
  goToWork = i => {
    goTo("work");
    highlight(i);                    // subito quello giusto, senza passare per gli altri
    clearTimeout(locked);
    locked = setTimeout(() => (locked = null), reduceMotion ? 50 : 1000);
    box.scrollTo({ top: sections[i].offsetTop - list.offsetTop, behavior: reduceMotion ? "auto" : "smooth" });
  };
  box.addEventListener("scrollend", () => { clearTimeout(locked); locked = null; });

  // scrollando a mano, il nome evidenziato segue la sezione in vista (in fondo: l'ultima)
  box.addEventListener("scroll", () => {
    if (locked) return;
    const atBottom = box.scrollTop + box.clientHeight >= box.scrollHeight - 4;
    let cur = 0;
    sections.forEach((sec, k) => { if (sec.offsetTop - list.offsetTop <= box.scrollTop + 80) cur = k; });
    highlight(atBottom ? sections.length - 1 : cur);
  }, { passive: true });
}

function buildTree(container, node, path, depth = 0) {
  const isFolder = !!node.children;
  const row = el("button", { class: "tree-row", style: `padding-left:${8 + depth * 14}px` },
    isFolder ? el("span", { class: "chev" }, node.open ? "▼" : "▶") : null,
    isFolder ? el("span", {}, "📁") : el("img", { src: fileIcon(node.name), alt: "" }),
    node.name,
    node.status ? el("span", { class: `dot ${node.status}` }, "●") : null);
  const wrap = el("div", { class: "tree-node" }, row);
  container.append(wrap);
  if (isFolder) {
    const kids = el("div", { class: "tree-kids" });
    kids.hidden = !node.open;
    node.children.forEach(c => buildTree(kids, c, `${path}/${c.name}`, depth + 1));
    wrap.append(kids);
    row.addEventListener("click", () => { kids.hidden = !kids.hidden; row.firstChild.textContent = kids.hidden ? "▶" : "▼"; });
  } else {
    row.addEventListener("click", () => {
      document.querySelectorAll(".tree-row.sel").forEach(r => r.classList.remove("sel"));
      row.classList.add("sel");
      // il codice si apre su GitHub, immagini e icone si aprono così come sono
      openUrl(/\.(html|css|js|json|txt)$/.test(node.name) ? REPO + path : "/" + path.replace(/^public\//, ""));
    });
  }
}
function fileIcon(name) {
  const ext = name.split(".").pop();
  return { html: "/icons/html-icon.png", css: "/icons/css-icon.png", js: "/icons/node-icon.png" }[ext] || "/icons/png-fungo-icon.png";
}

function toast(message, type = "info") {
  const t = $("#toast");
  t.textContent = message;
  t.className = type;
  t.hidden = false;
  clearTimeout(toast.timer);
  toast.timer = setTimeout(() => (t.hidden = true), 3000);
}

// ---------- 3. terminali ----------
const NEOFETCH_ART = `
        -@
       .##@
      .####@
      @#####@
    . *######@
   .##@o@#####@
  /############@
 /##############@
@######@**%######@
@######      %#####o
@######@       ######%
-@#######         ######@.
/#####h**          **%@####@
@H@*                      *%#@
*                              *`;

const COMMANDS = {
  help: "show all the commands that you can use",
  info: "show more information about me",
  neofetch: "show the system information",
  ls: "show the folders of the site",
  diceroll: "roll a dice of D&D, a number between 1 and 20",
  credits: "show the credits of the project",
  work: "list my works, or jump to one: work dimanet",
  clear: "clear the terminal",
};

function promptLine(theme) {
  const words = ["learner", "in", "dima-portfolio", "at", "dimorega-net-ct", "on", "feat/workingonit", "..."];
  return el("div", { class: `prompt ${theme}` }, words.map((w, i) => el("span", { class: `p${i}` }, w)));
}

function makeTerminal(term) {
  const theme = term.dataset.theme;
  const out = el("div");
  const input = el("input", { class: "term-input", "aria-label": "terminal command", autocomplete: "off", spellcheck: "false", autocapitalize: "off" });
  const form = el("form", {}, promptLine(theme), el("div", { class: "term-line" }, el("span", {}, "➔"), input));
  term.append(promptLine(theme), el("div", { class: `term-intro ${theme}` }, "➔ ", term.dataset.intro), out, form);
  term.addEventListener("click", () => { if (!getSelection().toString()) input.focus({ preventScroll: true }); });

  const history = []; let hIdx = 0;
  const print = (...nodes) => { out.append(...nodes); term.scrollTop = term.scrollHeight; };
  const kv = (k, v) => el("div", {}, el("span", { class: "k" }, k), " ", v);

  input.addEventListener("keydown", e => {
    if (e.key === "ArrowUp" && hIdx > 0) { e.preventDefault(); input.value = history[--hIdx]; }
    else if (e.key === "ArrowDown") { e.preventDefault(); hIdx = Math.min(history.length, hIdx + 1); input.value = history[hIdx] || ""; }
    else if (e.key === "Tab") { e.preventDefault(); const hit = Object.keys(COMMANDS).filter(c => c.startsWith(input.value)); if (hit.length === 1) input.value = hit[0]; }
  });

  form.addEventListener("submit", e => {
    e.preventDefault();
    const cmd = input.value.trim();
    input.value = "";
    if (!cmd) return;
    history.push(cmd); hIdx = history.length;
    // quello che scrive il visitatore finisce solo in nodi di testo: niente HTML iniettabile
    print(el("div", { class: "echo" }, promptLine(theme), el("div", {}, "~ ", cmd)));
    const [name, ...args] = cmd.split(/\s+/);
    if (name === "work" && args.length) {
      const want = args.join(" ").toLowerCase();
      const i = WORKS.findIndex(w => w.title.toLowerCase().startsWith(want));
      if (i >= 0) { goToWork(i); print(el("div", { class: "block" }, `➔ opening ${WORKS[i].title}`)); }
      else print(el("div", { class: "block" }, el("span", { class: "err" }, "Error:"), ` no work called "${want}". Type `, el("span", { class: "k" }, "work"), " to see them."));
      return;
    }
    switch (cmd) {
      case "help":
        print(el("div", { class: "block" }, el("div", { class: "title" }, "Available commands:"),
          Object.entries(COMMANDS).map(([c, d]) => kv(c, d))));
        break;
      case "info":
        print(el("div", { class: "block" },
          el("div", { class: "title" }, "About Me:"), el("div", {}, "\"I'm passionate about learning. I admire creative thinking.\""),
          el("div", { class: "title" }, "Technologies:"),
          el("div", { class: "techs" }, [["React", "react"], ["TypeScript", "typescript"], ["Tailwind", "tailwind"], ["Node.js", "node"], ["Git", "git"]]
            .map(([n, i]) => el("span", {}, el("img", { src: `/icons/${i}-icon.png`, alt: "" }), n))),
          el("div", { class: "title" }, "Contact:"),
          kv("Email:", extLink("mailto:dimajosh1009@gmail.com", "dimajosh1009@gmail.com")),
          kv("GitHub:", extLink("https://github.com/MindfulLearner", "@MindfulLearner")),
          kv("LinkedIn:", extLink("https://www.linkedin.com/in/joshua-dimaunahan-473977195/", "Joshua Dimaunahan"))));
        break;
      case "neofetch":
        print(el("div", { class: "neofetch" }, el("pre", {}, NEOFETCH_ART), el("div", {},
          el("div", { class: "title" }, "learner@dimorega-net-ct"), "-----------------------",
          [["OS:", "Arch Linux x86_64"], ["Host:", "HP EliteDesk 800 G3 SFF"], ["Kernel:", "6.8.4-2-pve"], ["Uptime:", "7 hours, 8 mins"],
            ["Packages:", "331 (pacman)"], ["Shell:", "zsh 5.9"], ["Terminal:", "/dev/pts/11"], ["CPU:", "Intel i5-6500 (4) @ 3.600GHz"],
            ["GPU:", "Intel HD Graphics 530"], ["Memory:", "2413MiB / 8096MiB"]].map(([k, v]) => kv(k, v)))));
        break;
      case "ls":
        print(el("div", { class: "block ls" }, TREE.children.map(c => el("span", { class: c.children ? "dir" : "" }, c.name + (c.children ? "/" : "")))));
        break;
      case "diceroll": {
        const n = 1 + Math.floor(Math.random() * 20);
        print(el("div", { class: "block" }, `🎲 You rolled ${n}`, n === 20 ? " ✨ critical hit!" : n === 1 ? " 💀 critical fail" : ""));
        break;
      }
      case "credits":
        print(el("div", { class: "block" }, el("div", { class: "title" }, "Credits"),
          kv("Developer:", "Joshua Dimaunahan"), kv("Location:", "Milano, Italy"), kv("Portfolio:", "HTML + CSS + JavaScript, zero dependencies"),
          kv("Inspiration:", "VSCode + Arch Linux Terminal"),
          el("div", { class: "muted" }, "\"Thank you for visiting my portfolio. Feel free to explore and get in touch!\"")));
        break;
      case "clear":
        out.replaceChildren();
        break;
      case "work":
        print(el("div", { class: "block ls" }, WORKS.map((w, i) => el("button", { class: "dir", onclick: () => goToWork(i) }, w.title.toLowerCase()))));
        break;
      default:
        print(el("div", { class: "block" }, el("span", { class: "err" }, "Error:"), ` Command not found: "${cmd}"`,
          el("div", {}, "Type ", el("span", { class: "k" }, "help"), " to see all available commands.")));
    }
  });
  return {
    run: cmd => { input.value = cmd; form.requestSubmit(); },
    clear: () => out.replaceChildren(),
    focus: () => { term.scrollIntoView({ block: "nearest" }); input.focus({ preventScroll: true }); },
  };
}

startVSCode();
intro();

// Portfolio di Joshua: HTML + CSS + JS, nessuna dipendenza, nessun build.
// I dati del sito stanno tutti qui in cima.

const SOCIALS = [
  { name: "GitHub", handle: "@MindfulLearner", link: "https://github.com/MindfulLearner", icon: "/svgIcons/github-svg.svg" },
  { name: "LinkedIn", handle: "Joshua Dimaunahan", link: "https://www.linkedin.com/in/joshua-dimaunahan-473977195/", icon: "/svgIcons/linkedin-svg.svg" },
  { name: "Email", handle: "dimajosh1009@gmail.com", link: "mailto:dimajosh1009@gmail.com", icon: "/svgIcons/gmail-svg.svg" },
  { name: "Twitter", handle: "@fungo93", link: "https://twitter.com/fungo93", icon: "/svgIcons/twitter-svg.svg" },
];

const SKILLS = [
  ["Next.js", "next-icon.png"], ["TypeScript", "typescript-icon.png"], ["React", "react-icon.png"],
  ["Vue.js", "vue-icon.png"], ["Tailwind", "tailwind-icon.png"], ["HTML", "html-icon.png"], ["CSS", "css-icon.png"],
  ["Node", "node-icon.png"], ["PHP", "php-icon.png"], ["Laravel", "laravel-icon.png"], ["Python", "python-icon.webp"],
  ["Java", "java-icon.png"], ["C#", "csharp-icon.png"], ["C++", "cplusplus-icon.png"],
  ["MongoDB", "mongodb-icon.svg"], ["SQLite", "sqlite-icon.png"], ["Docker", "docker-icon.png"],
  ["Proxmox", "proxmox-icon.png"], ["Git", "git-icon.png"], ["Figma", "figma-icon.png"],
];

const SOFT = ["Communication", "Adaptability", "Problem-solving", "Collaboration", "Time Management", "Leadership", "Attention to Detail"];

const WORKS = [
  { title: "LombBnB", role: "Full Stack Developer", kind: "Project Manager", year: "2024", icon: "/lombnb/logo.png",
    link: "https://github.com/project-bnb/project-bnb-reports", button: "GitHub docs (ITA)",
    images: ["/lombnb/primo.png", "/lombnb/secondo.png", "/lombnb/terzo.png", "/lombnb/quarto.png"], tags: [] },
  { title: "Svgestor", role: "Self-taught", kind: "React Library", year: "2024", icon: "/svgestormaterial/svgestor-icon.png",
    link: "https://github.com/MindfulLearner/svgestor", button: "GitHub docs (ENG)",
    images: ["/svgestormaterial/SVG-iconexampl.png", "/svgestormaterial/logofull.png"],
    tags: ["Tailwind", "React", "SVGO", "Library", "Node.js", "Figma", "Open Source"] },
  { title: "Prometheus", role: "Full Stack Developer", kind: "Organization", year: "2024", icon: "/prometheusmaterial/icon.svg",
    link: "https://github.com/prometheus-coding", button: "Organization on GitHub",
    images: ["/prometheusmaterial/Header.jpeg", "/prometheusmaterial/workwithus.jpeg"],
    tags: ["Tailwind", "React", "HTML", "CSS", "Figma", "Git", "Teamwork"] },
  { title: "DimaNet", role: "Self-taught", kind: "Server Infrastructure", year: "2024", icon: "/icons/proxmox-icon.png",
    link: "https://github.com/MindfulLearner/dimaNet-homeLabServer", button: "Documentation (ITA)",
    images: ["/proxmoxmaterial/Server.png", "/proxmoxmaterial/archlinuxdesk.png", "/proxmoxmaterial/VMARCH.png",
      "/proxmoxmaterial/distrocont.png", "/proxmoxmaterial/VerticalScaling.png", "/proxmoxmaterial/Grub.png"],
    tags: ["Linux", "Proxmox", "Arch Linux", "Docker", "Neovim", "Self-hosting", "NAS", "Pentesting"] },
  { title: "DimaFolio", role: "Self-taught", kind: "This portfolio", year: "2024", icon: "/icons/png-fungo-icon.png",
    link: "https://github.com/MindfulLearner/dima-portfolio", button: "Source code",
    images: ["/dimafoliomaterial/port.png", "/dimafoliomaterial/asd.png"],
    tags: ["HTML", "CSS", "JavaScript", "Figma", "Git"] },
  { title: "Boolean", role: "Course", kind: "Full Stack Developer", year: "2024", icon: "/icons/boolean-icon.png",
    link: "https://github.com/MindfulLearner/php-oop-2", button: "My favorite project",
    images: ["/booleanmaterial/layout.png", "/booleanmaterial/laravel1.png", "/booleanmaterial/laravel2.png", "/booleanmaterial/mysql1.png"],
    tags: ["Laravel", "PHP", "MySQL", "Vue.js", "HTML", "CSS", "Git", "Teamwork"] },
  { title: "Unieuro", role: "Employee", kind: "Manager", year: "2024", icon: "/icons/unieuro-icon.png",
    link: "https://www.unieuro.it/online/", button: "Unieuro shop",
    images: ["/unieuromaterial/Unieuro-nuova-sede-e1637591871788.jpg", "/unieuromaterial/uneiruorinasce.jpeg"], tags: SOFT },
  { title: "McDonald's", role: "Jolly", kind: "Crew Member", year: "2024", icon: "/icons/mcdonald-icon.png",
    link: "https://www.mcdonalds.it/", button: "McDonald's Italy",
    images: ["/macdonaldmaterial/greendon.jpg", "/macdonaldmaterial/mcpata.jpg"], tags: SOFT },
];

const slug = s => s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");

// ---------- i "file" del VS Code: ognuno è una vista ----------
const FILES = {
  "README.md": { icon: "md", lang: "Markdown", render: viewReadme },
  "skills.json": { icon: "json", lang: "JSON", render: viewSkills },
  "contact.ts": { icon: "ts", lang: "TypeScript", render: viewContact },
};
WORKS.forEach(w => { FILES[`work/${slug(w.title)}.md`] = { icon: "md", lang: "Markdown", render: () => viewWork(w), work: w }; });

// ---------- piccoli aiuti ----------
const $ = sel => document.querySelector(sel);
function el(tag, attrs = {}, ...children) {
  const node = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs)) {
    if (v == null || v === false) continue;
    if (k === "class") node.className = v;
    else if (k === "style") node.style.cssText = v;
    else if (k.startsWith("on")) node.addEventListener(k.slice(2), v);
    else node.setAttribute(k, v === true ? "" : v);
  }
  for (const c of children.flat()) if (c != null && c !== false) node.append(c.nodeType ? c : document.createTextNode(c));
  return node;
}
const ext = path => path.split(".").pop();
const base = path => path.split("/").pop();
const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
const wait = ms => new Promise(r => setTimeout(r, ms));
const extLink = (href, ...kids) => el("a", { href, target: href.startsWith("mailto:") ? null : "_blank", rel: "noopener noreferrer" }, ...kids);

// ---------- 1. intro ----------
async function intro() {
  const desk = $("#desktop");
  $("#clock").textContent = new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
  let done = false;
  const finish = () => {
    if (done) return; done = true;
    desk.classList.add("leaving");          // la finestra del terminale si allarga e diventa VS Code
    $("#vscode").inert = false;
    setTimeout(() => { desk.remove(); $("#editor").focus({ preventScroll: true }); }, reduceMotion ? 0 : 650);
  };
  $("#skip").addEventListener("click", finish);
  addEventListener("keydown", e => { if (e.key === "Escape") finish(); }, { once: true });
  if (reduceMotion || sessionStorage.getItem("intro-seen")) return finish();
  sessionStorage.setItem("intro-seen", "1");

  const mouse = $("#fake-mouse"), dock = $("#dock-terminal");
  await wait(600);
  const r = dock.getBoundingClientRect();
  mouse.style.transform = `translate(${r.left + r.width / 2 - 4}px, ${r.top + r.height / 2 - 4}px)`;
  await wait(1100);
  if (done) return;
  dock.classList.add("clicked");
  desk.classList.add("term-open");
  await wait(350);
  for (const ch of "code .") { if (done) return; $("#typed").textContent += ch; await wait(90); }
  await wait(300);
  desk.classList.add("opening");
  await wait(500);
  finish();
}

// ---------- 2. VS Code ----------
const state = { open: [], active: null };

function startVSCode() {
  buildMenu();
  buildTree();
  makeTerminal($("#term"));
  // da un link tipo /#work/dimanet.md si apre direttamente quel file
  const fromHash = decodeURIComponent(location.hash.slice(1));
  openFile(FILES[fromHash] ? fromHash : "README.md");
  if (FILES[fromHash] && fromHash !== "README.md") state.open.unshift("README.md"), renderTabs();

  $("#act-explorer").addEventListener("click", toggleSidebar);
  $("#act-terminal").addEventListener("click", togglePanel);
  $("#panel-close").addEventListener("click", togglePanel);
  $("#command-btn").addEventListener("click", openPalette);
  // sul telefono si parte con explorer e terminale chiusi: si aprono dalla barra a sinistra
  if (matchMedia("(max-width: 820px)").matches) {
    document.body.classList.add("side-hidden", "panel-hidden");
    for (const id of ["#act-explorer", "#act-terminal"]) { $(id).classList.remove("on"); $(id).setAttribute("aria-pressed", "false"); }
  }

  addEventListener("keydown", e => {
    const mod = e.ctrlKey || e.metaKey;
    if (mod && e.key.toLowerCase() === "p") { e.preventDefault(); openPalette(); }
    else if (mod && e.key.toLowerCase() === "b") { e.preventDefault(); toggleSidebar(); }
    else if (e.ctrlKey && e.key === "`") { e.preventDefault(); togglePanel(); }
    else if (e.key === "Escape") closePalette();
  });
  addEventListener("hashchange", () => { const f = decodeURIComponent(location.hash.slice(1)); if (FILES[f]) openFile(f); });
}

function openFile(path) {
  if (!state.open.includes(path)) state.open.push(path);
  state.active = path;
  history.replaceState(null, "", "#" + path);
  renderTabs();
  document.querySelectorAll(".tree-row").forEach(r => r.classList.toggle("sel", r.dataset.path === path));
  $("#crumbs").replaceChildren(...["dima-portfolio", ...path.split("/")].flatMap((p, i, a) => [el("span", {}, p), i < a.length - 1 ? el("i", {}, "›") : null]).filter(Boolean));
  $("#sb-file").textContent = FILES[path].lang;
  const editor = $("#editor");
  editor.replaceChildren(el("div", { class: "doc" }, FILES[path].render()));
  editor.scrollTop = 0;
  if (matchMedia("(max-width: 820px)").matches) document.body.classList.add("side-hidden");
}

function closeFile(path) {
  const i = state.open.indexOf(path);
  state.open.splice(i, 1);
  if (!state.open.length) state.open.push("README.md");
  if (state.active === path) openFile(state.open[Math.max(0, i - 1)]);
  else renderTabs();
}

function renderTabs() {
  $("#tabbar").replaceChildren(...state.open.map(path => {
    const tab = el("div", { class: "tab" + (path === state.active ? " on" : ""), role: "tab", "aria-selected": String(path === state.active), tabindex: "0",
      onclick: () => openFile(path), onkeydown: e => { if (e.key === "Enter") openFile(path); },
      onauxclick: e => { if (e.button === 1) closeFile(path); } },
      fileBadge(path), base(path),
      el("button", { class: "tab-x", "aria-label": `Close ${base(path)}`, onclick: e => { e.stopPropagation(); closeFile(path); } }, "✕"));
    return tab;
  }));
  $("#tabbar .tab.on")?.scrollIntoView({ block: "nearest", inline: "nearest" });
}

function fileBadge(path) {
  const e = ext(path);
  return el("span", { class: `badge ${e}` }, { md: "M↓", json: "{}", ts: "TS" }[e] || "•");
}

function buildTree() {
  const tree = $("#tree");
  const row = (path, label, depth, extra = {}) => el("button", {
    class: "tree-row", "data-path": path, style: `--depth:${depth}`, role: "treeitem",
    onclick: () => openFile(path), ...extra }, fileBadge(path), label);
  const workKids = el("div", { role: "group" }, WORKS.map(w => row(`work/${slug(w.title)}.md`, `${slug(w.title)}.md`, 1)));
  const folder = el("button", { class: "tree-row folder", style: "--depth:0", role: "treeitem", "aria-expanded": "true",
    onclick: () => { workKids.hidden = !workKids.hidden; folder.setAttribute("aria-expanded", String(!workKids.hidden)); } },
    el("span", { class: "chev" }, "›"), "work");
  tree.append(folder, workKids, row("README.md", "README.md", 0), row("contact.ts", "contact.ts", 0), row("skills.json", "skills.json", 0));
}

function toggleSidebar() {
  document.body.classList.toggle("side-hidden");
  $("#act-explorer").classList.toggle("on", !document.body.classList.contains("side-hidden"));
  $("#act-explorer").setAttribute("aria-pressed", String(!document.body.classList.contains("side-hidden")));
}
function togglePanel() {
  document.body.classList.toggle("panel-hidden");
  const visible = !document.body.classList.contains("panel-hidden");
  $("#act-terminal").classList.toggle("on", visible);
  $("#act-terminal").setAttribute("aria-pressed", String(visible));
  if (visible) $("#term input")?.focus();
}

// menu in alto: poche voci, ma tutte funzionano
function buildMenu() {
  const MENU = {
    File: [["Open README.md", () => openFile("README.md")], ["Go to File...  Ctrl+P", openPalette], ["Close Tab", () => closeFile(state.active)]],
    View: [["Explorer  Ctrl+B", toggleSidebar], ["Terminal  Ctrl+`", togglePanel]],
    Go: WORKS.map(w => [w.title, () => openFile(`work/${slug(w.title)}.md`)]),
    Help: [["Contact me", () => openFile("contact.ts")], ["Source on GitHub", () => open("https://github.com/MindfulLearner/dima-portfolio", "_blank", "noopener")]],
  };
  const menu = $("#menu");
  const closeAll = () => menu.querySelectorAll(".open").forEach(x => x.classList.remove("open"));
  for (const [title, items] of Object.entries(MENU)) {
    const wrap = el("div", { class: "menu-item" });
    const btn = el("button", { class: "menu-title", "aria-haspopup": "true",
      onclick: e => { e.stopPropagation(); const was = wrap.classList.contains("open"); closeAll(); if (!was) wrap.classList.add("open"); },
      onmouseenter: () => { if (menu.querySelector(".open") && !wrap.classList.contains("open")) { closeAll(); wrap.classList.add("open"); } } }, title);
    const drop = el("div", { class: "dropdown", role: "menu" }, items.map(([label, fn]) => {
      const [name, key] = label.split("  ");
      return el("button", { role: "menuitem", onclick: () => { closeAll(); fn(); } }, el("span", {}, name), key ? el("kbd", {}, key) : null);
    }));
    wrap.append(btn, drop);
    menu.append(wrap);
  }
  document.addEventListener("click", closeAll);
}

// palette Ctrl+P
function openPalette() {
  const pal = $("#palette"), input = $("#palette-input");
  pal.hidden = false; input.value = ""; renderPalette(); input.focus();
  input.oninput = renderPalette;
  input.onkeydown = e => {
    const items = [...document.querySelectorAll("#palette-list button")];
    let i = items.findIndex(b => b.classList.contains("on"));
    if (e.key === "ArrowDown" || e.key === "ArrowUp") {
      e.preventDefault(); items[i]?.classList.remove("on");
      i = (i + (e.key === "ArrowDown" ? 1 : -1) + items.length) % items.length; items[i]?.classList.add("on");
    } else if (e.key === "Enter") items[i]?.click();
  };
  pal.onclick = e => { if (e.target === pal) closePalette(); };
}
function closePalette() { $("#palette").hidden = true; }
function renderPalette() {
  const q = $("#palette-input").value.toLowerCase();
  const list = Object.keys(FILES).filter(p => p.toLowerCase().includes(q));
  $("#palette-list").replaceChildren(...list.map((p, i) => el("button", { class: i ? "" : "on", role: "option",
    onclick: () => { closePalette(); openFile(p); } }, fileBadge(p), base(p), el("small", {}, p.includes("/") ? p.split("/")[0] : ""))));
}

// ---------- viste ----------
function viewReadme() {
  return [
    el("div", { class: "hero" },
      el("p", { class: "kicker" }, "# README.md"),
      el("h1", {}, "Hello, I'm Joshua."),
      el("p", { class: "lead" }, "Software developer learner based in Milan, Italy. I like building things, self-hosting my own servers and learning something new every day."),
      el("div", { class: "actions" },
        el("button", { class: "btn primary", onclick: () => openFile(`work/${slug(WORKS[0].title)}.md`) }, "See my work"),
        el("button", { class: "btn", onclick: () => openFile("contact.ts") }, "Contact me"),
        el("button", { class: "btn ghost", onclick: () => { document.body.classList.remove("panel-hidden"); $("#act-terminal").classList.add("on"); $("#term input").focus(); } }, "Open the terminal"))),
    el("blockquote", {}, "Making good questions and answers is the key of human progress, grateful on learning new things.", el("cite", {}, "Joshua Dimaunahan")),
    el("h2", {}, "## Work"),
    el("div", { class: "cards" }, WORKS.map(w => el("button", { class: "card", onclick: () => openFile(`work/${slug(w.title)}.md`) },
      el("img", { src: w.icon, alt: "", loading: "lazy" }), el("span", {}, el("b", {}, w.title), el("small", {}, w.kind))))),
    el("h2", {}, "## Tips"),
    el("ul", { class: "tips" },
      el("li", {}, el("kbd", {}, "Ctrl P"), " jump to any file"),
      el("li", {}, el("kbd", {}, "Ctrl B"), " show / hide the explorer"),
      el("li", {}, el("kbd", {}, "Ctrl `"), " show / hide the terminal, try ", el("code", {}, "neofetch"))),
  ];
}

function viewSkills() {
  return [
    el("p", { class: "kicker" }, "// skills.json"),
    el("h1", {}, "Skills"),
    el("p", { class: "lead" }, "Languages, frameworks and tools I have worked with."),
    el("div", { class: "skills" }, SKILLS.map(([name, png]) => el("div", { class: "skill" }, el("img", { src: `/icons/${png}`, alt: "", loading: "lazy" }), name))),
  ];
}

function viewContact() {
  return [
    el("p", { class: "kicker" }, "// contact.ts"),
    el("h1", {}, "Let's talk"),
    el("p", { class: "lead" }, "I'm available on these platforms, contact me for any project or job opportunity."),
    el("div", { class: "socials" }, SOCIALS.map(s => extLink(s.link, el("span", { class: "mask", style: `--icon:url('${s.icon}')` }), el("span", {}, el("b", {}, s.name), el("small", {}, s.handle))))),
  ];
}

function viewWork(w) {
  const i = WORKS.indexOf(w), prev = WORKS[i - 1], next = WORKS[i + 1];
  return [
    el("div", { class: "job-head" },
      el("img", { src: w.icon, alt: "" }),
      el("div", {}, el("p", { class: "kicker" }, `${w.role} · ${w.year}`), el("h1", {}, w.title), el("p", { class: "lead" }, w.kind)),
      extLink(w.link, w.button + " ↗")),
    w.tags.length ? el("div", { class: "tags" }, w.tags.map(t => el("span", {}, t))) : null,
    el("div", { class: "gallery" }, w.images.map(src => el("button", { class: "shot", onclick: () => zoom(src, w.title) }, el("img", { src, alt: `${w.title} screenshot`, loading: "lazy" })))),
    el("div", { class: "pager" },
      prev ? el("button", { class: "btn", onclick: () => openFile(`work/${slug(prev.title)}.md`) }, "← " + prev.title) : el("span"),
      next ? el("button", { class: "btn", onclick: () => openFile(`work/${slug(next.title)}.md`) }, next.title + " →") : el("span")),
  ];
}

function zoom(src, alt) {
  const box = el("div", { class: "zoom", onclick: () => box.remove(), role: "dialog", "aria-label": alt }, el("img", { src, alt }));
  document.body.append(box);
  addEventListener("keydown", e => { if (e.key === "Escape") box.remove(); }, { once: true });
}

// ---------- 3. terminale ----------
const NEOFETCH_ART = `       /\\
      /  \\
     /\\   \\
    /      \\
   /   ,,   \\
  /   |  |  -\\
 /_-''    ''-_\\`;

const COMMANDS = {
  help: "show all commands",
  ls: "list the files",
  "open <file>": "open a file in the editor",
  info: "who I am",
  neofetch: "my homelab system info",
  diceroll: "roll a D20",
  credits: "credits of the project",
  clear: "clear the terminal",
};

function makeTerminal(term) {
  const out = el("div");
  const input = el("input", { class: "term-input", "aria-label": "Terminal command", autocomplete: "off", spellcheck: "false", autocapitalize: "off" });
  const prompt = () => el("span", { class: "prompt" }, el("span", { class: "u" }, "learner"), "@", el("span", { class: "h" }, "dimorega-net"), " ", el("span", { class: "d" }, "~/dima-portfolio"), " ", el("span", { class: "b" }, "(master)"), " $ ");
  const form = el("form", { class: "term-line" }, prompt(), input);
  term.append(el("div", { class: "muted" }, "Part of my coding journey is thanks to Linux and the terminal. Type help to see the commands."), out, form);
  term.addEventListener("click", () => { if (!getSelection().toString()) input.focus({ preventScroll: true }); });

  const history = []; let hIdx = 0;
  const print = (...nodes) => { out.append(...nodes); term.scrollTop = term.scrollHeight; };
  const kv = (k, v) => el("div", {}, el("span", { class: "k" }, k), v);

  input.addEventListener("keydown", e => {
    if (e.key === "ArrowUp" && hIdx > 0) { e.preventDefault(); input.value = history[--hIdx]; }
    else if (e.key === "ArrowDown") { e.preventDefault(); hIdx = Math.min(history.length, hIdx + 1); input.value = history[hIdx] || ""; }
    else if (e.key === "Tab") {
      e.preventDefault();
      const words = [...Object.keys(COMMANDS).map(c => c.split(" ")[0]), ...Object.keys(FILES).map(f => "open " + f)];
      const hit = words.filter(w => w.startsWith(input.value));
      if (hit.length === 1) input.value = hit[0];
      else if (hit.length > 1) print(el("div", { class: "ls" }, hit.map(h => el("span", {}, h))));
    } else if (e.key === "l" && e.ctrlKey) { e.preventDefault(); out.replaceChildren(); }
  });

  form.addEventListener("submit", e => {
    e.preventDefault();
    const cmd = input.value.trim();
    input.value = "";
    // quello che scrive il visitatore finisce solo in nodi di testo: niente HTML iniettabile
    print(el("div", {}, prompt(), cmd));
    if (!cmd) return;
    history.push(cmd); hIdx = history.length;
    const [name, ...args] = cmd.split(/\s+/);
    switch (name) {
      case "help":
        print(el("div", { class: "block" }, Object.entries(COMMANDS).map(([c, d]) => kv(c, d))));
        break;
      case "ls":
        print(el("div", { class: "ls" }, Object.keys(FILES).filter(f => !f.includes("/")).map(f => el("span", {}, f)), el("span", { class: "dir" }, "work/")));
        break;
      case "cd":
        print(el("div", {}, "you are already home 🏠"));
        break;
      case "open":
      case "code":
      case "cat": {
        const target = args.join(" ").replace(/^\.\//, "");
        const path = Object.keys(FILES).find(f => f === target || base(f) === target || base(f) === target + ".md");
        if (path) { openFile(path); print(el("div", { class: "ok" }, `opened ${path}`)); }
        else print(el("div", {}, el("span", { class: "err" }, "no such file: "), target || "(empty)", ". Try ", el("span", { class: "k" }, "ls")));
        break;
      }
      case "info":
        print(el("div", { class: "block" },
          el("div", {}, "I'm passionate about learning. I admire creative thinking."),
          kv("email", extLink("mailto:dimajosh1009@gmail.com", "dimajosh1009@gmail.com")),
          kv("github", extLink("https://github.com/MindfulLearner", "@MindfulLearner")),
          kv("linkedin", extLink("https://www.linkedin.com/in/joshua-dimaunahan-473977195/", "Joshua Dimaunahan"))));
        break;
      case "neofetch":
        print(el("div", { class: "neofetch" }, el("pre", {}, NEOFETCH_ART), el("div", {},
          el("div", { class: "u" }, "learner@dimorega-net"), el("div", { class: "muted" }, "--------------------"),
          [["OS", "Arch Linux x86_64"], ["Host", "HP EliteDesk 800 G3 SFF"], ["Kernel", "6.8.4-2-pve"], ["Shell", "zsh 5.9"],
            ["CPU", "Intel i5-6500 (4) @ 3.600GHz"], ["GPU", "Intel HD Graphics 530"], ["Memory", "2413MiB / 8096MiB"]].map(([k, v]) => kv(k, v)))));
        break;
      case "diceroll": {
        const n = 1 + Math.floor(Math.random() * 20);
        print(el("div", {}, `🎲 ${n}`, n === 20 ? "  critical hit!" : n === 1 ? "  critical fail" : ""));
        break;
      }
      case "credits":
        print(el("div", { class: "block" }, kv("developer", "Joshua Dimaunahan"), kv("made with", "HTML + CSS + JavaScript, zero dependencies"),
          kv("inspired by", "VS Code + the Arch Linux terminal"), el("div", { class: "muted" }, "Thanks for visiting, feel free to get in touch!")));
        break;
      case "clear":
        out.replaceChildren();
        break;
      case "sudo":
        print(el("div", {}, "nice try 😄"));
        break;
      default:
        print(el("div", {}, el("span", { class: "err" }, "command not found: "), name, ". Type ", el("span", { class: "k" }, "help")));
    }
  });
}

startVSCode();
intro();

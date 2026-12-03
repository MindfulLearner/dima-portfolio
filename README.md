# Dima Portfolio - Interactive Developer Portfolio

A portfolio that looks like VS Code. Everything that looks clickable does something: menus, tabs, explorer, and two small terminals (`help`, `work dimanet`, `neofetch`, arrow keys for history, Tab to complete).

**Live:** https://dima-portfolio.vercel.app/

## Stack

Plain **HTML + CSS + JavaScript**. No framework, no `npm install`, no build step, so no dependencies to keep patched.

```
public/
  index.html   the page
  style.css    all the styles
  app.js       data (works, skills, socials) + editor + terminal
  icons/ lombnb/ prometheusmaterial/ ...   images
vercel.json    serves public/ as is, with security headers (CSP)
tests/         browser checks (Playwright, run with `pw prova tests/`)
```

Run it locally:

```bash
python3 -m http.server 5190 -d public
# open http://localhost:5190
```

To change the content, edit the arrays at the top of `public/app.js`.

## 🗄️ Archived: the No-Login GitHub PR Contribution System

Until December 2026 the site had a `git commit -m "email"` command that opened a real PR on this repo
through an AWS Lambda. It was fun, but it filled the repo with hundreds of `contribution-*` branches
and kept a write token behind a public endpoint, so it is switched off. The video and the docs stay as history.

[![Watch the video](https://img.youtube.com/vi/jAPsogc6pxU/maxresdefault.jpg)](https://youtu.be/jAPsogc6pxU)

[Issue #49 - Implementation Details](https://github.com/MindfulLearner/dima-portfolio/issues/49)

**English 🇬🇧:**
- [Overview Documentation](https://github.com/MindfulLearner/dima-portfolio/blob/master/docs/overview.md)
- [Tutorial Guide](https://github.com/MindfulLearner/dima-portfolio/blob/master/docs/tutorialCommitEng.md)

**Italiano 🇮🇹:**
- [Documentazione Panoramica](https://github.com/MindfulLearner/dima-portfolio/blob/master/docs/overview-it.md)
- [Guida Tutorial](https://github.com/MindfulLearner/dima-portfolio/blob/master/docs/tutorialCommitIta.md)


<!-- ALL-CONTRIBUTORS-BADGE:START - Do not remove or modify this section -->
[![All Contributors](https://img.shields.io/badge/all_contributors-23-orange.svg?style=flat-square)](#contributors-)
<!-- ALL-CONTRIBUTORS-BADGE:END -->

## Contributors ✨

Thanks goes to these wonderful people
<!-- ALL-CONTRIBUTORS-LIST:START - Do not remove or modify this section -->
<!-- prettier-ignore-start -->
<!-- markdownlint-disable -->
<table>
  <tbody>
    <tr>
      <td align="center" valign="top" width="14.28%"><a href="https://github.com/spacemark3"><img src="https://avatars.githubusercontent.com/u/135146939?v=4?s=100" width="100px;" alt="Mark Andro Guevarra"/><br /><sub><b>Mark Andro Guevarra</b></sub></a><br /><a href="https://github.com/MindfulLearner/dima-portfolio/commits?author=spacemark3" title="Code">💻</a></td>
      <td align="center" valign="top" width="14.28%"><a href="https://github.com/Nidalone29"><img src="https://avatars.githubusercontent.com/u/22301275?v=4?s=100" width="100px;" alt="Nidal Guerouaja"/><br /><sub><b>Nidal Guerouaja</b></sub></a><br /><a href="https://github.com/MindfulLearner/dima-portfolio/commits?author=Nidalone29" title="Code">💻</a></td>
      <td align="center" valign="top" width="14.28%"><a href="https://github.com/IliasAzzaro"><img src="https://avatars.githubusercontent.com/u/175980052?v=4?s=100" width="100px;" alt="IliasAzzaro"/><br /><sub><b>IliasAzzaro</b></sub></a><br /><a href="https://github.com/MindfulLearner/dima-portfolio/commits?author=IliasAzzaro" title="Code">💻</a></td>
      <td align="center" valign="top" width="14.28%"><a href="https://github.com/salvatore-impellizzeri"><img src="https://avatars.githubusercontent.com/u/169536459?v=4?s=100" width="100px;" alt="Salvatore Impellizzeri"/><br /><sub><b>Salvatore Impellizzeri</b></sub></a><br /><a href="https://github.com/MindfulLearner/dima-portfolio/commits?author=salvatore-impellizzeri" title="Code">💻</a></td>
      <td align="center" valign="top" width="14.28%"><a href="https://alessiovietri.it/"><img src="https://avatars.githubusercontent.com/u/8794395?v=4?s=100" width="100px;" alt="Alessio Vietri"/><br /><sub><b>Alessio Vietri</b></sub></a><br /><a href="https://github.com/MindfulLearner/dima-portfolio/commits?author=alessiovietri" title="Code">💻</a></td>
      <td align="center" valign="top" width="14.28%"><a href="https://github.com/JG-Kat"><img src="https://avatars.githubusercontent.com/u/180159971?v=4?s=100" width="100px;" alt="JG-Kat"/><br /><sub><b>JG-Kat</b></sub></a><br /><a href="https://github.com/MindfulLearner/dima-portfolio/commits?author=JG-Kat" title="Code">💻</a></td>
      <td align="center" valign="top" width="14.28%"><a href="https://github.com/AndreaPenaMI"><img src="https://avatars.githubusercontent.com/u/128750447?v=4?s=100" width="100px;" alt="AndreaPenaMI"/><br /><sub><b>AndreaPenaMI</b></sub></a><br /><a href="#ideas-AndreaPenaMI" title="Ideas, Planning, & Feedback">🤔</a></td>
    </tr>
    <tr>
      <td align="center" valign="top" width="14.28%"><a href="https://github.com/chimeraa"><img src="https://avatars.githubusercontent.com/u/51544825?v=4?s=100" width="100px;" alt="chimeraa"/><br /><sub><b>chimeraa</b></sub></a><br /><a href="https://github.com/MindfulLearner/dima-portfolio/commits?author=chimeraa" title="Tests">⚠️</a></td>
      <td align="center" valign="top" width="14.28%"><a href="http://joshrandall.net"><img src="https://avatars.githubusercontent.com/u/39863829?v=4?s=100" width="100px;" alt="Joshua Randall"/><br /><sub><b>Joshua Randall</b></sub></a><br /><a href="#design-joshrandall8478" title="Design">🎨</a></td>
      <td align="center" valign="top" width="14.28%"><a href="https://github.com/mosahel01"><img src="https://avatars.githubusercontent.com/u/207353671?v=4?s=100" width="100px;" alt="Mohd Sahil"/><br /><sub><b>Mohd Sahil</b></sub></a><br /><a href="#content-mosahel01" title="Content">🖋</a></td>
      <td align="center" valign="top" width="14.28%"><a href="https://github.com/J0hn3ric"><img src="https://avatars.githubusercontent.com/u/96300940?v=4?s=100" width="100px;" alt="J0hn3ric"/><br /><sub><b>J0hn3ric</b></sub></a><br /><a href="https://github.com/MindfulLearner/dima-portfolio/pulls?q=is%3Apr+reviewed-by%3AJ0hn3ric" title="Reviewed Pull Requests">👀</a></td>
      <td align="center" valign="top" width="14.28%"><a href="https://discord.gg/xFhZJBvjpn"><img src="https://avatars.githubusercontent.com/u/73227508?v=4?s=100" width="100px;" alt="Antonio Stassi"/><br /><sub><b>Antonio Stassi</b></sub></a><br /><a href="#maintenance-antoniostassi" title="Maintenance">🚧</a></td>
      <td align="center" valign="top" width="14.28%"><a href="https://github.com/AntonioForchi"><img src="https://avatars.githubusercontent.com/u/169792027?v=4?s=100" width="100px;" alt="Antonio Forchi"/><br /><sub><b>Antonio Forchi</b></sub></a><br /><a href="#content-AntonioForchi" title="Content">🖋</a></td>
      <td align="center" valign="top" width="14.28%"><a href="https://github.com/jaco-berti"><img src="https://avatars.githubusercontent.com/u/127600117?v=4?s=100" width="100px;" alt="berti"/><br /><sub><b>berti</b></sub></a><br /><a href="#ideas-jaco-berti" title="Ideas, Planning, & Feedback">🤔</a></td>
    </tr>
    <tr>
      <td align="center" valign="top" width="14.28%"><a href="https://github.com/surefire-hu"><img src="https://avatars.githubusercontent.com/u/166971184?v=4?s=100" width="100px;" alt="surefire-hu"/><br /><sub><b>surefire-hu</b></sub></a><br /><a href="#infra-surefire-hu" title="Infrastructure (Hosting, Build-Tools, etc)">🚇</a></td>
      <td align="center" valign="top" width="14.28%"><a href="https://dima-portfolio.vercel.app"><img src="https://avatars.githubusercontent.com/u/170177550?v=4?s=100" width="100px;" alt="Joshua Dimaunahan"/><br /><sub><b>Joshua Dimaunahan</b></sub></a><br /><a href="#infra-MindfulLearner" title="Infrastructure (Hosting, Build-Tools, etc)">🚇</a></td>
      <td align="center" valign="top" width="14.28%"><a href="https://github.com/lorizz"><img src="https://avatars.githubusercontent.com/u/2664477?v=4?s=100" width="100px;" alt="Alessandro Burza"/><br /><sub><b>Alessandro Burza</b></sub></a><br /><a href="#tool-lorizz" title="Tools">🔧</a></td>
      <td align="center" valign="top" width="14.28%"><a href="https://my-portfolio-chi-ten-74.vercel.app/"><img src="https://avatars.githubusercontent.com/u/110291544?v=4?s=100" width="100px;" alt="Alessio Tegoni"/><br /><sub><b>Alessio Tegoni</b></sub></a><br /><a href="#design-alessiotegoni" title="Design">🎨</a></td>
      <td align="center" valign="top" width="14.28%"><a href="https://github.com/Pasta08"><img src="https://avatars.githubusercontent.com/u/76975074?v=4?s=100" width="100px;" alt="Pasta"/><br /><sub><b>Pasta</b></sub></a><br /><a href="#infra-Pasta08" title="Infrastructure (Hosting, Build-Tools, etc)">🚇</a></td>
      <td align="center" valign="top" width="14.28%"><a href="https://github.com/RichLewis007"><img src="https://avatars.githubusercontent.com/u/1149213?v=4?s=100" width="100px;" alt="Rich Lewis"/><br /><sub><b>Rich Lewis</b></sub></a><br /><a href="https://github.com/MindfulLearner/dima-portfolio/commits?author=RichLewis007" title="Code">💻</a> <a href="https://github.com/MindfulLearner/dima-portfolio/commits?author=RichLewis007" title="Documentation">📖</a> <a href="https://github.com/MindfulLearner/dima-portfolio/commits?author=RichLewis007" title="Tests">⚠️</a></td>
      <td align="center" valign="top" width="14.28%"><a href="https://github.com/ghostgirl127"><img src="https://avatars.githubusercontent.com/u/186220100?v=4?s=100" width="100px;" alt="ghostgirl127"/><br /><sub><b>ghostgirl127</b></sub></a><br /><a href="https://github.com/MindfulLearner/dima-portfolio/commits?author=ghostgirl127" title="Code">💻</a></td>
    </tr>
    <tr>
      <td align="center" valign="top" width="14.28%"><a href="https://github.com/ebrancati"><img src="https://avatars.githubusercontent.com/u/76585562?v=4?s=100" width="100px;" alt="ebrancati"/><br /><sub><b>ebrancati</b></sub></a><br /><a href="https://github.com/MindfulLearner/dima-portfolio/commits?author=ebrancati" title="Code">💻</a></td>
      <td align="center" valign="top" width="14.28%"><a href="https://github.com/Luck0511"><img src="https://avatars.githubusercontent.com/u/193778260?v=4?s=100" width="100px;" alt="Luc"/><br /><sub><b>Luc</b></sub></a><br /><a href="https://github.com/MindfulLearner/dima-portfolio/commits?author=Luck0511" title="Code">💻</a></td>
    </tr>
  </tbody>
</table>

<!-- markdownlint-restore -->
<!-- prettier-ignore-end -->

<!-- ALL-CONTRIBUTORS-LIST:END -->

<!-- ALL-CONTRIBUTORS-LIST:START - Do not remove or modify this section -->
<!-- ALL-CONTRIBUTORS-LIST:END -->

This project follows the [all-contributors](https://github.com/all-contributors/all-contributors) specification.

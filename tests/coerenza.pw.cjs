// Ogni cosa che sembra cliccabile fa qualcosa, e lo scroll dei lavori è coerente.
// Esegui: python3 -m http.server 5190 -d public   e poi   pw prova tests/coerenza.pw.cjs
module.exports = {
  nome: 'coerenza',
  url: 'http://localhost:5190',
  async prova(t) {
    const p = t.page;
    await p.addInitScript(() => sessionStorage.setItem('intro-seen', '1'));   // niente intro
    await t.vai('/');
    await p.waitForSelector('#desktop', { state: 'detached' });
    const on = () => p.locator('#work-nav button.on').textContent();

    // 1. lavori: clic sull'ultimo, l'evidenziato va lì e ci resta
    const viste = new Set();
    const spia = setInterval(async () => { try { viste.add(await on()); } catch {} }, 40);
    await p.click('#work-nav button:has-text("McDonald")');
    await p.waitForTimeout(1200);
    clearInterval(spia);
    t.uguale(await on(), 'McDonald', 'ultimo lavoro evidenziato');
    t.ok(viste.size <= 2, 'durante lo scroll non passa per gli altri: ' + [...viste].join(','));
    // e scrollando a mano torna a seguire
    await p.locator('#work').evaluate(b => b.scrollTo({ top: 0 }));
    await p.waitForTimeout(300);
    t.uguale(await on(), 'LombBnB', 'scroll a mano: primo lavoro');

    // 2. i nastri si fermano col mouse sopra
    await p.hover('.marquee');
    t.uguale(await p.locator('#socials').evaluate(e => getComputedStyle(e).animationPlayState), 'paused', 'nastro social in pausa');
    await p.hover('.skills');
    t.uguale(await p.locator('#skills').evaluate(e => getComputedStyle(e).animationPlayState), 'paused', 'nastro skill in pausa');

    // 3. il logo porta al codice
    t.ok((await p.getAttribute('.logo', 'href')).includes('github.com/MindfulLearner/dima-portfolio'), 'logo = codice su GitHub');

    // 4. una tab non attiva porta al suo pannello
    await p.click('.tab[data-go="work"]');
    t.ok(await p.locator('#panel-work.flash').count() === 1, 'tab MyWork evidenzia il pannello lavori');

    // 5. menu (sul telefono il menu in alto non c'è): go apre il lavoro, terminal > Clear pulisce
    const term = p.locator('.term').first();
    if (p.viewportSize().width >= 820) {
    await p.click('.menu-title:has-text("go")');
    await p.click('.dropdown >> text=DimaNet');
    await p.waitForTimeout(1000);
    t.uguale(await on(), 'DimaNet', 'menu go porta a DimaNet');
    await term.click();
    await p.keyboard.type('help');
    await p.keyboard.press('Enter');
    await p.click('.menu-title:has-text("terminal")');
    await p.click('.dropdown >> text=Clear');
    t.uguale(await term.locator('.block').count(), 0, 'menu terminal > Clear');
    await p.click('.menu-title:has-text("help")');
    await p.click('.dropdown >> text=About');
    t.ok(await term.locator('.block').count() === 1, 'menu help > About scrive i credits');
    }

    // 6. terminale: "work dimanet" porta al lavoro
    await p.locator('#work').evaluate(b => b.scrollTo({ top: 0 }));
    await term.click();
    await p.keyboard.type('work svgestor');
    await p.keyboard.press('Enter');
    await p.waitForTimeout(1000);
    t.uguale(await on(), 'Svgestor', 'comando work');

    // 7. manifest giusto
    const m = await (await p.request.get(new URL('/manifest.json', p.url()).href)).json();
    t.ok(!/react/i.test(m.name + m.short_name) && m.background_color !== '#ffffff', 'manifest del portfolio, sfondo scuro');
    await t.foto('fine');
  },
};

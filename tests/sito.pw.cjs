// Prova del portfolio statico (layout come la versione React).
// Esegui: python3 -m http.server 5190 -d public   e poi   pw prova tests/sito.pw.cjs  (anche --telefono)
module.exports = {
  nome: 'sito',
  url: 'http://localhost:5190',
  async prova(t) {
    const p = t.page;
    const tel = p.viewportSize().width < 820;
    await t.vai('/');
    await p.waitForTimeout(2200);
    await t.foto('intro-mouse');
    await p.waitForTimeout(1500);
    await t.foto('intro-terminale');
    await p.waitForTimeout(1100);
    await t.foto('intro-uscita');
    await p.waitForSelector('#desktop', { state: 'detached', timeout: 10000 });
    await p.waitForTimeout(900);
    t.ok((await p.locator('.hello h1').textContent()) === 'Hello.', 'Presentation c\'è');
    t.ok((await p.locator('.social').count()) === 20, 'nastro dei social');
    t.ok((await p.locator('.skill').count()) === 40, 'nastro delle skill');
    t.ok((await p.locator('.job').count()) === 7, 'sette lavori');
    t.ok((await p.locator('.term').count()) === 2, 'due terminali');
    await t.foto('vscode');

    if (!tel) {
      // menu laterale dei lavori: clic su DimaNet scorre e lo evidenzia
      await p.click('#work-nav button:has-text("DimaNet")');
      await p.waitForTimeout(900);
      t.ok((await p.locator('#work-nav button.on').textContent()) === 'DimaNet', 'nav lavori segue lo scroll');
      // menu in alto
      await p.click('.menu-title:has-text("file")');
      t.ok(await p.locator('.menu li.open .dropdown').isVisible(), 'menu file aperto');
      await t.foto('menu-e-dimanet');
      await p.mouse.click(5, 300);
    }

    // terminale: l'HTML scritto dal visitatore resta testo
    const term = p.locator('.term').first();
    await term.scrollIntoViewIfNeeded();
    await term.click();
    await p.keyboard.type('<img src=x onerror=alert(1)>');
    await p.keyboard.press('Enter');
    t.ok((await term.locator('img').count()) === 0, 'niente HTML iniettato nel terminale');
    await p.keyboard.type('neofetch');
    await p.keyboard.press('Enter');
    t.ok(await term.locator('.neofetch').isVisible(), 'neofetch');
    await t.foto('terminale');

    // tutte le immagini caricano
    const rotte = await p.evaluate(async () => {
      const imgs = [...document.querySelectorAll('#vscode img')];
      imgs.forEach(i => { i.loading = 'eager'; });
      await Promise.all(imgs.map(i => i.complete ? 0 : new Promise(r => { i.onload = i.onerror = r; })));
      return [...new Set(imgs.filter(i => !i.naturalWidth).map(i => i.getAttribute('src')))];
    });
    t.ok(rotte.length === 0, 'immagini ok ' + rotte.join(' '));
  },
};

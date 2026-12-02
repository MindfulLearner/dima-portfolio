// Prova del portfolio statico: intro, file, terminale, Ctrl+P, immagini.
// Esegui: python3 -m http.server 5190 -d public   e poi   pw prova tests/sito.pw.cjs
module.exports = {
  nome: 'sito',
  url: 'http://localhost:5190',
  async prova(t) {
    const p = t.page;
    await t.vai('/');
    await p.waitForTimeout(1300);
    await t.foto('intro-mouse');
    await p.waitForTimeout(1200);
    await t.foto('intro-terminale');
    await p.waitForTimeout(1000);
    await t.foto('intro-uscita');
    await p.waitForSelector('#desktop', { state: 'detached', timeout: 8000 });
    await t.vedo('h1');
    t.ok((await p.locator('h1').textContent()).includes('Joshua'), 'README aperto');
    await t.foto('readme');

    // apre un lavoro (sul telefono l'explorer è chiuso: si usa la card)
    const tel = p.viewportSize().width < 820;
    if (tel) await p.click('.card:has-text("DimaNet")');
    else await p.click('.tree-row[data-path="work/dimanet.md"]');
    t.ok((await p.locator('h1').textContent()) === 'DimaNet', 'DimaNet aperto');
    t.ok((await p.locator('.tab').count()) === 2, 'due tab');
    await t.foto('dimanet');

    // terminale: l'HTML scritto dal visitatore resta testo
    if (tel) {
      t.ok(!(await p.locator('#sidebar').isVisible()), 'telefono: explorer chiuso');
      await p.click('#act-terminal');
    }
    await p.click('#term');
    await p.keyboard.type('<img src=x onerror=alert(1)>');
    await p.keyboard.press('Enter');
    t.ok((await p.locator('#term img').count()) === 0, 'niente HTML iniettato nel terminale');
    await p.keyboard.type('open skills.json');
    await p.keyboard.press('Enter');
    t.ok((await p.locator('h1').textContent()) === 'Skills', 'open dal terminale');
    await p.click('#term');
    await p.keyboard.type('neofetch');
    await p.keyboard.press('Enter');
    await t.foto('skills-neofetch');

    if (!tel) {
      await p.keyboard.press('Control+p');
      await p.keyboard.type('contact');
      await p.keyboard.press('Enter');
      t.ok((await p.locator('h1').textContent()) === "Let's talk", 'Ctrl+P apre contact');
      await t.foto('contact');
    }

    // tutte le immagini di tutti i file caricano
    const files = ['README.md', 'skills.json', 'contact.ts',
      ...['lombbnb', 'svgestor', 'prometheus', 'dimanet', 'dimafolio', 'boolean', 'unieuro', 'mcdonald-s'].map(s => `work/${s}.md`)];
    for (const f of files) {
      await p.evaluate(f => { location.hash = f; }, f);
      await p.waitForTimeout(150);
      const rotte = await p.evaluate(async () => {
        const imgs = [...document.querySelectorAll('.doc img')];
        imgs.forEach(i => { i.loading = 'eager'; });
        await Promise.all(imgs.map(i => i.complete ? 0 : new Promise(r => { i.onload = i.onerror = r; })));
        return imgs.filter(i => !i.naturalWidth).map(i => i.getAttribute('src'));
      });
      t.ok(rotte.length === 0, `immagini ok in ${f} ${rotte.join(' ')}`);
    }
  },
};

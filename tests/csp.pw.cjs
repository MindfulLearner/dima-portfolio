// La CSP di vercel.json non deve bloccare niente.
// Esegui con gli header di Vercel attivi:  pw prova tests/csp.pw.cjs --url http://127.0.0.1:5191
module.exports = {
  nome: 'csp',
  url: 'http://127.0.0.1:5191',
  async prova(t) {
    const p = t.page, errori = [];
    p.on('console', m => { if (m.type() === 'error') errori.push(m.text()); });
    await t.vai('/#work/dimanet.md');
    await p.waitForSelector('#desktop', { state: 'detached', timeout: 8000 });
    await p.waitForTimeout(800);
    const font = await p.evaluate(() => document.fonts.check('16px Quicksand'));
    t.ok(errori.length === 0, 'nessun errore in console ' + errori.join(' | ').slice(0, 300));
    t.ok(font, 'font Quicksand caricato');
    t.ok((await p.locator('h1').textContent()) === 'DimaNet', 'link diretto #work/dimanet.md');
  },
};

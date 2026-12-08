# Informatika jednoduše

Statický web pro nadšence informatiky, žáky ZŠ a SŠ a jejich učitele. Čisté HTML, CSS a JavaScript bez build kroku.

## Struktura
- `index.html` úvod, tester hesla, témata, O webu
- `cviceni.html` interaktivní cvičení (odkazy `#odkazy`, `#binar`, `#python`, `#ai`)
- `ucitele.html` katalog hodin podle RVP (odkaz na hodinu: `#h-<nazev-hodiny>`)
- `plan.html` tematický plán na celý rok (export DOCX, XLSX, PDF v prohlížeči)
- `materialy/` přípravy, pracovní listy a hodnocení k hodinám (DOCX, PDF, XLSX)
- `styles.css`, `nav.js` sdílené styly a přechody mezi stránkami
- `_headers`, `404.html`, `robots.txt` nastavení pro Cloudflare

## Nasazení (Cloudflare)
Nasazuje se jako Cloudflare Worker se statickými soubory podle `wrangler.jsonc` (bez build kroku, neexistující adresy vrací `404.html`).
Každý push do větve `main` se nasadí automaticky.

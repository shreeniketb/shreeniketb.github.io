// Run with: node tools/build-pages.js
// Creates /projects/<id>/index.html for every item in assets/content.js.
// Re-run after ANY change to site.css, site.js, content.js or a case script (updates cache-busting versions).
const fs = require('fs'), path = require('path');
global.window = {}; require('../assets/content.js');
const P = window.PORTFOLIO, root = path.join(__dirname, '..');
const all = [...P.experience, ...P.projects, ...P.earlier];
// Cache-busting: a short hash of the shared assets, so browsers load new versions right away.
const crypto = require('crypto');
const ver = f => crypto.createHash('md5').update(fs.readFileSync(path.join(root, f))).digest('hex').slice(0, 8);
const V = {}; ['assets/site.css', 'assets/site.js', 'assets/content.js'].forEach(f => V[f] = ver(f));
const vq = f => `${f}?v=${V[f] || (fs.existsSync(path.join(root, f)) ? ver(f) : '1')}`;
const esc = s => String(s || '').replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
const page = (title, desc, base, id, img, extra) => `<!DOCTYPE html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(title)}</title><meta name="description" content="${esc(desc)}">
<meta property="og:title" content="${esc(title)}"><meta property="og:description" content="${esc(desc)}">
${img ? `<meta property="og:image" content="https://${P.person.site}/${esc(img)}">` : ''}
<link rel="icon" href="${base}assets/img/profile.jpg">
<script>try{var t=localStorage.getItem('theme');if(t)document.documentElement.setAttribute('data-theme',t)}catch(e){}</script>
<link rel="stylesheet" href="${base}${vq('assets/site.css')}"></head>
<body><noscript><p style="padding:24px">${esc(desc)}</p></noscript>
<script>window.BASE='${base}';${id ? `window.PROJECT_ID='${id}';` : ''}</script>
<script src="${base}${vq('assets/content.js')}"></script>${extra ? `<script src="${base}${vq(extra)}"></script>` : ''}<script src="${base}${vq('assets/site.js')}"></script>
</body></html>
`;
const first = it => ((it.media || []).find(m => m.type !== 'video') || (it.media || []).find(m => m.poster) || {});
fs.writeFileSync(path.join(root, 'index.html'),
  page(`${P.person.name}, ${P.person.headline}`, P.person.intro, '', null, P.person.photo));
for (const it of all) {
  const d = path.join(root, 'projects', it.id); fs.mkdirSync(d, { recursive: true });
  const f = first(it);
  fs.writeFileSync(path.join(d, 'index.html'),
    page(`${it.title} | ${P.person.name}`, it.context || it.result || '', '../../', it.id, it.ogImage || f.src || f.poster, it.caseScript));
}
console.log('built', all.length, 'project pages + index.html');

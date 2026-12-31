// Chaque fichier .js est appelé dans index.html avec ?v= (8 premiers caractères de son SHA-1) : sans ce numéro à jour, les téléphones gardent l'ancien fichier.
// Mettre à jour : node essais/versions.js      Vérifier seulement : node essais/versions.js verifier
const fs = require('fs'), path = require('path'), root = path.join(__dirname, '..'), page = path.join(root, 'index.html');
const old = fs.readFileSync(page, 'utf8'), changed = [];
const next = old.replace(/([\w-]+\.js)\?v=([0-9a-f]{8})/g, (_, f, v) => { const h = require('crypto').createHash('sha1').update(fs.readFileSync(path.join(root, f))).digest('hex').slice(0, 8); if (h !== v) changed.push(f); return `${f}?v=${h}`; });
if (process.argv[2] === 'verifier') { console.log(changed.length ? 'À mettre à jour : ' + changed.join(', ') : 'OK versions'); process.exit(changed.length ? 1 : 0); }
if (changed.length) fs.writeFileSync(page, next);
console.log(changed.length ? 'Mis à jour : ' + changed.join(', ') : 'Rien à changer');

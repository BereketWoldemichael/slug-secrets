// Makes QR codes that point to the live site, for orientation flyers, posters and tabling.
// Usage: npm run qr -- https://your-site.example/            (home page)
//        npm run qr -- https://your-site.example/ money/perks (a specific section)
import QRCode from 'qrcode';
import { mkdirSync, writeFileSync } from 'node:fs';
const [base, route = ''] = process.argv.slice(2);
if (!base || !/^https:\/\//.test(base)) { console.error('Give the public https address, e.g. npm run qr -- https://name.github.io/slug-secrets/'); process.exit(1); }
const url = base.replace(/\/?$/, '/') + (route ? '#' + route : '');
const name = route ? route.replace(/\W+/g, '-') : 'home';
mkdirSync('launch', { recursive: true });
const opts = { errorCorrectionLevel: 'H', margin: 2, color: { dark: '#0b3a66', light: '#ffffff' } };
writeFileSync(`launch/qr-${name}.svg`, await QRCode.toString(url, { ...opts, type: 'svg' }));
await QRCode.toFile(`launch/qr-${name}.png`, url, { ...opts, width: 1200 });
console.log(`Saved launch/qr-${name}.svg and .png for ${url}`);

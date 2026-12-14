// Yayın paketi oluşturur: sadece sitede kullanılan dosyaları yayin/ klasörüne kopyalar.
// Kullanım: npm run build  (önce CSS'i derler, sonra bu betiği çalıştırır)
// referanslar/, node_modules/ gibi klasörler yayına ASLA çıkmaz.
import { cpSync, rmSync, mkdirSync, existsSync, writeFileSync, readFileSync } from 'node:fs';
import { createHash } from 'node:crypto';

const OUT = 'yayin';
const SITE_URL = process.env.SITE_URL || 'https://marineguardkutahya.com.tr';

rmSync(OUT, { recursive: true, force: true });
mkdirSync(OUT);

cpSync('assets', `${OUT}/assets`, { recursive: true });

// CSS değiştiğinde ziyaretçilerin tarayıcısı eski dosyayı kullanmasın diye adrese sürüm etiketi eklenir
const cssHash = createHash('sha1').update(readFileSync('assets/site.css')).digest('hex').slice(0, 8);
const html = readFileSync('index.html', 'utf8').replace('href="assets/site.css"', `href="assets/site.css?v=${cssHash}"`);
writeFileSync(`${OUT}/index.html`, html);

// Arama motorları için
writeFileSync(`${OUT}/robots.txt`,
  `User-agent: *\nAllow: /\n${SITE_URL ? `Sitemap: ${SITE_URL}/sitemap.xml\n` : ''}`);
if (SITE_URL) {
  writeFileSync(`${OUT}/sitemap.xml`,
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n` +
    `  <url><loc>${SITE_URL}/</loc><changefreq>monthly</changefreq><priority>1.0</priority></url>\n</urlset>\n`);
}

// Cloudflare: güvenlik başlıkları. Önbellek Cloudflare'in varsayılanında bırakılır
// (tarayıcı her ziyarette dosyanın değişip değişmediğini sorar), böylece revizyonlar anında görünür.
writeFileSync(`${OUT}/_headers`, `/*
  X-Content-Type-Options: nosniff
  X-Frame-Options: SAMEORIGIN
  Referrer-Policy: strict-origin-when-cross-origin
  Permissions-Policy: camera=(), microphone=(), geolocation=()
`);

if (!existsSync(`${OUT}/assets/site.css`)) throw new Error('assets/site.css yok: önce CSS derlenmeli');
console.log(`✔ Yayın paketi hazır: ${OUT}/ ${SITE_URL ? '(' + SITE_URL + ')' : '(SITE_URL verilmedi, sitemap atlandı)'}`);

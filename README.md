<div align="center">

<img src="assets/logo.png" alt="MarineGuard Sigorta logosu" width="110" />

# MarineGuard Kütahya — Kurumsal Web Sitesi

Kütahya'da yeni açılan bir sigorta acentesi için uçtan uca hazırlanan kurumsal web sitesi:
tasarım, geliştirme, alan adı, yayın ve arama motoru kurulumu.

**🔗 Canlı site: [marineguardkutahya.com.tr](https://marineguardkutahya.com.tr)**

`Freelance proje` · `Aralık 2026` · `HTML` · `Tailwind CSS` · `JavaScript` · `Cloudflare`

</div>

![Masaüstü görünüm](docs/screenshots/masaustu.jpg)

## Proje hakkında

| | |
|---|---|
| **Müşteri** | MarineGuard Sigorta — Kütahya şubesi (sigorta acentesi) |
| **Tür** | Freelance, uçtan uca teslim |
| **Hedef** | Yeni açılan acentenin internette güven veren bir yüzü olması ve ziyaretçinin tek tıkla **WhatsApp üzerinden teklif istemesi** |
| **Rolüm** | UI/UX tasarım, frontend geliştirme, alan adı ve hosting kurulumu, SEO, Google araçları entegrasyonu |

## Neler yaptım

**Tasarım**
- Müşterinin Instagram sayfası ve logosundan yola çıkarak lacivert–mavi–sarı kurumsal renk paleti
- Mobil öncelikli, tek sayfalık yapı: karşılama, ürünler, neden biz, çözüm ortakları, iletişim
- Her ekranda erişilebilen sabit WhatsApp butonu ve yumuşak giriş animasyonları (`prefers-reduced-motion` desteğiyle)

**Geliştirme**
- 11 sigorta ürünü için **ürüne özel hazır mesajlı WhatsApp linkleri** (`wa.me/?text=…`): ziyaretçi butona bastığında sohbet, ilgilendiği ürünün adıyla açılıyor
- 23 anlaşmalı sigorta şirketinin logolarıyla çözüm ortakları bölümü
- Tüm içerik (iletişim bilgileri, ürünler, şirketler) kodun tek bir yerinde, veri dizileri halinde (`CONFIG`, `PRODUCTS`, `INSURERS`). Müşteri bilgisi değiştiğinde tek satır düzenlemek yetiyor.
- Tailwind CSS derlenerek kullanıldı: CDN'deki ~300 KB'lık betik yerine **~22 KB** stil dosyası

**Yayın ve altyapı**
- `.com.tr` alan adının alınması ve DNS'in Cloudflare'e taşınması
- Cloudflare Workers üzerinde statik barındırma, otomatik HTTPS, `www` ve `http` yönlendirmeleri
- Güvenlik başlıkları (`X-Frame-Options`, `Referrer-Policy` vb.) ve önbellek kırma (CSS sürüm etiketi)
- Tek komutla yayın: `npm run deploy` → derle, paketle, Cloudflare'e yükle

**SEO ve görünürlük**
- Open Graph etiketleri (WhatsApp/Instagram paylaşım önizlemesi)
- schema.org `InsuranceAgency` yapılandırılmış verisi (adres, konum, çalışma saatleri, telefon)
- `sitemap.xml`, `robots.txt`, kanonik adres
- Google Search Console doğrulaması ve site haritası gönderimi; Google İşletme Profili'nin tamamlanması

## Ekran görüntüleri

**Sigorta ürünleri** — her kartın butonu WhatsApp'ı o ürünün adıyla açar

![Ürünler bölümü](docs/screenshots/urunler.jpg)

**Çözüm ortakları**

![Çözüm ortakları bölümü](docs/screenshots/cozum-ortaklari.jpg)

**Mobil**

<p align="center"><img src="docs/screenshots/mobil.jpg" alt="Mobil görünüm" width="520" /></p>

<details>
<summary><b>Tam sayfa görünüm</b></summary>

![Tam sayfa](docs/screenshots/tam-sayfa.jpg)

</details>

## Teknik yapı

| Katman | Tercih | Neden |
|---|---|---|
| Arayüz | HTML + Vanilla JS | Tek sayfalık bir site için framework gereksiz; hızlı açılış, sıfır bağımlılık |
| Stil | Tailwind CSS 3 (derlenmiş) | Hızlı geliştirme, küçük çıktı boyutu |
| Barındırma | Cloudflare Workers (static assets) | Ücretsiz, küresel CDN, otomatik SSL |
| Yayın | Wrangler CLI | Tek komutla yayın, panelden sürükle-bırak gerektirmez |

```
├── index.html            # Site (içerik verileri dosyanın sonunda)
├── src/site.css          # Tailwind girişi ve özel stiller
├── tailwind.config.js    # Marka renkleri
├── assets/               # Logo, favicon, şirket logoları, derlenmiş CSS
├── build.mjs             # Yayın paketini (yayin/) oluşturur
├── wrangler.jsonc        # Cloudflare ayarları ve bağlı alan adları
└── docs/screenshots/     # Ekran görüntüleri
```

## Yerelde çalıştırma

```bash
npm install
npm run css:watch     # stil değişikliklerini canlı derler
npm run build         # yayın paketini yayin/ klasörüne oluşturur
npm run deploy        # derleyip Cloudflare'e yayınlar (Cloudflare girişi gerekir)
```

---

### English summary

A corporate website for an insurance agency in Kütahya, Türkiye, delivered end to end as a freelance project: design, front-end development (HTML, Tailwind CSS, vanilla JS), `.com.tr` domain setup, Cloudflare Workers hosting with HTTPS, SEO (Open Graph, schema.org `InsuranceAgency`, sitemap) and Google Search Console / Business Profile setup. Key feature: product-specific WhatsApp quote buttons that open a chat pre-filled with the selected insurance product. Live at **[marineguardkutahya.com.tr](https://marineguardkutahya.com.tr)**.

---

<sub>Marka adı, logo ve içerikler MarineGuard Sigorta'ya; sigorta şirketi logoları ilgili şirketlere aittir ve yalnızca acentelik ilişkisini göstermek amacıyla kullanılmıştır. Kod portföy amacıyla paylaşılmıştır.</sub>

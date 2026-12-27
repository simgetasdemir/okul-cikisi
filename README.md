# Antikyol Özel Ders

İlkokul, ortaokul ve lise öğrencilerine birebir özel ders için tek sayfalık web sitesi. Kurulum gerektirmez: `index.html` dosyasını tarayıcıda açman yeterli.

## Nereden değiştirilir?

Hepsi `index.html` içinde:

- **Sitenin adı:** `AD`
- **WhatsApp numarası:** `WHATSAPP` (ülke koduyla, yalnızca rakam). Boşken form mesajı gösterir ama WhatsApp'ı açmaz.
- **Google Ads dönüşümleri:** `DONUSUM` (boşken kapalı)
- **Blog yazıları:** `POSTS` listesi
- **Dersler:** "Yeni ders eklemek için" notunun altındaki başlık ve kart grubu

Blog yazısı ya da site adresi değişince `node blog-olustur.js` çalıştır (Playwright gerekir): Google'ın okuduğu yazı sayfalarını, `sitemap.xml` ve `robots.txt` dosyalarını yeniden yazar. Site adresi `index.html` içindeki `canonical` satırından okunur.

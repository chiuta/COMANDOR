# COMANDOR

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Русский](README.ru.md) · [Български](README.bg.md) · [Српски](README.sr.md) · [Македонски](README.mk.md) · [Hrvatski](README.hr.md) · [Slovenčina](README.sk.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Ελληνικά](README.el.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Shqip](README.sq.md) · [Հայերեն](README.hy.md) · [ייִדיש](README.yi.md) · [Русиньскый](README.rue.md) · [Rromani ćhib](README.rmy.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

Komutan'ın Yükselişi — çok masalı bir masaüstü etkinliği için, kart turnuvası, minyatürler, birinci şahıs labirent ve taktik savaşlar içeren, sıfırdan yazılmış (clean-room), tek dosyalık, çevrimdışı uygulama. Tüm görseller tarayıcıda fraktal olarak üretilir.

Sürüm: 0.33 · Son güncelleme: 2026-12-11

[Sunum sayfası](index.html) · [Kılavuz](docs/GUIDE.tr.md) · [Değişiklik günlüğü](CHANGELOG.md)

![](docs/img/2-galeria.jpg)

Yayımlamak için: `main` dalı, kök klasör için GitHub Pages'i etkinleştirin. Sayfa `index.html`, oyun `COMANDOR.html` dosyasıdır.

## İçinde neler var

- Etkinlik: oyuncular, Zindan Efendileri (DM), 4–5 kişilik otomatik masalar, ortak durumlu üç perdelik sefer
- NHI · trans-X: NOMIA kataloğundaki 1001 insan dışı zekâ; trans-X, yükseltme ve post-X aşamaları ve 4X tarzı bir tür atölyesi
- Labirent: WebGL birinci şahıs görünümü, dokuz derinlik, post-X varlıklar, anahtarlar ve kapılar, sırlar, kalıntılar, ordular ve ızgara savaşları
- Kart turnuvası: İsviçre sistemi ve yapay zekâya karşı oynanabilir bir Mühür Düellosu
- Minyatürler ve harita: fraktal arazi, savaş sisi, kâğıt minyatürler ve 3B yazdırılabilir bir madalyon (STL)
- Tek oyunculu: yapay zekâ oyuncuları, yapay zekâ masaları ve dört zorluk seviyesi
- 27 arayüz dili: sekizi dosyaya gömülüdür, on dokuzu `lang/` içinde dil paketidir (makine çevirisi, henüz ana dili konuşanlarca gözden geçirilmedi); cihazlar arasında sunucusuz, metin kodlarıyla eşitleme

## Nasıl kullanılır

`COMANDOR.html` dosyasını herhangi bir güncel tarayıcıda açın. Kurulum, ağ ya da hesap gerekmez. Veriler tarayıcıda kalır.

## Clean-room

Hikâye, kurallar, isimler, sayılar ve sanat özgündür. Bir mekaniğe ilham veren hiçbir oyunun yapımcılarıyla bağlantılı değildir ve onlarca onaylanmamıştır. 5. sürüm tarzı kurallarla uyumludur.

## Lisans

Apache-2.0 · © 2026 Alexandru-Ionuț Chiuță (Alexio)

COMANDOR çalışma adıdır.

## 0.31'de yeni

Galerinin yakın görünümü (resme dokunun), kâğıt sette kahraman föyleri ve tek sayfalık kurallar, ve yükseliş için kaldıraç olarak, sesle çalışan ikinci bir telefon.

### Modüler kaynaklar

Tek dosya artık `src/` içinden derlenir (her bölüm için bir modül, sıra `src/ordine.json` içinde). Modülleri düzenleyin, sonra `npm run build` çalıştırın; `npm run check`, `COMANDOR.html` dosyasının bunlarla eşleştiğini doğrular ve `npm test` önce bu denetimi çalıştırır. `COMANDOR.html` dosyasını doğrudan düzenledikten sonra `npm run split` çalıştırın.

## 0.30'da yeni

Başlangıç artık gecede iz bırakıyor: Varkas'ın mizacı ve borçları, ipliğin öbür yüzü, otuz yılın günlüğü, hücreden anılar, salonun berraklığı (kamera), ikili ya da salonun soluğuyla yükseliş (mikrofon), bedenleri genomlarından şekillenen sakinler, dış diyardaki prolog kalıntıları, araç olarak iplik, konuşma ve stereo sesle gözler kapalı kip ve miras kalan galeriler.

## 0.29'da yeni

Başlangıç tamamlandı: sakinler yemek yer, seçimli galeri olayları, bir takas tezgâhı, yolda küçük bir harita, 3B sahnelerde gökyüzü ve süzülen sporlar. Saniyede bir basan bir botla ölçülen tempo: fırlatmaya hazır bir Çan'a yaklaşık 7–8 dakika.

## 0.28'de yeni

Oyun artık **Başlangıç** ile açılıyor; tuval üzerine çizilmiş 3B sahneli (hücre, sessiz galeri, yol, Çan, yükseliş), özgün, beş aşamalı bir prolog. Diğer sekmeler ilerledikçe açılır; bir düğme bunu atlar ve her şeyi açar. Kendi kendine oynayan gece artık gerçek labirentlerde yürüyor.

## 0.27'de yeni

Rol başına dar ekranlar (DM, oyuncu, seyirci), ses izinde duyulan tasma, fermanlar ağacı (CRT2 kodları nesli ve ebeveyn izini taşır), oyuncuların yazdığı iletişim föyleri, kendi kendine oynayan gece (basitleştirilmiş model, 1 ya da 100 tur), tek tek açılan sistemler, kâğıt set (basılacak labirentler ve bir zar), genomdan tür sesleri, oturumlar arasında yaşamaya devam eden bir derinlik, masaların salondaki yerleri, sesle seyirci oyları ve ikiye açılan kilitler. 1001 türün tüm adları artık altı ek dile çevrildi (henüz ana dili konuşanlarca gözden geçirilmedi).

## 0.18–0.23'te yeni

- 120. seviyeye kadar derinlikler, fraktal bir kara haritası ve her biri kendi kuralına sahip beş derin ağız.
- Komutan'ın Yükselişi: Varkas'ı öldürerek kimse kazanmaz; oylardan ve özgürleşen askerlerden beş sonuç hesaplanır.
- Bir kaynak olarak rıza, kanal başına görüşme, masada doğan bir dil, bedenle görüşme.
- Umwelt: labirenti türe göre algılamanın altı yolu.
- Genom olarak fraktal: kahramanın aşamasını ve savaş alanının biçimini belirler.
- Sesle masa raporları, üretilmiş bir ses izi, etkinliğin skoru WAV olarak, katlanır kâğıt figürler.
- Testler `tests/` içindedir (Node 24 ya da daha yeni, Playwright): `npm install && npm test`.

*Makine çevirisi, henüz ana dili Türkçe olan biri tarafından gözden geçirilmedi.*

# COMANDOR

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Русский](README.ru.md) · [Български](README.bg.md) · [Српски](README.sr.md) · [Македонски](README.mk.md) · [Hrvatski](README.hr.md) · [Slovenčina](README.sk.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Ελληνικά](README.el.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Shqip](README.sq.md) · [Հայերեն](README.hy.md) · [ייִדיש](README.yi.md) · [Русиньскый](README.rue.md) · [Rromani ćhib](README.rmy.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

Qumandannıñ Yükselüvi — çoq masalı masa oyunı tedbiri içün aslından yazılğan, bir dosyalı, şebekesiz uygulama: karta turnirı, miniatürler, birinci yüzden labirint ve taktik cenkler. Bütün resimler brauzerde fraktal olaraq yaratıla.

Versiya: 0.33 · Soñki yañartma: 2026-12-11

[Taqdimat saifesi](index.html) · [Qılavuz](docs/GUIDE.crh.md) · [Deñişiklikler jurnalı](CHANGELOG.md)

![](docs/img/2-galeria.jpg)

Neşir etmek içün: `main` dalı, kök papka içün GitHub Pages'ni açıñız. Saife `index.html`, oyun ise `COMANDOR.html`.

## İçinde ne bar

- Tedbir: oyunçılar, DM'ler, 4–5 kişilik avtomatik masalar, ortaq alnı olğan üç perdeli kampaniya
- NHI · trans-X: NOMIA kataloğınıñ 1001 insan olmağan aqılı, trans-X, yüksetüv ve post-X basqıçlarınen ve 4X tarzında tür atölyesinen
- Labirint: WebGL birinci yüzden körünüş, doquz derinlik, post-X mahluqlar, açqıçlar ve qapılar, sırlar, artefaktlar, orduları ve cetvelli cenkler
- Karta turnirı: İsviçre sistemi ve YZ'ge qarşı oynalğan Mühürler Duelı
- Miniatürler ve harita: fraktal arazi, cenk dumanı, qağıt miniatürler ve 3D basılıp çıqarılabilir madalyon (STL)
- Yalıñız oyun: YZ oyunçılar, YZ masalar ve dört zorluq seviyesi
- 27 arayüz tili: sekizi dosyağa quruldı, on doqquzı `lang/` içindeki til paketleri (maşina tarjimesi, ana tilli ögretmenler tarafından entizar tekşerilmegen); cihazlar arasında metin kodlarınen serversiz eşleştirme

## Nasıl qullanmalı

`COMANDOR.html` dosyasını er hangi zamanaviy brauzerde açıñız. Qurmaq yoq, şebeke yoq, hesap yoq. Malümat brauzerde qala.

## Clean-room

Ikâye, qaideler, adlar, sanlar ve sanat aslıdır. Mexanika ilham bergen er hangi oyunnıñ yapıcıları ile bağlılığı ya da olarnıñ tasdığı yoq. 5-nci neşir tarzı qaidelernen uyumlı.

## Lisenziya

Apache-2.0 · © 2026 Alexandru-Ionuț Chiuță (Alexio)

COMANDOR bir çalışma adıdır.

## 0.31 de yañılıqlar

Galereyanıñ yaqın körünüşi (resimge tüyñiz), qağıt toplamda qahraman varaqları ve bir sayfalıq qaideler, ve yükselüv içün ses arqalı ğıçaq olaraq ikinci telefon.

### Modul çıqış kodları

Bir dosya endi `src/` içinden yığıla (er bölüm içün bir modul, tertip `src/ordine.json` içinde). Modullerni deñiştiriñiz, soñra `npm run build` çalıştırıñız; `npm run check` `COMANDOR.html` olarğa uyğunlığını tekşere, ve `npm test` evel o tekşerüvni çalıştıra. `COMANDOR.html` doğrudan deñiştirilgenden soñra `npm run split` çalıştırıñız.

## 0.30 da yañılıqlar

Başlanğıç endi keçede izler qaldıra: Varkasnıñ tabiatı ve borçları, ipniñ ekinci yüzü, otuz yıl letopisi, hücreden hatıralar, zalnıñ açıqlığı (kamera), eki kişi olaraq ya da zalnıñ nefesinen yükselüv (mikrofon), genomından şekillengen bedenli sakinler, daşarıdaki topraqta prolog hârabeleri, ip bir alet olaraq, kozler yumuq rejim, söz ve stereo sesnen, ve miras galereyalar.

## 0.29 da yañılıqlar

Başlanğıç tamamlandı: sakinler yey, saylavlı galereya vaqiaları, deñiş-tokuş tezgâhı, yolda kiçik harita, 3D sahnelerde köy ve uçqan sporlar. Saniyede bir basqan botnen ölçülgen tempo: Çan uçuşqa azır olmasına qadar tahminen 7–8 daqiqa.

## 0.28 de yañılıqlar

Oyun endi **Başlanğıç**nen başlana: canvasta çizilgen 3D sahneli, aslından yazılğan beş basqıçlı prolog (hücre, sessiz galereya, yol, Çan, yükselüv). Diger sekmeler ilerlegeniñizde açıla; bir tuğme onı atlay ve er şeyni aça. Öz-özünden oynağan keçe endi aqiqiy labirintlerde yürey.

## 0.27 de yañılıqlar

Er rol içün dar ekranlar (DM, oyunçı, temaşacılar), soundtrackte işitilgen tasma, nizamnameler terakısı (CRT2 kodları nesil ve ata izini taşıy), oyunçılar tarafından yazılğan tanışuv varaqları, öz-özünden oynağan keçe (sadeleştirilgen model, 1 ya da 100 oynav), birer-birer açılğan sistemler, qağıt toplam (basılacaq labirintler ve zar), genomdan tür sesleri, seanslar arasında yaşağan derinlik, masalarnıñ zaldaki yerleri, ses arqalı temaşacı ovuzları, ve ikisi içün açılğan qılıtlar. 1001 tür adınıñ episi endi altı ilâve tilge tarjime etildi (ana tilli ögretmenler tarafından entizar tekşerilmegen).

## 0.18–0.23 de yañılıqlar

- 120-nci seviyege qadar derinlikler, fraktal daşarı harita ve er birinde öz qaidesi olğan beş derin ağız.
- Qumandannıñ Yükselüvi: Varkasnı öldirip kimse qazanmay; beş netice ovuzlardan ve azat etilgen esgerlerden esaplana.
- Rıza bir qaynaq olaraq, kanal boyunca muzakere, masada tuvulğan til, bedennen muzakere.
- Umwelt: labirintni türge köre añlamaqnıñ altı yolu.
- Fraktal genom olaraq: qahramannıñ basqıçını ve cenk meydanınıñ şeklini belgile.
- Sesnen masa raportları, yaratılğan soundtrack, tedbirniñ WAV olaraq musiqisi, büküle bilgen qağıt şekiller.
- Testler `tests/` içinde (Node 24 ya da yañısı, Playwright): `npm install && npm test`.

*Maşina tarjimesi, ana tilli ögretmenler tarafından entizar tekşerilmegen.*

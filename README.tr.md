<p align="center">
  <img src="site/img/kapak-tr.png" alt="AirGuard: 161 ülkeden birini seç, gökyüzünü gerçek zamanlı yönet" width="860">
</p>

<p align="center"><a href="README.md">English</a> · <b>Türkçe</b></p>

<p align="center">
  <img src="https://img.shields.io/badge/s%C3%BCr%C3%BCm-1.6.0-00b8c4" alt="Sürüm 1.6.0">
  <img src="https://img.shields.io/badge/PHP-8-777bb4" alt="PHP 8">
  <img src="https://img.shields.io/badge/MySQL-MariaDB-00758f" alt="MySQL / MariaDB">
  <img src="https://img.shields.io/badge/JavaScript-Canvas-c9a800" alt="JavaScript ve Canvas">
</p>

# AirGuard

AirGuard, tarayıcıda çalışan gerçek zamanlı bir hava savunma ve strateji oyunudur. 161 ülkeden birini seçer, canlı harita üzerinde hava sahanı korur, krizleri diplomasiyle yönetir ve hava kuvvetlerini büyütürsün.

> [!NOTE]
> Bu depo oyunu tanıtmak içindir. Kaynak kod, veritabanı dosyaları ve kurulum belgeleri herkese açık değildir ve burada yer almaz.

![Hava devriyeleri, radar kapsaması ve görevdeki AWACS ile taktik harita](site/img/harita.webp)

## Oyun dünyası

| Ülke | Hava üssü | Yer radarı | Uçak gemisi | Uçak ve İHA | Mühimmat |
| :-: | :-: | :-: | :-: | :-: | :-: |
| 161 | 460 | 405 | 28 | 155 | 90 |

## Neler yapıyorsun

- **Hava sahanı koru.** Muharebe hava devriyeleri kaldır, AWACS ve tankerleri göreve gönder, ihlalleri otomatik önleme nöbetine bırak.
- **Diplomasi yürüt.** Görüşme yap, müttefiklerinden yardım iste, kendi ittifakını kur ya da görüşmeler tıkanınca savaşa hazırlan.
- **Büyük harekâtları yönet.** Tanker destekli taarruz paketleri gönder, filoları üsler arasında taşı, ileri harekât üsleri kur.
- **Kendi uçağını geliştir.** İHA, savaş uçağı, mühimmat ve radar için Ar-Ge programı başlat, çıkan ürüne kendi adını ver.
- **Yetki dağıt.** Bölge komutanları deneyim kazanır, ihtiyaç bildirir ve taarruz yönetebilir. Lojistik ağı üslerin stoklarını dolu tutar.

Radar menzili, yakıt, pilot eğitimi ve elektronik harp çatışmaların sonucunu etkiler.

## Çok oyunculu

En fazla 4 komutan aynı canlı haritayı paylaşır. Lobiye listeden ya da altı haneli kodla katılınır; hem lobide hem oyun içinde sohbet edilir.

Oyunculardan biri host olur ve kayıt onun hesabında tutulur. Oyuncuların çoğunluğu 5 dakikadan uzun süre oyundan uzak kalırsa harekât kaydedilip kapanır. Sonradan yeni bir lobi kurularak kaldığı yerden sürdürülebilir.

![Oyun içi sohbet paneli açık, üç oyunculu bir harekât](site/img/cokoyunculu.webp)

## Ekran görüntüleri

| Diplomasi | Ar-Ge ve inşaat |
| :-: | :-: |
| ![Müttefik ülkeleri listeleyen diplomasi merkezi](site/img/diplomasi.webp) | ![İHA ve savaş uçağı Ar-Ge programları](site/img/arge.webp) |
| **Harekât merkezi** | **Çok oyunculu lobi** |
| ![Üsler arasında uçak ve mühimmat transferi](site/img/harekat.webp) | ![Üç komutanın hazır olduğu lobi](site/img/lobi.webp) |

## Kısayollar

| Tuş | İşlev | Tuş | İşlev |
| :-: | --- | :-: | --- |
| `N` | Yeni görev | `K` | Bölge komutanları |
| `D` | Diplomasi | `Y` | Komutan talepleri |
| `T` | Tedarik | `[` `]` | Yan panelleri gizle veya göster |
| `O` | Harekât merkezi | `1`–`6` | Oyun hızı |
| `G` | Ar-Ge ve inşaat | `Boşluk` | Duraklat |
| `F1` | Yardım | `F6` | Kaydet |

## Teknik yapı

Simülasyon tarayıcıda saf JavaScript ile çalışır, harita HTML5 Canvas ile çizilir. Hesaplar, kayıtlar ve çok oyunculu mod PHP ve MySQL kullanır. Tek oyunculu mod sunucu bağlantısı olmadan da oynanabilir.

Oynamak için masaüstü tarayıcı gerekir. Telefonda yalnızca giriş ekranı ve ana menü açılır.

## Bu depoda ne var

| Yol | İçerik |
| --- | --- |
| `site/` | Türkçe ve İngilizce tanıtım sitesi |
| `releases/` | Her sürüm için bir sürüm notu dosyası |
| `.github/` | İkisini de otomatik yayınlayan workflow |

`main` dalına yapılan her gönderimde önce oyun dosyası sızıp sızmadığı kontrol edilir. Sorun yoksa tanıtım sitesi GitHub Pages'te yayınlanır ve `releases/` klasöründe olup henüz yayınlanmamış sürümler için GitHub Release açılır.

## Katkılar ve yasal bilgiler

Müzikler: Kevin MacLeod ([incompetech.com](https://incompetech.com)), [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/deed.tr) lisansıyla kullanılmıştır.

AirGuard bir kurgu eseridir. Hiçbir devlet, silahlı kuvvet veya üretici ile bağlantısı yoktur ve onlar tarafından onaylanmamıştır.

© 2026 AirGuard. Tüm hakları saklıdır.

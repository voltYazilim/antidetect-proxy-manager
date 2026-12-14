# Antidetect Tarayıcı Sticky Proxy Üretici (AdsPower · Dolphin Anty · GoLogin · Multilogin)

[English Documentation (README.md)](./README.md)

**AdsPower**, **Dolphin Anty**, **GoLogin** ve **Multilogin** çoklu profil yönetimi için her profile **benzersiz sabit (sticky) SOCKS5 / HTTP(S) residential proxy** listesi üreten, sıfır bağımlılıklı CLI aracı.

## Neden Her Profile Ayrı Sticky Session?

Hesap yönetiminde oturum ortasında değişen IP veya iki profilde paylaşılan aynı oturum anahtarı hesapların işaretlenmesine yol açar. Bu araç, seçtiğiniz ülkeler arasında her profil için kriptografik olarak benzersiz `session` anahtarlı toplu içe aktarma listesi üretir.

## Hızlı Kullanım (Node.js 18+, Sıfır Kurulum)

```bash
# AdsPower / Dolphin Anty toplu içe aktarma formatı (20 profil, 24 saat sabit SOCKS5):
node generate-profiles.mjs --user KULLANICI --pass SIFRE --countries us,gb,de --count 20 --protocol socks5 --minutes 1440 --format dolphin

# GoLogin formatı:
node generate-profiles.mjs --user KULLANICI --pass SIFRE --countries us,tr --count 10 --format gologin

# Ekip takibi için CSV dışa aktarma:
node generate-profiles.mjs --user KULLANICI --pass SIFRE --countries tr,de,us --count 15 --format csv > profiller.csv
```

## Kurulum Rehberleri & Ücretsiz Test Araçları

- [AdsPower Proxy Kurulum Rehberi](https://hasproxy.com/tr/integrations/adspower)
- [Dolphin Anty Toplu Proxy Rehberi](https://hasproxy.com/tr/integrations/dolphin-anty)
- [GoLogin Proxy Kurulum Rehberi](https://hasproxy.com/tr/integrations/gologin)
- [Multilogin Proxy Rehberi](https://hasproxy.com/tr/integrations/multilogin)
- [Ücretsiz Proxy Kontrol](https://hasproxy.com/tr/tools/proxy-checker) · [Header Sızıntı Testi](https://hasproxy.com/tr/tools/header-checker)

**[HasProxy](https://hasproxy.com/tr)** — 195+ ülkede süresi dolmayan residential proxy (**$1/GB**'dan başlayan fiyatlarla, SOCKS5 & HTTP, Kart & Kripto).

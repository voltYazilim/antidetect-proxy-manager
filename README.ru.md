# Генератор липких SOCKS5-прокси для антидетект-браузеров (Octo Browser · Dolphin{anty} · AdsPower · GoLogin)

[English README](./README.md) · [Türkçe (README.tr.md)](./README.tr.md)

Утилита без зависимостей (Node.js 18+) для массовой генерации уникальных sticky-строк **SOCKS5 (TCP + UDP)** и **HTTP(S)** под каждый профиль в **Octo Browser**, **Dolphin{anty}**, **AdsPower**, **GoLogin** и **Multilogin**.

## Выбор порта для антидетекта

- **Residential (`p1.hasproxy.com:12000`)** — липкие сессии до 24 ч, полный **SOCKS5 UDP (WebRTC STUN + QUIC/HTTP3)**, выборка по стране, штату США, городу и ASN (`$1/ГБ`, трафик не сгорает).
- **Premium Residential (`rs.hasproxy.com:1082`)** — более чистый пул 60M+ IP, липкие сессии до 7 дней, прямой выбор города (`$3/ГБ`, TCP).

## Гайды и инструменты на русском

- [Пошаговая настройка Octo Browser](https://hasproxy.com/ru/integrations/octo-browser)
- [Массовый импорт в Dolphin{anty}](https://hasproxy.com/ru/integrations/dolphin-anty)
- [Полный гайд по прокси для антидетект-браузеров](https://hasproxy.com/ru/blog/antidetect-browser-proxy-setup)
- [socks5-udp-checker](https://github.com/voltYazilim/socks5-udp-checker) — проверка реальной поддержки SOCKS5 UDP (WebRTC STUN / QUIC)
- [Сравнение HasProxy и SX.org](https://hasproxy.com/ru/alternatives/sx-org) · [HasProxy vs 9Proxy](https://hasproxy.com/ru/alternatives/9proxy)

Поддерживается **[HasProxy](https://hasproxy.com/ru)** — без KYC, оплата USDT/BTC/LTC с бонусом **+5%** от $5.

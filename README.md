# Antidetect Browser Sticky Proxy Manager (Octo Browser · Dolphin{anty} · AdsPower · GoLogin · Multilogin)

[Türkçe Dokümantasyon (README.tr.md)](./README.tr.md) · [Русская документация (README.ru.md)](./README.ru.md)

Zero-dependency CLI tool to generate **unique per-profile sticky residential SOCKS5 (TCP + UDP) / HTTP(S) proxy lists** formatted for bulk import into **Octo Browser**, **Dolphin{anty}**, **AdsPower**, **GoLogin**, and **Multilogin**.

## Why Per-Profile Sticky Sessions & SOCKS5 UDP?

When managing isolated browser profiles, rotating IPs mid-session or reusing the same session string across profiles triggers account flags. This generator assigns every profile a **cryptographically unique sticky session ID** with configurable TTL (up to 24h on Residential SOCKS5 UDP `:12000` or up to 7 days on Premium Residential `:1082`) across your chosen countries, US states, and cities.

## Quick Usage (Node.js 18+, Zero Dependencies)

```bash
# Generate 20 sticky SOCKS5 proxies across US, UK, DE (24h sticky) for Octo Browser / Dolphin{anty} / AdsPower:
node generate-profiles.mjs --user YOUR_USER --pass YOUR_PASS --countries us,gb,de --count 20 --protocol socks5 --minutes 1440 --format dolphin

# Export in GoLogin / Octo URL format (socks5://user:pass@host:port):
node generate-profiles.mjs --user YOUR_USER --pass YOUR_PASS --countries us,fr --count 10 --format gologin

# Export as CSV for team/sheet management:
node generate-profiles.mjs --user YOUR_USER --pass YOUR_PASS --countries us,tr,de --count 15 --format csv > profiles.csv
```

## Antidetect Setup Guides & Free Tools

- **[Octo Browser Proxy Setup (EN)](https://hasproxy.com/en/integrations/octo-browser)** · **[Настройка Octo Browser (RU)](https://hasproxy.com/ru/integrations/octo-browser)**
- **[Dolphin{anty} Bulk Import Guide (EN)](https://hasproxy.com/en/integrations/dolphin-anty)** · **[Гайд Dolphin{anty} (RU)](https://hasproxy.com/ru/integrations/dolphin-anty)**
- [AdsPower Residential Proxy Setup](https://hasproxy.com/en/integrations/adspower) · [GoLogin](https://hasproxy.com/en/integrations/gologin) · [Multilogin](https://hasproxy.com/en/integrations/multilogin)
- **[socks5-udp-checker](https://github.com/voltYazilim/socks5-udp-checker)** — Verify real SOCKS5 UDP (WebRTC STUN & QUIC) support before importing profiles
- [Protocols & SOCKS5 UDP Matrix](https://hasproxy.com/en/protocols) · [Free Proxy Checker](https://hasproxy.com/en/tools/proxy-checker) · [IP Lookup](https://hasproxy.com/en/tools/ip-lookup)

Built by **[HasProxy](https://hasproxy.com)** — Never-expiring Residential Proxies across 195+ countries from **$1/GB** (SOCKS5 TCP+UDP, US state/city/ASN targeting, Card & Crypto with **+5% bonus**).

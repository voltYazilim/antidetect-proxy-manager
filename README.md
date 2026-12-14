# Antidetect Browser Sticky Proxy Manager (AdsPower · Dolphin Anty · GoLogin · Multilogin)

[Türkçe Dokümantasyon (README.tr.md)](./README.tr.md)

Zero-dependency CLI tool to generate **unique per-profile sticky residential SOCKS5 / HTTP(S) proxy lists** formatted for bulk import into **AdsPower**, **Dolphin Anty**, **GoLogin**, and **Multilogin**.

## Why Per-Profile Sticky Sessions?

When managing isolated browser profiles, rotating IPs mid-session or reusing the same session string across profiles triggers account flags. This generator assigns every profile a **cryptographically unique sticky session ID** (`session=...`) with configurable TTL (up to 24h–7d) across your chosen countries.

## Quick Usage (Node.js 18+, Zero Dependencies)

```bash
# Generate 20 sticky SOCKS5 proxies across US, UK, DE (24h sticky) for AdsPower / Dolphin Anty:
node generate-profiles.mjs --user YOUR_USER --pass YOUR_PASS --countries us,gb,de --count 20 --protocol socks5 --minutes 1440 --format dolphin

# Export in GoLogin format (socks5://user:pass@host:port):
node generate-profiles.mjs --user YOUR_USER --pass YOUR_PASS --countries us,fr --count 10 --format gologin

# Export as CSV for team/sheet management:
node generate-profiles.mjs --user YOUR_USER --pass YOUR_PASS --countries us,tr,de --count 15 --format csv > profiles.csv
```

## Antidetect Setup Guides & Free Tools

- [AdsPower Residential Proxy Setup](https://hasproxy.com/en/integrations/adspower)
- [Dolphin Anty Bulk Proxy Import Guide](https://hasproxy.com/en/integrations/dolphin-anty)
- [GoLogin Proxy Configuration](https://hasproxy.com/en/integrations/gologin)
- [Multilogin Residential Proxy Guide](https://hasproxy.com/en/integrations/multilogin)
- [Free Proxy Checker](https://hasproxy.com/en/tools/proxy-checker) · [HTTP Header Leak Checker](https://hasproxy.com/en/tools/header-checker) · [IP Lookup](https://hasproxy.com/en/tools/ip-lookup)

Built by **[HasProxy](https://hasproxy.com)** — Never-expiring Residential Proxies across 195+ countries from **$1/GB** (SOCKS5 & HTTP, Card & Crypto).

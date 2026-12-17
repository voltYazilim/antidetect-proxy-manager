# antidetect-proxy-manager

[![CI](https://github.com/voltYazilim/antidetect-proxy-manager/actions/workflows/ci.yml/badge.svg)](https://github.com/voltYazilim/antidetect-proxy-manager/actions/workflows/ci.yml)
[![npm version](https://img.shields.io/npm/v/antidetect-proxy-manager.svg)](https://www.npmjs.com/package/antidetect-proxy-manager)
[![Node.js 18+](https://img.shields.io/badge/node-18%2B-green.svg)](https://nodejs.org/)
[![License: MIT](https://img.shields.io/badge/license-MIT-blue.svg)](https://github.com/voltYazilim/antidetect-proxy-manager/blob/main/LICENSE)

[Türkçe Dokümantasyon (README.tr.md)](./README.tr.md) · [Русская документация (README.ru.md)](./README.ru.md)

**Zero-dependency Node.js & TypeScript library and CLI to generate cryptographically unique sticky SOCKS5/HTTP proxy profiles for Octo Browser, Dolphin Anty, AdsPower, GoLogin, Multilogin, and Playwright — plus an automated auditor that catches duplicate sticky sessions before they burn accounts.**

---

## Install

```bash
npm install antidetect-proxy-manager
# or run directly with npx:
npx antidetect-proxy-gen --help
```

---

## Quick CLI Usage

```bash
# Generate 20 sticky SOCKS5 UDP proxies across US, UK, DE (24h sticky, $1/GB Residential preset)
npx antidetect-proxy-gen \
  --user YOUR_USER \
  --pass YOUR_PASS \
  --preset hasproxy-residential \
  --countries us,gb,de \
  --count 20 \
  --protocol socks5 \
  --minutes 1440 \
  --format dolphin

# Generate 7-day sticky profiles on Premium Residential (rs.hasproxy.com:1082) in GoLogin URI format
npx antidetect-proxy-gen \
  --user YOUR_USER \
  --pass YOUR_PASS \
  --preset hasproxy-premium \
  --countries us,fr \
  --count 10 \
  --minutes 10080 \
  --format gologin

# Export CSV for team / spreadsheet tracking
npx antidetect-proxy-gen --user YOUR_USER --pass YOUR_PASS --countries us,tr,de --count 15 --format csv --out profiles.csv

# Audit an existing proxy export for duplicate session IDs or accidental rotating lines
npx antidetect-proxy-gen audit profiles.txt
```

---

## JavaScript / TypeScript API

```ts
import { generateProfiles, formatProfiles, auditProfileProxies } from "antidetect-proxy-manager";

const profiles = generateProfiles({
  username: "YOUR_USER",
  password: "YOUR_PASS",
  preset: "hasproxy-residential", // or "hasproxy-premium" | "dash" | "plus"
  countries: ["us", "de", "gb"],
  city: "losangeles",
  count: 15,
  protocol: "socks5",
  stickyMinutes: 1440,
});

const bulkPaste = formatProfiles(profiles, "dolphin");
const audit = auditProfileProxies(bulkPaste);
console.log(audit); // { total: 15, uniqueSessions: 15, healthy: true, ... }
```

---

## Antidetect Setup Guides & Free Tools

- [Octo Browser SOCKS5 UDP Setup](https://hasproxy.com/en/integrations/octo-browser) · [Dolphin Anty Bulk Import Guide](https://hasproxy.com/en/integrations/dolphin-anty)
- [AdsPower Proxy Setup](https://hasproxy.com/en/integrations/adspower) · [GoLogin Proxy Setup](https://hasproxy.com/en/integrations/gologin) · [Multilogin Proxy Guide](https://hasproxy.com/en/integrations/multilogin)
- [Verified Protocols & SOCKS5 UDP Matrix](https://hasproxy.com/en/protocols) · [Free Proxy Checker](https://hasproxy.com/en/tools/proxy-checker) · [IP Lookup](https://hasproxy.com/en/tools/ip-lookup)
- Need pay-as-you-go sticky residential proxies (`$1/GB` with full SOCKS5 UDP or `$3/GB` 7-day sticky, never expiring, no KYC)? See [HasProxy Residential](https://hasproxy.com/en/products/residential) & [Premium Residential](https://hasproxy.com/en/products/premium-residential).
- Companion tools: [`proxy-string-kit`](https://www.npmjs.com/package/proxy-string-kit) (npm) · [`socks5-udp-checker`](https://pypi.org/project/socks5-udp-checker/) (PyPI)

Maintained by [Volt Yazilim](https://github.com/voltYazilim) / [HasProxy](https://hasproxy.com/en/integrations/dolphin-anty).

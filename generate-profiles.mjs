#!/usr/bin/env node
/**
 * Zero-dependency bulk sticky residential proxy generator for antidetect browsers:
 * AdsPower, Dolphin Anty, GoLogin, Multilogin, Incogniton.
 *
 * Generates unique per-profile sticky session IDs so no two browser profiles share an IP.
 *
 * Example:
 *   node generate-profiles.mjs --user MYUSER --pass MYPASS --countries us,gb,de --count 20 --protocol socks5 --minutes 1440 --format dolphin
 */
import crypto from "node:crypto";

const args = process.argv.slice(2);
function getArg(name, fallback = "") {
  const idx = args.indexOf(`--${name}`);
  return idx !== -1 && args[idx + 1] ? args[idx + 1] : fallback;
}

const user = getArg("user", process.env.PROXY_USER || "USER");
const pass = getArg("pass", process.env.PROXY_PASS || "PASS");
const host = getArg("host", "rs.hasproxy.com");
const protocol = getArg("protocol", "socks5").toLowerCase();
const port = getArg("port", protocol === "socks5" ? "1082" : "8082");
const countries = getArg("countries", "us,gb,de").split(",").map((c) => c.trim().toLowerCase()).filter(Boolean);
const count = Math.min(Math.max(Number(getArg("count", "10")), 1), 500);
const minutes = Math.min(Math.max(Number(getArg("minutes", "1440")), 1), 10080);
const format = getArg("format", "dolphin").toLowerCase(); // dolphin | adspower | gologin | csv

const lines = [];
if (format === "csv") lines.push("profile,protocol,host,port,username,password,country");

for (let i = 1; i <= count; i++) {
  const country = countries[(i - 1) % countries.length];
  const session = `pr${String(i).padStart(2, "0")}${crypto.randomBytes(3).toString("hex")}`;
  const fullUser = `${user}+country=${country}+mode=normal+session=${session}+time=${minutes}`;

  if (format === "csv") {
    lines.push(`profile-${i},${protocol},${host},${port},${fullUser},${pass},${country}`);
  } else if (format === "gologin") {
    lines.push(`${protocol}://${fullUser}:${pass}@${host}:${port}`);
  } else {
    // AdsPower & Dolphin Anty bulk paste format: protocol://host:port:user:pass
    lines.push(`${protocol}://${host}:${port}:${fullUser}:${pass}`);
  }
}

console.log(lines.join("\n"));

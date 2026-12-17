#!/usr/bin/env node
import fs from "node:fs";
import { auditProfileProxies, formatProfiles, generateProfiles } from "../src/index.mjs";

const args = process.argv.slice(2);

function getArg(name, fallback = null) {
  const idx = args.indexOf(`--${name}`);
  return idx !== -1 && args[idx + 1] !== undefined ? args[idx + 1] : fallback;
}

try {
  if (args.includes("-h") || args.includes("--help")) {
    console.log(
      [
        "Usage:",
        "  antidetect-proxy-gen --user USER --pass PASS [--preset hasproxy-residential|hasproxy-premium|dash|plus] [--countries us,gb,de] [--count 20] [--protocol socks5] [--minutes 1440] [--format dolphin|octo|adspower|gologin|csv|json|playwright] [--out file]",
        "  antidetect-proxy-gen audit <file>",
      ].join("\n"),
    );
    process.exit(0);
  }

  if (args[0] === "audit") {
    const target = args[1];
    if (!target) throw new Error("Usage: antidetect-proxy-gen audit <file>");
    const content = target === "-" ? fs.readFileSync(0, "utf8") : fs.readFileSync(target, "utf8");
    const report = auditProfileProxies(content);
    console.log(JSON.stringify(report, null, 2));
    process.exit(report.healthy ? 0 : 2);
  }

  const profiles = generateProfiles({
    username: getArg("user", process.env.PROXY_USER || "USER"),
    password: getArg("pass", process.env.PROXY_PASS || "PASS"),
    preset: getArg("preset", "hasproxy-residential"),
    host: getArg("host"),
    port: getArg("port") ? Number(getArg("port")) : null,
    protocol: getArg("protocol", "socks5"),
    countries: getArg("countries", "us,gb,de"),
    state: getArg("state"),
    city: getArg("city"),
    count: Number(getArg("count", "10")),
    stickyMinutes: Number(getArg("minutes", "1440")),
    prefix: getArg("prefix", "profile"),
  });

  const formatted = formatProfiles(profiles, getArg("format", "dolphin"));
  const out = getArg("out");
  if (out) fs.writeFileSync(out, formatted + "\n", "utf8");
  else console.log(formatted);
} catch (err) {
  console.error(`Error: ${err.message}`);
  process.exit(1);
}

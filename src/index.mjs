import crypto from "node:crypto";

const SESSION_RE = /(?:session[=-])([a-zA-Z0-9_]+)/i;
const COUNTRY_RE = /(?:country[=-])([a-z]{2})/i;

function slug(val) {
  return String(val ?? "")
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "");
}

function makeSessionId(index, prefix = "pr") {
  const idx = String(index).padStart(2, "0");
  return `${prefix}${idx}${crypto.randomBytes(4).toString("hex")}`;
}

export function generateProfiles({
  username,
  password,
  countries = ["us", "gb", "de"],
  state = null,
  city = null,
  count = 10,
  protocol = "socks5",
  stickyMinutes = 1440,
  preset = "hasproxy-residential",
  host = null,
  port = null,
  prefix = "profile",
  sessionPrefix = "pr",
  mode = "normal",
} = {}) {
  if (!username) throw new Error("username is required");
  if (!password) throw new Error("password is required");

  const countryList = (Array.isArray(countries) ? countries : String(countries).split(","))
    .map((c) => slug(c))
    .filter(Boolean);
  if (!countryList.length) throw new Error("At least one country code is required");

  const total = Math.min(Math.max(Math.trunc(Number(count) || 1), 1), 1000);
  const scheme = String(protocol || "socks5").toLowerCase().trim();
  const isSocks = scheme.startsWith("socks");
  const presetKey = String(preset || "hasproxy-residential").toLowerCase().trim();
  const stateSlug = state ? slug(state) : "";
  const citySlug = city ? slug(city) : "";

  let resolvedHost = host;
  let resolvedPort = port ? Number(port) : null;
  let maxTtl = 10080;

  if (presetKey === "hasproxy-residential") {
    resolvedHost = resolvedHost || "p1.hasproxy.com";
    resolvedPort = resolvedPort || (isSocks ? 12000 : 10000);
    maxTtl = 1440;
  } else if (presetKey === "hasproxy-premium") {
    resolvedHost = resolvedHost || "rs.hasproxy.com";
    resolvedPort = resolvedPort || (isSocks ? 1082 : 8082);
    maxTtl = 10080;
  } else {
    if (!resolvedHost || !resolvedPort) {
      throw new Error(`host and port are required for preset ${preset}`);
    }
  }

  const ttl = Math.min(Math.max(Math.trunc(Number(stickyMinutes) || 60), 1), maxTtl);
  const profiles = [];
  const usedSessions = new Set();

  for (let i = 1; i <= total; i++) {
    const country = countryList[(i - 1) % countryList.length];
    let session = makeSessionId(i, sessionPrefix);
    while (usedSessions.has(session)) session = makeSessionId(i, sessionPrefix);
    usedSessions.add(session);

    let fullUser;
    if (presetKey === "hasproxy-residential") {
      const parts = [String(username).trim()];
      if (!parts[0].includes("-type-residential")) parts.push("type-residential");
      parts.push(`country-${country}`);
      if (stateSlug) parts.push(`state-${stateSlug}`);
      if (citySlug) parts.push(`city-${citySlug}`);
      parts.push(`lifetime-${ttl}`, `session-${session}`);
      fullUser = parts.join("-");
    } else if (presetKey === "hasproxy-premium") {
      const parts = [String(username).trim(), `country=${country}`];
      if (stateSlug) parts.push(`state=${stateSlug}`);
      if (citySlug) parts.push(`city=${citySlug}`);
      parts.push(`mode=${slug(mode) || "normal"}`, `session=${session}`, `time=${ttl}`);
      fullUser = parts.join("+");
    } else if (presetKey === "plus") {
      const parts = [String(username).trim(), `country=${country}`];
      if (stateSlug) parts.push(`state=${stateSlug}`);
      if (citySlug) parts.push(`city=${citySlug}`);
      parts.push(`session=${session}`, `time=${ttl}`);
      fullUser = parts.join("+");
    } else {
      const parts = [String(username).trim(), `country-${country}`];
      if (stateSlug) parts.push(`state-${stateSlug}`);
      if (citySlug) parts.push(`city-${citySlug}`);
      parts.push(`session-${session}`, `time-${ttl}`);
      fullUser = parts.join("-");
    }

    profiles.push({
      profile: `${prefix}-${i}`,
      protocol: scheme,
      host: resolvedHost,
      port: resolvedPort,
      username: fullUser,
      password,
      country,
      state: stateSlug || null,
      city: citySlug || null,
      session,
      stickyMinutes: ttl,
    });
  }

  return profiles;
}

export function formatProfiles(profiles, format = "dolphin") {
  const fmt = String(format || "dolphin").toLowerCase().trim();

  if (fmt === "json") {
    return JSON.stringify(profiles, null, 2);
  }

  if (fmt === "playwright") {
    const arr = profiles.map((p) => ({
      profile: p.profile,
      server: `${p.protocol === "socks5h" ? "socks5" : p.protocol}://${p.host}:${p.port}`,
      username: p.username,
      password: p.password,
    }));
    return JSON.stringify(arr, null, 2);
  }

  if (fmt === "csv") {
    const rows = ["profile,protocol,host,port,username,password,country,city,session,stickyMinutes"];
    for (const p of profiles) {
      rows.push(
        [
          p.profile,
          p.protocol,
          p.host,
          p.port,
          p.username,
          p.password,
          p.country,
          p.city ?? "",
          p.session,
          p.stickyMinutes,
        ].join(","),
      );
    }
    return rows.join("\n");
  }

  if (fmt === "gologin" || fmt === "uri" || fmt === "url") {
    return profiles.map((p) => `${p.protocol}://${p.username}:${p.password}@${p.host}:${p.port}`).join("\n");
  }

  // Default: Dolphin Anty / AdsPower / Octo Browser / Multilogin bulk paste format
  return profiles.map((p) => `${p.protocol}://${p.host}:${p.port}:${p.username}:${p.password}`).join("\n");
}

export function auditProfileProxies(input) {
  const lines = (typeof input === "string" ? input.split(/\r?\n/) : Array.from(input))
    .map((l) => String(l).trim())
    .filter((l) => l && !l.startsWith("#"));

  const seenExact = new Map();
  const seenSessions = new Map();
  const duplicateLines = [];
  const duplicateSessions = [];
  const missingSessionLines = [];
  const countries = {};

  lines.forEach((line, idx) => {
    const lineNo = idx + 1;
    if (seenExact.has(line)) {
      duplicateLines.push({ line: lineNo, firstSeenAt: seenExact.get(line) });
    } else {
      seenExact.set(line, lineNo);
    }

    const sMatch = line.match(SESSION_RE);
    if (sMatch) {
      const sid = sMatch[1];
      if (seenSessions.has(sid)) {
        duplicateSessions.push({ session: sid, line: lineNo, firstSeenAt: seenSessions.get(sid) });
      } else {
        seenSessions.set(sid, lineNo);
      }
    } else {
      missingSessionLines.push(lineNo);
    }

    const cMatch = line.match(COUNTRY_RE);
    const code = cMatch ? cMatch[1].toLowerCase() : "unknown";
    countries[code] = (countries[code] || 0) + 1;
  });

  return {
    total: lines.length,
    uniqueSessions: seenSessions.size,
    duplicateLines,
    duplicateSessions,
    missingSessionLines,
    countries,
    healthy: duplicateLines.length === 0 && duplicateSessions.length === 0 && missingSessionLines.length === 0,
  };
}

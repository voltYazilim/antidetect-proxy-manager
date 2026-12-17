import assert from "node:assert/strict";
import test from "node:test";

import { auditProfileProxies, formatProfiles, generateProfiles } from "../src/index.mjs";

test("generates unique sticky SOCKS5 UDP Residential profiles across countries", () => {
  const list = generateProfiles({
    username: "acct1",
    password: "secret",
    preset: "hasproxy-residential",
    countries: ["us", "de", "gb"],
    state: "ca",
    city: "losangeles",
    count: 6,
    protocol: "socks5",
    stickyMinutes: 1440,
  });

  assert.equal(list.length, 6);
  assert.equal(list[0].host, "p1.hasproxy.com");
  assert.equal(list[0].port, 12000);
  assert.match(list[0].username, /^acct1-type-residential-country-us-state-ca-city-losangeles-lifetime-1440-session-/);
  const sessions = new Set(list.map((p) => p.session));
  assert.equal(sessions.size, 6);
});

test("supports Premium 7-day sticky preset and all export formats", () => {
  const list = generateProfiles({
    username: "prem1",
    password: "pw",
    preset: "hasproxy-premium",
    countries: "us,fr",
    count: 2,
    protocol: "socks5",
    stickyMinutes: 10080,
  });
  assert.equal(list[0].host, "rs.hasproxy.com");
  assert.equal(list[0].port, 1082);
  assert.match(list[0].username, /\+time=10080$/);

  const dolphin = formatProfiles(list, "dolphin");
  assert.equal(dolphin.split("\n").length, 2);
  assert.match(dolphin, /^socks5:\/\/rs\.hasproxy\.com:1082:prem1\+country=us/);

  const gologin = formatProfiles(list, "gologin");
  assert.match(gologin, /^socks5:\/\/prem1\+country=us.*:pw@rs\.hasproxy\.com:1082/);

  const csv = formatProfiles(list, "csv");
  assert.equal(csv.split("\n").length, 3);

  const pw = JSON.parse(formatProfiles(list, "playwright"));
  assert.equal(pw.length, 2);
  assert.equal(pw[0].server, "socks5://rs.hasproxy.com:1082");
});

test("auditProfileProxies catches duplicate sessions and missing session tokens", () => {
  const good = formatProfiles(
    generateProfiles({ username: "u", password: "p", countries: "us,de", count: 4 }),
    "dolphin",
  );
  const goodReport = auditProfileProxies(good);
  assert.equal(goodReport.healthy, true);
  assert.equal(goodReport.uniqueSessions, 4);
  assert.deepEqual(goodReport.countries, { us: 2, de: 2 });

  const bad = [
    "socks5://p1.hasproxy.com:12000:u-type-residential-country-us-session-dup01:p",
    "socks5://p1.hasproxy.com:12000:u-type-residential-country-de-session-dup01:p",
    "socks5://p1.hasproxy.com:11000:u-type-residential-country-gb:p",
  ].join("\n");
  const badReport = auditProfileProxies(bad);
  assert.equal(badReport.healthy, false);
  assert.equal(badReport.duplicateSessions.length, 1);
  assert.deepEqual(badReport.missingSessionLines, [3]);
});

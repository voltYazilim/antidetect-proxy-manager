export type AntidetectPreset = "hasproxy-residential" | "hasproxy-premium" | "dash" | "plus";
export type AntidetectFormat = "dolphin" | "adspower" | "octo" | "gologin" | "uri" | "csv" | "json" | "playwright";

export interface GenerateProfilesOptions {
  username: string;
  password: string;
  countries?: string[] | string;
  state?: string | null;
  city?: string | null;
  count?: number;
  protocol?: "socks5" | "http" | "https" | "socks5h";
  stickyMinutes?: number;
  preset?: AntidetectPreset;
  host?: string | null;
  port?: number | null;
  prefix?: string;
  sessionPrefix?: string;
  mode?: string;
}

export interface ProxyProfile {
  profile: string;
  protocol: string;
  host: string;
  port: number;
  username: string;
  password: string;
  country: string;
  state: string | null;
  city: string | null;
  session: string;
  stickyMinutes: number;
}

export interface ProfileAuditReport {
  total: number;
  uniqueSessions: number;
  duplicateLines: { line: number; firstSeenAt: number }[];
  duplicateSessions: { session: string; line: number; firstSeenAt: number }[];
  missingSessionLines: number[];
  countries: Record<string, number>;
  healthy: boolean;
}

export declare function generateProfiles(options: GenerateProfilesOptions): ProxyProfile[];
export declare function formatProfiles(profiles: ProxyProfile[], format?: AntidetectFormat): string;
export declare function auditProfileProxies(input: string | Iterable<string>): ProfileAuditReport;

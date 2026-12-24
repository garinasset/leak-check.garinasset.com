type HeaderReader = {
  get(name: string): string | null;
};

export function getRequestClientIp(headerList: HeaderReader): string {
  const ip = headerList.get("x-real-ip")?.trim() ?? "";
  if (!ip || ip.toLowerCase() === "unknown" || ip.includes(",")) {
    return "";
  }

  return ip;
}

export function buildForwardedIpHeaders(
  realIP: string | undefined,
  enabled: boolean
): Record<string, string> {
  const ip = realIP?.trim();
  if (!enabled || !ip || ip.toLowerCase() === "unknown" || ip.includes(",")) {
    return {};
  }

  return { "X-Forwarded-For": ip };
}
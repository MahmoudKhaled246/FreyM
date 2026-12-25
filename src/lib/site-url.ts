export const PRODUCTION_SITE_URL = "https://freym-group.com";

export function resolveSiteUrl() {
  const configuredUrl =
    process.env.NEXT_PUBLIC_SITE_URL ??
    PRODUCTION_SITE_URL;
  const urlWithProtocol = /^https?:\/\//i.test(configuredUrl)
    ? configuredUrl
    : `https://${configuredUrl}`;

  try {
    return new URL(urlWithProtocol).origin;
  } catch {
    return PRODUCTION_SITE_URL;
  }
}

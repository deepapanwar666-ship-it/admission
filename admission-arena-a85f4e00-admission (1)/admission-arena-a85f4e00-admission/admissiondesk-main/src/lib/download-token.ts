import { createHmac, timingSafeEqual } from "node:crypto";

const DEFAULT_DEV_SECRET = "admission-desk-pdf-dev-secret-change-in-production";

function getSecret() {
  return process.env.PDF_DOWNLOAD_SECRET || DEFAULT_DEV_SECRET;
}

export function createDownloadToken(slug: string, ttlSeconds = 300) {
  const exp = Math.floor(Date.now() / 1000) + ttlSeconds;
  const payload = `${slug}.${exp}`;
  const signature = createHmac("sha256", getSecret())
    .update(payload)
    .digest("base64url");
  return `${payload}.${signature}`;
}

export function verifyDownloadToken(token: string, slug: string) {
  const parts = token.split(".");
  if (parts.length !== 3) return false;

  const [tokenSlug, expText, signature] = parts;
  const exp = Number(expText);
  if (tokenSlug !== slug || !Number.isSafeInteger(exp)) return false;
  if (exp < Math.floor(Date.now() / 1000)) return false;

  const payload = `${tokenSlug}.${expText}`;
  const expected = createHmac("sha256", getSecret())
    .update(payload)
    .digest("base64url");

  const a = Buffer.from(signature);
  const b = Buffer.from(expected);
  return a.length === b.length && timingSafeEqual(a, b);
}

/*
 * Tells the cookie banner whether the visitor is somewhere that requires
 * consent before ad cookies (EU, EEA, UK, Switzerland). Vercel adds the
 * visitor's country to every request; it goes by where they are, not their
 * nationality, which is also how the law applies. When the country is
 * unknown (local development, or a missing header) we answer "consent
 * needed", the safe side.
 */
const consentCountries = new Set([
  // EU
  "AT", "BE", "BG", "HR", "CY", "CZ", "DK", "EE", "FI", "FR", "DE", "GR",
  "HU", "IE", "IT", "LV", "LT", "LU", "MT", "NL", "PL", "PT", "RO", "SK",
  "SI", "ES", "SE",
  // EEA, UK, Switzerland
  "IS", "LI", "NO", "GB", "CH",
]);

export function GET(request: Request) {
  const country = request.headers.get("x-vercel-ip-country");
  const consentRequired = !country || consentCountries.has(country.toUpperCase());
  return Response.json(
    { consentRequired },
    { headers: { "Cache-Control": "private, no-store" } },
  );
}

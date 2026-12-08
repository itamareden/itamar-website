import { NextResponse, type NextRequest } from "next/server";
import { defaultLocale, isHebrewOnly, isLocale, localeCookie, type Locale } from "@/i18n/config";

/*
 * Runs before every page request.
 * - URL already has a locale (/he/about): remember it in a cookie, carry on.
 * - URL has no locale (/ or /about): redirect to the visitor's language.
 */
export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const firstSegment = pathname.split("/")[1];

  if (isLocale(firstSegment)) {
    const response = NextResponse.next();
    // The vercel.app address is a copy of the site: keep it out of search
    // results so only www.itamareden.love is indexed.
    if (request.nextUrl.hostname.endsWith(".vercel.app")) {
      response.headers.set("X-Robots-Tag", "noindex");
    }
    if (request.cookies.get(localeCookie)?.value !== firstSegment) {
      response.cookies.set(localeCookie, firstSegment, {
        maxAge: 60 * 60 * 24 * 365,
        sameSite: "lax",
      });
    }
    return response;
  }

  const url = request.nextUrl.clone();
  // Hebrew-only pages (the challenge, the live course) always open in Hebrew,
  // so a shared link never lands on an English "not found".
  const locale = isHebrewOnly(pathname) ? "he" : pickLocale(request);
  url.pathname = `/${locale}${pathname === "/" ? "" : pathname}`;
  // Link-preview bots (WhatsApp, Facebook, Telegram...) don't always follow
  // a redirect and fall back to the home page's preview: serve them the
  // page itself at the same address.
  if (isPreviewBot(request)) return NextResponse.rewrite(url);
  return NextResponse.redirect(url);
}

function isPreviewBot(request: NextRequest): boolean {
  const agent = request.headers.get("user-agent") ?? "";
  return /WhatsApp|facebookexternalhit|Facebot|TelegramBot|Twitterbot|LinkedInBot|Slackbot|Discordbot|Pinterest|SkypeUriPreview|redditbot|Embedly/i.test(
    agent,
  );
}

// Order of preference: the language they used last time, then the
// browser's language settings, then the default.
function pickLocale(request: NextRequest): Locale {
  const saved = request.cookies.get(localeCookie)?.value;
  if (saved && isLocale(saved)) return saved;

  return fromAcceptLanguage(request.headers.get("accept-language")) ?? defaultLocale;
}

// Parses a header like "he-IL,he;q=0.9,en;q=0.8" and returns the
// highest-ranked language we publish in.
function fromAcceptLanguage(header: string | null): Locale | undefined {
  if (!header) return undefined;

  const ranked = header
    .split(",")
    .map((part) => {
      const [tag, ...params] = part.trim().split(";");
      const q = params.find((p) => p.trim().startsWith("q="));
      return {
        language: tag.split("-")[0].toLowerCase(),
        weight: q ? Number(q.trim().slice(2)) : 1,
      };
    })
    .sort((a, b) => b.weight - a.weight);

  for (const { language } of ranked) {
    if (isLocale(language)) return language;
  }
  return undefined;
}

export const config = {
  // Skip Next.js internals, API routes, and files with an extension
  // (favicon.ico, images) so they're served as-is.
  matcher: ["/((?!_next|api|.*\\..*).*)"],
};

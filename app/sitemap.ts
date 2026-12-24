import type { MetadataRoute } from "next";
import { SITE_URL } from "./config/site.ts";
import { ORDERED_STATION_GUIDES, STATIONS_PATH, stationGuidePath } from "../lib/stations/guides.ts";
import { TICKETS_LOCALE_TO_ROUTE } from "../lib/tickets/tariff.ts";
import { SMS_90206_PATH } from "../lib/sms90206/services.ts";

// Všechny čtyři indexovatelné jazykové varianty homepage (viz zadání) —
// `SITE_URL` je jediný zdroj pravdy pro doménu, nikdy hostname requestu,
// takže preview prostředí se sem nikdy neprosáknou (SITE_URL tam padá
// zpět na vlastní *.vercel.app URL, viz app/config/site.ts).
const CS_URL = SITE_URL;
const EN_URL = `${SITE_URL}/en`;
const DE_URL = `${SITE_URL}/de`;
const UA_URL = `${SITE_URL}/ua`;

// klíče jsou hreflang kódy (uk, ne ua — viz zadání), hodnoty jsou
// skutečné URL (/ua).
const LANGUAGES = { cs: CS_URL, en: EN_URL, de: DE_URL, uk: UA_URL };

// Noční sekce (zadání bod 19) — VLASTNÍ hreflang klastr, nezávislý na
// homepage (viz app/{(cs),en,de,ua}/*/page.tsx metadata.alternates).
const NIGHT_CS_URL = `${SITE_URL}/nocni-mhd`;
const NIGHT_EN_URL = `${SITE_URL}/en/night-transport`;
const NIGHT_DE_URL = `${SITE_URL}/de/nachtverkehr`;
const NIGHT_UA_URL = `${SITE_URL}/ua/nichnyi-transport`;
const NIGHT_LANGUAGES = { cs: NIGHT_CS_URL, en: NIGHT_EN_URL, de: NIGHT_DE_URL, uk: NIGHT_UA_URL };

// Jízdenky — vlastní hreflang klastr (stejně jako noční sekce, viz
// lib/tickets/metadata.ts).
const TICKETS_LANGUAGES = {
  cs: `${SITE_URL}${TICKETS_LOCALE_TO_ROUTE.cs}`,
  en: `${SITE_URL}${TICKETS_LOCALE_TO_ROUTE.en}`,
  de: `${SITE_URL}${TICKETS_LOCALE_TO_ROUTE.de}`,
  uk: `${SITE_URL}${TICKETS_LOCALE_TO_ROUTE.uk}`,
};

// Průvodci stanicemi — jen česky, proto bez hreflang alternates.
const STATION_URLS = [`${SITE_URL}${STATIONS_PATH}`, ...ORDERED_STATION_GUIDES.map((g) => `${SITE_URL}${stationGuidePath(g.slug)}`)];

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: CS_URL, changeFrequency: "weekly", priority: 1, alternates: { languages: LANGUAGES } },
    { url: EN_URL, changeFrequency: "weekly", priority: 0.9, alternates: { languages: LANGUAGES } },
    { url: DE_URL, changeFrequency: "weekly", priority: 0.9, alternates: { languages: LANGUAGES } },
    { url: UA_URL, changeFrequency: "weekly", priority: 0.9, alternates: { languages: LANGUAGES } },
    { url: NIGHT_CS_URL, changeFrequency: "weekly", priority: 0.8, alternates: { languages: NIGHT_LANGUAGES } },
    { url: NIGHT_EN_URL, changeFrequency: "weekly", priority: 0.7, alternates: { languages: NIGHT_LANGUAGES } },
    { url: NIGHT_DE_URL, changeFrequency: "weekly", priority: 0.7, alternates: { languages: NIGHT_LANGUAGES } },
    { url: NIGHT_UA_URL, changeFrequency: "weekly", priority: 0.7, alternates: { languages: NIGHT_LANGUAGES } },
    ...Object.values(TICKETS_LANGUAGES).map((url) => ({ url, changeFrequency: "monthly" as const, priority: 0.7, alternates: { languages: TICKETS_LANGUAGES } })),
    // /90206 — jen česky, bez hreflang.
    { url: `${SITE_URL}${SMS_90206_PATH}`, changeFrequency: "monthly", priority: 0.7 },
    ...STATION_URLS.map((url) => ({ url, changeFrequency: "weekly" as const, priority: 0.6 })),
    // Napojení AI asistenta (MCP), jen česky.
    { url: `${SITE_URL}/mcp`, changeFrequency: "monthly", priority: 0.4 },
  ];
}

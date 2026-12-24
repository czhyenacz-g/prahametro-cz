import { z } from "zod";
import { metroEntrances } from "../metro/load-entrances.ts";
import { nearestStationEntrances } from "../metro/nearest-entrances.ts";
import type { MetroEntrance } from "../metro/types.ts";
import { ORDERED_STATION_GUIDES, stationGuidePath } from "../stations/guides.ts";
import { PRAGUE_PRICES, SMS_NUMBER, SMS_OPTIONS, TARIFF_VERIFIED_AT, TARIFF_YEAR, TICKETS_PATH, TICKET_SOURCES } from "../tickets/tariff.ts";
import { mcpConfig } from "./config.ts";
import { defineTool, fold, type McpTool } from "./core.ts";

const site = mcpConfig.url;
const updated = metroEntrances.generatedAt.slice(0, 10);
const guideUrl = (stationId: string) => {
  const guide = ORDERED_STATION_GUIDES.find((g) => g.stationId === stationId);
  return guide ? site + stationGuidePath(guide.slug) : undefined;
};
const mapUrl = (e: MetroEntrance) => `https://www.google.com/maps/dir/?api=1&destination=${e.lat},${e.lon}&travelmode=walking`;

export const mcpTools: McpTool[] = [
  defineTool({
    name: "find_nearest_metro_entrances",
    title: "Nejbližší vstupy do metra",
    description: "Finds the nearest Prague metro entrances, one per station, for given coordinates. Distance is a straight line in metres. Only covers Prague.",
    about: "Najde podle souřadnic nejbližší vstupy do pražského metra, z každé stanice jeden. Vzdálenost je vzdušnou čarou v metrech.",
    input: z.object({
      latitude: z.number().min(-90).max(90).describe("Zeměpisná šířka"),
      longitude: z.number().min(-180).max(180).describe("Zeměpisná délka"),
      step_free_only: z.boolean().optional().describe("Jen bezbariérové vstupy"),
      limit: z.number().int().min(1).max(5).optional().describe("Počet stanic, 1 až 5, výchozí 3"),
    }),
    example: { latitude: 50.0865, longitude: 14.4114 },
    run: ({ latitude, longitude, step_free_only, limit }) => {
      const pool = step_free_only ? metroEntrances.entrances.filter((e) => e.wheelchair === "yes") : metroEntrances.entrances;
      const found = nearestStationEntrances({ lat: latitude, lon: longitude }, pool, limit ?? 3);
      if (!found.length || found[0].distanceMeters > 30_000) return { found: false, reason: "The location is more than 30 km from the Prague metro." };
      return {
        found: true,
        entrances: found.map((e) => ({ station: e.stationName, entrance: e.entranceLabel, lines: e.lines, distance_m: Math.round(e.distanceMeters), step_free: e.wheelchair, latitude: e.lat, longitude: e.lon, navigation: mapUrl(e) })),
        data_updated: updated,
      };
    },
  }),
  defineTool({
    name: "get_metro_station",
    title: "Stanice metra",
    description: "Returns lines and all entrances of a Prague metro station with step-free access information. Matches part of the name.",
    about: "Vrátí linky a všechny vstupy stanice i s údajem o bezbariérovosti. Stačí část názvu.",
    input: z.object({ station: z.string().trim().min(2).max(60).describe("Název stanice, například Anděl") }),
    example: { station: "Anděl" },
    run: ({ station }) => {
      const q = fold(station);
      const byStation = new Map<string, MetroEntrance[]>();
      for (const e of metroEntrances.entrances) if (fold(e.stationName).includes(q)) byStation.set(e.stationId, [...(byStation.get(e.stationId) ?? []), e]);
      const all = [...byStation.values()].sort((a, b) => Number(fold(b[0].stationName) === q) - Number(fold(a[0].stationName) === q));
      return {
        total: all.length,
        stations: all.slice(0, 5).map((list) => {
          const guide = guideUrl(list[0].stationId);
          return { station: list[0].stationName, lines: [...new Set(list.flatMap((e) => e.lines))].sort(), entrances: list.map((e) => ({ entrance: e.entranceLabel, step_free: e.wheelchair, latitude: e.lat, longitude: e.lon })), ...(guide && { guide }) };
        }),
        data_updated: updated,
      };
    },
  }),
  defineTool({
    name: "get_prague_ticket_prices",
    title: "Ceny jízdenek v Praze",
    description: "Returns full-fare Prague ticket prices in CZK for the app, paper and SMS tickets, with SMS codes, sources and the date of the last check.",
    about: "Vrátí ceny plnocenných jízdenek po Praze v aplikaci, na papíře a přes SMS, včetně textu SMS a data ověření.",
    input: z.object({}),
    example: {},
    run: () => ({
      currency: "CZK",
      tariff_year: TARIFF_YEAR,
      verified_at: TARIFF_VERIFIED_AT,
      applies_to: "Adults 15–60, zones P, 0 and B",
      tickets: PRAGUE_PRICES.map((t) => {
        const sms = SMS_OPTIONS.find((s) => s.id === t.id && s.verified);
        return { duration: t.id, app: t.app, paper: t.paper, sms: t.sms, ...(sms && { sms_text: sms.code, sms_needs_confirmation: sms.needsConfirmation }) };
      }),
      sms_number: SMS_NUMBER,
      sources: TICKET_SOURCES.slice(0, 4).map((s) => s.url),
      url: site + TICKETS_PATH,
    }),
  }),
];

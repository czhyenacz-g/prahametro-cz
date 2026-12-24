import type { McpConfig } from "./core.ts";

// Jediný zdroj pravdy pro MCP server, /mcp, /llms.txt, /mcp.json a server.json.
// Po změně spusťte `node scripts/mcp-server-json.ts` a zvyšte `version`.
export const mcpConfig: McpConfig = {
  id: "kdejemetro",
  visibility: "public",
  registryName: "com.darbujan/kdejemetro",
  name: "KdeJeMetro.cz",
  url: "https://kdejemetro.cz",
  lang: "cs",
  country: "CZ",
  description: "Nejbližší vstupy do pražského metra podle polohy, bezbariérovost vstupů a ceny pražských jízdenek.",
  descriptionEn: "Nearest Prague metro entrances for given coordinates, step-free access of entrances and Prague ticket prices.",
  shortEn: "Nearest Prague metro entrances, step-free access and Prague ticket prices.",
  problem: "Mapy často navedou ke středu stanice, a ne ke skutečnému vstupu. Kdo se v Praze nevyzná, hledá schody zbytečně dlouho.",
  lead: "Asistent najde podle souřadnic nejbližší skutečné vstupy do metra, zjistí, které jsou bezbariérové, a poradí s cenou jízdenky.",
  audience: ["cestující v Praze", "turisté", "lidé s kočárkem nebo na vozíku"],
  topics: ["pražské metro", "vstupy do metra", "bezbariérovost", "jízdenky PID", "letiště Praha"],
  capabilities: ["nejbližší vstupy do metra", "vstupy a linky konkrétní stanice", "ceny jízdenek po Praze"],
  categories: ["Travel", "Transportation"],
  keywords: ["Prague", "metro", "subway", "entrances", "public transport", "tickets", "accessibility"],
  links: [
    { title: "Nejbližší metro", description: "Hledání vstupů podle polohy telefonu.", url: "/", category: "metro" },
    { title: "Průvodci stanicemi", description: "Východy, přestupy a stanoviště u velkých stanic.", url: "/stanice", category: "metro" },
    { title: "Jízdenky v Praze", description: "Ceny a nákup přes aplikaci, SMS nebo na papíře.", url: "/jizdenky-praha", category: "jízdenky" },
    { title: "SMS na 90206", description: "SMS jízdenky a parkovné v českých městech.", url: "/90206", category: "jízdenky" },
    { title: "Letiště Praha", description: "Cesta z letiště do centra.", url: "/letiste-praha", category: "cesta" },
    { title: "Noční doprava", description: "Noční tramvaje a autobusy.", url: "/nocni-mhd", category: "cesta" },
  ],
  examples: ["Jaký je nejbližší vstup do metra od Karlova mostu?", "Má stanice Anděl bezbariérový vstup?", "Kolik stojí jízdenka na 90 minut v Praze?"],
  examplesEn: ["What is the closest metro entrance to Charles Bridge?", "Does Anděl station have a step-free entrance?", "How much is a 90-minute ticket in Prague?"],
  dataNote: "Vstupy pocházejí z otevřených dat PID (licence CC BY 4.0). Vzdálenost je vzdušná čára, ne trasa chůze. Aktuální výluky a stav výtahů server nezná. Web není oficiální služba PID ani Dopravního podniku.",
  dataNoteEn: "Entrances come from PID open data (CC BY 4.0). Distances are straight lines, not walking routes. The server does not know about closures or lift outages. This is not an official service of PID or the Prague transit company.",
  version: "1.0.0",
};

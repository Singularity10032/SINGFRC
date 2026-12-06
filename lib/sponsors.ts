// One sponsor list (dad, 2026-09-15: "put all the sponsors in one, don't do
// past or present"). Logos are the horizontal files dad put in
// Downloads/Singularity/Sponsor graphics, trimmed and flattened onto a plain
// white or black tile. Names come from the previous COPY-DECK list; the
// Dow entry there was actually DoW STEM (Department of War STEM), per the logo
// dad supplied. URLs: the sponsor's own site, found by web search on
// 2026-09-15; the LitterLoot URL is from dad in chat (2026-09-15).
// FIRST (the program) is not a sponsor and was dropped from the list.
// Boeing and BAE Systems added first, ahead of NASA (dad, 2026-10-08). Boeing:
// boeing.com/content/dam/boeing/boeing-logo-white.svg, fill set to the blue of
// boeing.com's own boeing-logo-blue.png (#0033a1). BAE Systems: Wikimedia
// Commons BAE_Systems_logo.svg (baesystems.com blocks automated downloads).
// Zippy added right after Bioworld (dad, 2026-10-08); logo from the file dad downloaded.
// RMFG added last (2026-11-15) for their sponsor listing; logo and link are the ones
// RMFG supplied (rmfg.com/RMFG-V2-Wordmark-Green-On-Black.png), on a white tile
// like the rest (captain's call, 2026-11-15).
// DDub Tech added last (2026-11-18, Mohan: "add ddubtech.com on our sponsors page"); logo is the
// round badge Mohan supplied, corners cut clear so it sits on a white tile like the rest.
// Online Metals added last (2026-12-05, Mohan: "add online metals as a sponsor on the site"); logo is
// the horizontal SVG from their sponsor brand kit (onlinemetals.com/en/brand-kit), on a white tile.

export type Sponsor = { name: string; src: string; width: number; height: number; tile: "white" | "black"; url?: string }

export const sponsors: Sponsor[] = [
  { name: "Boeing", src: "/images/sponsors/boeing.svg", width: 1419, height: 325, tile: "white", url: "https://www.boeing.com/" },
  { name: "BAE Systems", src: "/images/sponsors/bae-systems.svg", width: 709, height: 110, tile: "white", url: "https://www.baesystems.com/" },
  { name: "NASA", src: "/images/sponsors/nasa.png", width: 1600, height: 563, tile: "white", url: "https://www.nasa.gov/" },
  { name: "Raytheon", src: "/images/sponsors/raytheon.png", width: 1600, height: 523, tile: "white", url: "https://www.rtx.com/raytheon" },
  { name: "Texas Instruments", src: "/images/sponsors/texas-instruments.png", width: 582, height: 169, tile: "white", url: "https://www.ti.com/" },
  { name: "Gene Haas Foundation", src: "/images/sponsors/gene-haas-foundation.png", width: 470, height: 194, tile: "white", url: "https://www.ghaasfoundation.org/" },
  { name: "DoW STEM", src: "/images/sponsors/dow-stem.png", width: 615, height: 219, tile: "white", url: "https://dowstem.us/" },
  { name: "Bioworld", src: "/images/sponsors/bioworld.png", width: 910, height: 176, tile: "white", url: "https://www.bioworldmerch.com/" },
  { name: "Zippy", src: "/images/sponsors/zippy.png", width: 900, height: 574, tile: "white" },
  { name: "Mouser Electronics", src: "/images/sponsors/mouser-electronics.svg", width: 1997, height: 771, tile: "white", url: "https://www.mouser.com/" },
  { name: "PGA of America", src: "/images/sponsors/pga-of-america.png", width: 1200, height: 413, tile: "white", url: "https://www.pga.com/" },
  { name: "Corbridge Orthodontics", src: "/images/sponsors/corbridge-orthodontics.png", width: 467, height: 165, tile: "white", url: "https://corbridgeorthodontics.com/" },
  { name: "Raising Cane's", src: "/images/sponsors/raising-canes.png", width: 596, height: 298, tile: "white", url: "https://www.raisingcanes.com/" },
  { name: "Techie Factory", src: "/images/sponsors/techie-factory.png", width: 800, height: 781, tile: "white", url: "https://techiefactory.com/frisco/" },
  { name: "Texas Workforce Commission", src: "/images/sponsors/texas-workforce-commission.png", width: 1200, height: 1200, tile: "white", url: "https://www.twc.texas.gov/" },
  { name: "LitterLoot", src: "/images/sponsors/litterloot.png", width: 936, height: 910, tile: "white", url: "https://www.litterloot.co/" },
  { name: "RMFG", src: "/images/sponsors/rmfg.png", width: 1337, height: 467, tile: "white", url: "https://www.rmfg.com" },
  { name: "DDub Tech", src: "/images/sponsors/ddub-tech.png", width: 452, height: 452, tile: "white", url: "https://ddubtech.com/" },
  { name: "Online Metals", src: "/images/sponsors/online-metals.svg", width: 500, height: 80, tile: "white", url: "https://www.onlinemetals.com/" },
]

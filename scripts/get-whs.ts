/**
 * Downloads UNESCO World Heritage coordinates and generates wordHeritageSites.ts
 * Run with: npx tsx generateWordHeritageSites.ts
 * Dataset: UNESCO whc001 (CC BY-SA 4.0)
 */
import { writeFile } from "node:fs/promises";

const API = "https://data.unesco.org/api/explore/v2.1/catalog/datasets/whc001/records";
const limit = 100;

async function main() {
  const allRecords: any[] = [];
  let offset = 0;

  while (true) {
    const url = `${API}?limit=${limit}&offset=${offset}`;
    const response = await fetch(url);
    if (!response.ok) throw new Error(`UNESCO request failed: ${response.status}`);
    const payload = await response.json();
    const records: any[] = payload.results ?? [];
    if (!records.length) break;
    allRecords.push(...records);
    offset += records.length;
    if (records.length < limit) break;
  }

  const points = allRecords.flatMap((record) => {
    const point = record.geo_point_2d;
    const name = record.name_en;
    if (!point || !name || !Number.isFinite(point.lat) || !Number.isFinite(point.lon)) return [];
    return [{ lat: point.lat, lng: point.lon, cap: name }];
  });

  const output = `/**\n * UNESCO World Heritage sites (coordinates and English names).\n * Generated from UNESCO DataHub dataset whc001 (CC BY-SA 4.0).\n * Regenerate with: npx tsx generateWordHeritageSites.ts\n */\nexport type ExpPoint = { lat: number; lng: number; cap: string };\n\nexport const wordHeritageSites: ExpPoint[] = ${JSON.stringify(points, null, 2)};\n`;

  await writeFile("wordHeritageSites.ts", output, "utf8");
  console.log(`Generated wordHeritageSites.ts (${points.length} entries).`);
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});

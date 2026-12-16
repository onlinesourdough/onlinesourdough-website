import { readFile, writeFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";

const OFFER_PATH = fileURLToPath(new URL("../src/config/fermentary-offer.json", import.meta.url));
const PAGE_ID = "3be6d2e1-7f56-80d9-958b-cf322dcef181";

const token = process.env.NOTION_TOKEN;
if (!token) {
  console.log("NOTION_TOKEN not set; keeping committed src/config/fermentary-offer.json.");
  process.exit(0);
}

const headers = {
  Authorization: `Bearer ${token}`,
  "Notion-Version": "2022-06-28",
};

async function fetchBlocks(blockId) {
  const results = [];
  let cursor;
  do {
    const url = new URL(`https://api.notion.com/v1/blocks/${blockId}/children`);
    url.searchParams.set("page_size", "100");
    if (cursor) url.searchParams.set("start_cursor", cursor);
    const res = await fetch(url, { headers });
    if (!res.ok) throw new Error(`Notion API ${res.status}: ${await res.text()}`);
    const data = await res.json();
    results.push(...data.results);
    cursor = data.has_more ? data.next_cursor : undefined;
  } while (cursor);
  return results;
}

const plain = (rich = []) => rich.map((r) => r.plain_text ?? "").join("").trim();

const current = JSON.parse(await readFile(OFFER_PATH, "utf8"));
const blocks = await fetchBlocks(PAGE_ID);
const table = blocks.find((b) => b.type === "table");
if (!table) throw new Error("Could not find pricing table in Notion brochure.");

const rows = await fetchBlocks(table.id);
const parsedTiers = rows
  .slice(1)
  .map((row) => (row.table_row?.cells ?? []).map(plain))
  .filter((cells) => cells.length >= 4 && cells[0] && cells[2])
  .map(([label, summary, usd, dkk]) => {
    const count = label.match(/\d+/)?.[0] ?? "1";
    return {
      id: `${count}-per-month`,
      label: count === "1" ? "1 session / month" : `${count} sessions / month`,
      usd,
      dkk,
      cadence: "/month",
      summary,
      featured: count === "2",
    };
  });

if (parsedTiers.length === 0) throw new Error("No pricing rows parsed from Notion brochure.");

const next = {
  ...current,
  syncedAt: new Date().toISOString().slice(0, 10),
  tiers: parsedTiers,
};

await writeFile(OFFER_PATH, JSON.stringify(next, null, 2) + "\n");
console.log(`Synced ${parsedTiers.length} Fermentary tiers from Notion brochure (${PAGE_ID}).`);

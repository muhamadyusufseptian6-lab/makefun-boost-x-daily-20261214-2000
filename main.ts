// Boost-X 14 Dec 2026: the four quote posts on X are the entry, and this
// little program only has to prove POSTS.json is a sane list before handing
// an untouched copy to the grader. Node 22, built-ins only, no network, and
// the same input always produces the same output bytes.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const sourceDir = process.env.MAKEFUN_BOT_DIR || ".";
const destDir = process.env.MAKEFUN_OUTPUT_DIR || "out";

function reject(reason: string): never {
  process.stderr.write(`POSTS.json rejected: ${reason}\n`);
  process.exit(1);
}

const rawBytes = readFileSync(join(sourceDir, "POSTS.json"));

let data: unknown;
try {
  data = JSON.parse(rawBytes.toString("utf8"));
} catch {
  reject("the file is not valid JSON");
}

const list =
  data !== null && typeof data === "object" && "posts" in data
    ? (data as { posts: unknown }).posts
    : null;

if (!Array.isArray(list) || list.length === 0 || list.length > 4) {
  reject("expected a posts list holding between one and four addresses");
}

const seenIds = new Set<string>();
for (const item of list) {
  if (typeof item !== "string") reject("every post address must be text");
  const idPart = item.split("/status/")[1] ?? "";
  if (seenIds.has(idPart)) reject(`the same post is listed twice: ${item}`);
  seenIds.add(idPart);
  let url: URL;
  try {
    url = new URL(item);
  } catch {
    reject(`unparsable address: ${item}`);
  }
  const hostOk = url.hostname === "x.com" || url.hostname === "twitter.com";
  const pathOk = /^\/[A-Za-z0-9_]+\/status\/[0-9]+$/.test(url.pathname);
  if (url.protocol !== "https:" || !hostOk || !pathOk) {
    reject(`not an X status address: ${item}`);
  }
}

mkdirSync(destDir, { recursive: true });
writeFileSync(join(destDir, "POSTS.json"), rawBytes);
process.stdout.write(`checked ${list.length} post address(es), copy written\n`);

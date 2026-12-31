// Runs after build/build.js (see "build" in package.json).
//
// 1. Construct hides an old ACE when aces.json says "isDeprecated", but the build
//    schema only knows "deprecated". This writes the flag Construct reads.
// 2. The generated README lists every ACE in one table. This moves the deprecated
//    ones to a collapsed section, so new users only see the current ones.
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
import AdmZip from "adm-zip";
import { id, version } from "../config.caw.js";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");

const addonPath = path.join(root, "dist", `${id}-${version}.c3addon`);
if (!fs.existsSync(addonPath)) {
  console.error(`finishBuild: ${addonPath} was not built.`);
  process.exit(1);
}

const zip = new AdmZip(addonPath);
const aces = JSON.parse(zip.readAsText("aces.json"));
let hidden = 0;
for (const category of Object.values(aces)) {
  for (const type of ["conditions", "actions", "expressions"]) {
    for (const ace of category[type] ?? []) {
      if (!ace.deprecated) continue;
      delete ace.deprecated;
      ace.isDeprecated = true;
      hidden++;
    }
  }
}
zip.updateFile("aces.json", Buffer.from(JSON.stringify(aces, null, 2)));
zip.writeZip(addonPath);
console.log(`finishBuild: ${hidden} deprecated ACEs hidden from the editor's lists.`);

const readmePath = path.join(root, "README.md");
const kept = [];
const old = [];
for (const line of fs.readFileSync(readmePath, "utf8").split(/\r?\n/)) {
  const cells = line.split("|").map((cell) => cell.trim());
  if (line.startsWith("|") && cells[2]?.startsWith("Deprecated. ")) {
    old.push(`| ${cells[1]} | ${cells[2].slice("Deprecated. ".length)} |`);
  } else {
    kept.push(line);
  }
}
if (old.length) {
  const section = [
    "---",
    "## Deprecated",
    "These still work in projects that already use them. New events should use the replacement.",
    "",
    "<details>",
    `<summary>Show ${old.length} deprecated actions, conditions and expressions</summary>`,
    "",
    "| Old name | Replacement |",
    "| --- | --- |",
    ...old,
    "",
    "</details>",
    "",
  ];
  const changelog = kept.findIndex((line) => line.startsWith("## Changelog"));
  const at = changelog === -1 ? kept.length : kept[changelog - 1] === "---" ? changelog - 1 : changelog;
  kept.splice(at, 0, ...section);
  fs.writeFileSync(readmePath, kept.join("\n"));
}

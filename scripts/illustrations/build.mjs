// Draws the site illustrations into public/images.
// Usage: node scripts/illustrations/build.mjs [part of a file name]
import { mkdir, writeFile } from "node:fs/promises";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const SCENES = ["installation", "solar", "parking", "about", "blog"];
const target = join(dirname(fileURLToPath(import.meta.url)), "../../public/images");
const only = process.argv[2] ?? "";

const marks = {};
for (const name of SCENES) {
  const { default: pictures, pins } = await import(`./scenes/${name}.mjs`);
  Object.assign(marks, pins);
  for (const { file, svg } of pictures) {
    if (!file.includes(only)) continue;
    const text = svg();
    await mkdir(dirname(join(target, file)), { recursive: true });
    await writeFile(join(target, file), text);
    console.log(file, `${Math.round(text.length / 1024)} KB`);
  }
}
// Places of the numbered marks, in percent of the picture.
await writeFile(
  join(target, "../../src/data/illustration-pins.json"),
  `${JSON.stringify(marks, null, 2)}\n`
);

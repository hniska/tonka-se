// Make the thumbnails for the "Code on GitHub" rows: public/img/code/<name>.webp
// Each image comes from the README of the project on GitHub. crop selects one detail (4:3) of that image.
// Run it again when a project has a new screenshot: npm run make-code-images
// To make only some: npm run make-code-images -- hoptrace dayblink
// It needs cwebp (brew install webp).
import { execFileSync } from "node:child_process";
import { mkdir, mkdtemp, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { pathToFileURL } from "node:url";

// 480 x 360 is sharp in the 160 px thumbnail on a desktop and full width on a phone.
export const THUMB = { width: 480, height: 360 };

// path: the image file in the repo. crop: pixels in that image, 4:3.
export const CODE_SHOTS = [
  { name: "audio-geolocation", repo: "audio-geolocation-public", path: "exploration/fit_ev0957.png", crop: { x: 350, y: 32, width: 604, height: 453 } },
  { name: "smhi-esp32-display", repo: "smhi-esp32-display", path: "docs/images/meteogram-wet.png", crop: { x: 0, y: 3, width: 660, height: 495 } },
  { name: "hoptrace", repo: "hoptrace", path: "docs/screenshots/compare.png", crop: { x: 296, y: 748, width: 600, height: 450 } },
  { name: "record-meeting", repo: "record-meeting-public", path: "docs/screenshots/transcript.png", crop: { x: 270, y: 30, width: 480, height: 360 } },
  { name: "dayblink", repo: "dayblink", path: "docs/images/agenda.png", crop: { x: 112, y: 530, width: 880, height: 660 } },
  { name: "sms-backup", repo: "sms-backup", path: "docs/images/home-light.png", crop: { x: 0, y: 56, width: 404, height: 303 } },
];

// Run only as a script, so that the tests can import CODE_SHOTS.
if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) await main(process.argv.slice(2));

async function main(only) {
  const outDir = new URL("../public/img/code/", import.meta.url);
  await mkdir(outDir, { recursive: true });
  const tmp = await mkdtemp(join(tmpdir(), "tonka-code-images-"));
  try {
    for (const { name, repo, path, crop } of CODE_SHOTS.filter((s) => !only.length || only.includes(s.name))) {
      const url = `https://raw.githubusercontent.com/hniska/${repo}/HEAD/${path}`;
      const res = await fetch(url);
      if (!res.ok) throw new Error(`${url}: HTTP ${res.status}`);
      const png = join(tmp, `${name}.png`);
      await writeFile(png, Buffer.from(await res.arrayBuffer()));
      const out = new URL(`${name}.webp`, outDir).pathname;
      execFileSync("cwebp", ["-quiet", "-q", "80",
        "-crop", String(crop.x), String(crop.y), String(crop.width), String(crop.height),
        "-resize", String(THUMB.width), String(THUMB.height), png, "-o", out]);
      console.log(`wrote public/img/code/${name}.webp`);
    }
  } finally {
    await rm(tmp, { recursive: true, force: true });
  }
}

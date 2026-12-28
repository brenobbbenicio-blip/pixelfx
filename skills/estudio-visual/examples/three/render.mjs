import { build } from "esbuild";
import { chromium } from "playwright-core";
import { execFileSync } from "node:child_process";
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { parseArgs } from "node:util";
import { createRequire } from "node:module";

const { values: args } = parseArgs({ options: {
  html: { type: "boolean" }, previa: { type: "boolean" }, out: { type: "string" },
} });
const base = fileURLToPath(new URL(".", import.meta.url));
const out = resolve(args.out ?? "records/orbita-" + Date.now());
if (existsSync(out)) throw Error("Escolha outra pasta de saída com --out. Já existe " + out);
mkdirSync(out, { recursive: true });
console.log("Saída em", out);
const html = join(out, "orbita.html");
const { outputFiles } = await build({
  entryPoints: [join(base, "cena.js")], bundle: true, minify: true, write: false, legalComments: "inline",
});
const require = createRequire(import.meta.url);
const license = readFileSync(join(require.resolve("three"), "../../LICENSE"), "utf8");
const script = "/*! " + license + " */\n" + outputFiles[0].text.replace(/<\/script/gi, "<\\/script");
const pageSource = readFileSync(join(base, "index.html"), "utf8").replace("/* cena */", () => script);
writeFileSync(html, pageSource);
if (!args.html) await capture();

async function capture() {
  const browserPath = process.env.CHROMIUM_PATH ??
    ["/usr/bin/chromium", "/usr/bin/google-chrome", "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"]
      .find(path => existsSync(path));
  if (!browserPath) throw Error("Defina CHROMIUM_PATH com o caminho do Chromium ou Chrome.");
  const browser = await chromium.launch({ executablePath: browserPath, args: ["--use-angle=swiftshader"] });
  const frames = join(out, "quadros");
  mkdirSync(frames);
  const fps = 30, seconds = 4;
  try {
    const page = await browser.newPage({ viewport: { width: 960, height: 720 } });
    const errors = [];
    page.on("pageerror", e => { errors.push(e.message); console.error(e.message); });
    await page.setContent(pageSource.replace("<body>", "<body data-captura>"));
    if (!await page.evaluate(() => typeof window.quadro === "function"))
      throw Error("A cena não iniciou. Confira o suporte a WebGL 2.");
    for (let i = 0; i < (args.previa ? 1 : fps * seconds); i++) {
      await page.evaluate(t => window.quadro(t), i / (fps * seconds));
      const png = await page.screenshot({ path: join(frames, String(i).padStart(4, "0") + ".png") });
      if (i === 0) {
        writeFileSync(join(out, "orbita.png"), png);
        writeFileSync(html, pageSource.replace('id="poster"', 'id="poster" src="data:image/png;base64,' + png.toString("base64") + '"'));
      }
      if (errors.length) throw Error(errors.join("\n"));
      if (i % fps === 0) console.log("Quadro", i);
    }
  } finally {
    await browser.close();
  }
  if (args.previa) return;
  // Os dois arquivos partem dos quadros originais, sem recompressão intermediária.
  const encode = (options, file) => execFileSync("ffmpeg", [
    "-nostdin", "-n", "-v", "error", "-framerate", String(fps), "-start_number", "0",
    "-i", join(frames, "%04d.png"), "-an", ...options, join(out, file),
  ], { stdio: "inherit" });
  encode(["-c:v", "libx264", "-pix_fmt", "yuv420p", "-crf", "16", "-movflags", "+faststart"], "orbita.mp4");
  encode(["-filter_complex", "[0:v]fps=15,scale=480:-1:flags=lanczos,split[a][b];" +
    "[a]palettegen=reserve_transparent=0[p];[b][p]paletteuse=dither=bayer:bayer_scale=4", "-loop", "0"], "orbita.gif");
  const verify = (file, ...opts) => execFileSync(process.execPath, [
    join(base, "../../scripts/conferir.mjs"), join(out, file), "--sem-audio", ...opts,
  ], { stdio: "inherit" });
  verify("orbita.png", "--largura", "960", "--altura", "720", "--frames", "1");
  verify("orbita.mp4", "--largura", "960", "--altura", "720", "--frames", String(fps * seconds), "--duracao", String(seconds));
  verify("orbita.gif", "--largura", "480", "--altura", "360", "--frames", String(15 * seconds), "--duracao", String(seconds), "--loop");
}

const canvas = document.querySelector("canvas");
const loading = document.querySelector("#loading");
const statusText = document.querySelector("#status");
const progress = document.querySelector("progress");
const retry = document.querySelector("button");
retry.onclick = () => location.reload();

function fail(message) {
  loading.hidden = false;
  statusText.textContent = message;
  progress.hidden = true;
  retry.hidden = false;
}

const packParts = [
  { file: "keep-c89e85d47bea.bin", bytes: 7105038, integrity: "sha256-yJ6F1HvqkxFQMLlGD74sy8bbKeAk3RGxMdhgUyO7zJY=" },
  { file: "keep-0338f9c07a9b.bin", bytes: 7105038, integrity: "sha256-Azj5wHqbjqBTjKNuoJHz1IsYP5XT0eBj6kiQy/jmGpo=" }
];

async function readPart(part) {
  for (const cache of ["default", "reload"]) {
    try {
      const url = new URL(part.file, document.baseURI);
      const response = await fetch(url, { cache, integrity: part.integrity });
      if (!response.ok) throw new Error("HTTP " + response.status);
      const bytes = new Uint8Array(await response.arrayBuffer());
      if (bytes.length !== part.bytes) throw new Error("Incomplete download");
      return bytes;
    } catch (error) {
      if (cache === "reload") throw new Error("The game data could not be downloaded intact. Please try again.");
    }
  }
}

async function play() {
  if (!window.Engine) throw new Error("The game engine could not be downloaded.");
  const missing = Engine.getMissingFeatures({ threads: false });
  if (missing.length) throw new Error(missing.join(". "));
  if (!window.DecompressionStream) throw new Error("Please open Marshward in a browser with gzip decompression support.");
  const packPath = "/godot.pck";
  const engine = new Engine({
    executable: "godot",
    canvas,
    canvasResizePolicy: 2,
    onExit() { fail("The game has closed."); }
  });
  const [parts] = await Promise.all([
    Promise.all(packParts.map(readPart)),
    engine.load("godot", 9382282)
  ]);
  const pack = new Blob(parts);
  const bytes = await pack.arrayBuffer();
  await engine.init("godot");
  engine.copyToFS(packPath, bytes);
  await engine.start({ args: ["--main-pack", packPath] });
  loading.hidden = true;
  canvas.focus();
}

play().catch(error => fail(error.message || "The game could not start. Please try again."));

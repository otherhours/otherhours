const canvas = document.querySelector("canvas");
const loading = document.querySelector("#loading");
const statusText = document.querySelector("#status");
const progress = document.querySelector("progress");
const retry = document.querySelector("button");
retry.onclick = () => location.reload();

function report(state, detail = {}) {
  if (window.parent !== window) {
    window.parent.postMessage({ player: "marshward", state, ...detail }, location.origin);
  }
}

function fail(message) {
  report("error", { message });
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
    } catch {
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
  const engineBytes = 9382282;
  const totalBytes = packParts.reduce((total, part) => total + part.bytes, engineBytes);
  let wasmLoaded = 0;
  let packLoaded = 0;
  let lastPercent = -1;

  function updateProgress() {
    const percent = Math.min(100, Math.floor(100 * (wasmLoaded + packLoaded) / totalBytes));
    if (percent === lastPercent) return;
    lastPercent = percent;
    progress.value = percent / 100;
    statusText.textContent = percent === 100 ? "Opening the war table…" : `Loading Marshward · ${percent}%`;
    report("progress", { percent });
  }

  const engine = new Engine({
    executable: "godot",
    canvas,
    canvasResizePolicy: 2,
    focusCanvas: window.parent === window,
    onProgress(loaded) {
      wasmLoaded = Math.min(engineBytes, loaded);
      updateProgress();
    },
    onExit() { fail("The game has closed."); }
  });
  updateProgress();
  const files = Promise.all(packParts.map(async part => {
    const bytes = await readPart(part);
    packLoaded += bytes.byteLength;
    updateProgress();
    return bytes;
  }));
  const download = engine.load("godot", engineBytes);
  const [parts] = await Promise.all([files, download, engine.init("godot")]);
  wasmLoaded = engineBytes;
  updateProgress();
  const bytes = await new Blob(parts).arrayBuffer();
  engine.copyToFS(packPath, bytes);
  await engine.start({ args: ["--main-pack", packPath] });
  loading.hidden = true;
  report("ready");
  if (window.parent === window) canvas.focus();
}

play().catch(error => fail(error.message || "The game could not start. Please try again."));

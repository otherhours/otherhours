const cabinet = document.querySelector<HTMLElement>("#cabinet")!;
const cover = document.querySelector<HTMLElement>("#cover")!;
const launch = document.querySelector<HTMLButtonElement>("#launch")!;
const fullscreen = document.querySelector<HTMLButtonElement>("#fullscreen")!;
const status = document.querySelector<HTMLElement>("#load-status")!;
const meter = document.querySelector<HTMLProgressElement>("#load-progress")!;
const cancel = document.querySelector<HTMLButtonElement>("#cancel-load")!;
const sessionStatus = document.querySelector<HTMLElement>("#session-status")!;
let frame: HTMLIFrameElement | null = null;
let timeout: number | undefined;

function waitForProgress(candidate: HTMLIFrameElement) {
  window.clearTimeout(timeout);
  timeout = window.setTimeout(() => {
    if (candidate === frame && candidate.inert) showError("Loading stalled. Please try again.");
  }, 90_000);
}

function stopWaiting() {
  window.clearTimeout(timeout);
  timeout = undefined;
  cancel.hidden = true;
}

function showError(message: string) {
  stopWaiting();
  document.body.classList.remove("in-session");
  sessionStatus.textContent = "";
  frame?.remove();
  frame = null;
  cover.hidden = false;
  fullscreen.hidden = true;
  status.textContent = message;
  meter.hidden = true;
  launch.textContent = "Try again";
  launch.disabled = false;
  launch.focus({ preventScroll: true });
}

function revealGame() {
  if (!frame?.inert) return;
  stopWaiting();
  cover.hidden = true;
  frame.inert = false;
  fullscreen.hidden = !document.fullscreenEnabled;
  frame.contentDocument?.querySelector("canvas")?.focus({ preventScroll: true });
}

function start() {
  if (frame) return;
  document.body.classList.add("in-session");
  launch.disabled = true;
  launch.textContent = "Loading · 0%";
  status.textContent = "Downloading Marshward…";
  meter.value = 0;
  meter.hidden = false;
  cancel.hidden = false;
  const candidate = document.createElement("iframe");
  frame = candidate;
  frame.title = "Play Marshward — The Standing Keep";
  frame.src = "/standing-keep/play.html?ui=3";
  frame.allow = "autoplay; fullscreen";
  frame.allowFullscreen = true;
  frame.inert = true;
  frame.addEventListener("load", () => {
    // Keep the earlier player usable if a cached release shell is returned.
    if (candidate === frame && candidate.contentDocument?.querySelector('script[src="play-v2.js"]')) revealGame();
  }, { once: true });
  frame.addEventListener("error", () => {
    if (candidate === frame && candidate.inert) showError("The player could not load.");
  }, { once: true });
  waitForProgress(candidate);
  cabinet.prepend(frame);
}

window.addEventListener("message", event => {
  if (!frame || event.source !== frame.contentWindow || event.origin !== location.origin) return;
  const data = event.data;
  if (data?.player !== "marshward") return;
  if (data.state === "ready") {
    revealGame();
  } else if (data.state === "error") {
    showError(data.message || "Marshward could not start.");
  } else if (data.state === "progress" && frame.inert && Number.isFinite(data.percent) &&
      data.percent > meter.value && data.percent <= 100) {
    waitForProgress(frame);
    meter.value = data.percent;
    launch.textContent = data.percent === 100 ? "Opening the war table…" : `Loading · ${data.percent}%`;
    if (data.percent === 100) status.textContent = "Opening the war table…";
  }
});

launch.hidden = false;
launch.addEventListener("click", start);
cancel.addEventListener("click", () => {
  if (frame?.inert) showError("Loading canceled.");
});
window.addEventListener("pagehide", () => {
  if (frame?.inert) showError("Loading interrupted.");
});
fullscreen.addEventListener("click", async () => {
  const candidate = frame;
  if (!candidate || candidate.inert) return;
  sessionStatus.textContent = "";
  try {
    await cabinet.requestFullscreen();
    if (candidate === frame) candidate.contentDocument?.querySelector("canvas")?.focus({ preventScroll: true });
  } catch {
    if (candidate === frame) sessionStatus.textContent = "Full screen is unavailable in this browser.";
  }
});

if (new URLSearchParams(location.search).get("play") === "1") start();

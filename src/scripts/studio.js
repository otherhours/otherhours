import { panels, projects } from "../data/projects.js";

const dialog = document.querySelector("#panel");
const title = document.querySelector("#panel-title");
const output = document.querySelector("#output");
const action = document.querySelector("#action");
const sourceLink = document.querySelector("#source-link");
const advance = document.querySelector("#advance");
const timed = document.querySelector("#timed");
const lucky = document.querySelector("#lucky");
const demoLink = document.querySelector("#demo-link");
const steps = [
  "Movement beyond the reeds…",
  "The scout reaches the footbridge…",
  "Footsteps on the causeway…",
  "At the gate. Ring the bell!",
];
let current, roundTimer, page, watchStep;
let deck = [];

function preparePanel(id) {
  clearInterval(roundTimer);
  current = panels[id];
  page = 0;
  watchStep = -1;
  document.querySelector("#category").textContent = current.category;
  title.textContent = current.dialogTitle || current.title;
  document.querySelector("#description").textContent = current.description;
  document.querySelector("#pace-control").hidden = id !== "marshward";
  timed.checked = false;
  timed.disabled = false;
  advance.hidden = true;
  output.textContent = current.items[0];
  action.textContent = current.button;
  sourceLink.hidden = !current.sourceUrl;
  if (current.sourceUrl) sourceLink.href = current.sourceUrl;
  else sourceLink.removeAttribute("href");
  demoLink.hidden = !current.demoUrl;
  if (current.demoUrl) demoLink.href = current.demoUrl;
  else demoLink.removeAttribute("href");
}
function finishWatch(message) {
  clearInterval(roundTimer);
  watchStep = -1;
  timed.disabled = false;
  action.textContent = "Take another watch";
  if (document.activeElement === advance) action.focus();
  advance.hidden = true;
  output.textContent = message;
}
function nextStep() {
  watchStep++;
  if (watchStep >= steps.length) {
    finishWatch("The scout slipped inside. A fresh watch starts at dusk.");
    return;
  }
  output.textContent = steps[watchStep];
}
advance.addEventListener("click", nextStep);
action.addEventListener("click", () => {
  if (current !== panels.marshward) {
    page = (page + 1) % current.items.length;
    output.textContent = current.items[page];
  } else if (watchStep >= 0) {
    finishWatch(
      watchStep === steps.length - 1
        ? "The keep holds. The scout turns back into the reeds."
        : "Too soon! The scout waits out the alarm in the reeds.",
    );
  } else {
    timed.disabled = true;
    advance.hidden = timed.checked;
    action.textContent = "Ring the bell";
    nextStep();
    if (timed.checked) roundTimer = setInterval(nextStep, 1300);
  }
});
dialog.addEventListener("close", () => {
  if (!dialog.open) clearInterval(roundTimer);
});

if (typeof dialog.showModal === "function" && customElements.get("primer-dialog")) {
  // Primer opens the direct trigger on click. Populate the shared panel first.
  lucky.addEventListener("click", () => {
    if (!deck.length) {
      deck = projects.filter(project => !project.url).map(project => project.id);
    }
    const [draw] = crypto.getRandomValues(new Uint32Array(1));
    const [id] = deck.splice(Math.floor((draw / 2 ** 32) * deck.length), 1);
    preparePanel(id);
  }, { capture: true });
  lucky.hidden = false;

  // Secondary openers are real URLs. Keep modified clicks and native navigation.
  for (const link of document.querySelectorAll("[data-panel]")) {
    link.hidden = false;
    link.setAttribute("aria-haspopup", "dialog");
    link.addEventListener("click", (event) => {
      if (event.defaultPrevented || event.ctrlKey || event.metaKey || event.altKey || event.shiftKey)
        return;
      event.preventDefault();
      preparePanel(link.dataset.panel);
      link.focus({ preventScroll: true });
      dialog.showModal();
    });
  }
}

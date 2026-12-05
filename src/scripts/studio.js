import { panels, projects } from "../data/projects.js";

const dialog = document.querySelector("#panel");
const title = document.querySelector("#panel-title");
const output = document.querySelector("#output");
const action = document.querySelector("#action");
const sourceLink = document.querySelector("#source-link");
const advance = document.querySelector("#advance");
const timed = document.querySelector("#timed");
const lucky = document.querySelector("#lucky");
const close = document.querySelector("#close");
const steps = [
  "Movement beyond the reeds…",
  "The scout reaches the footbridge…",
  "Footsteps on the causeway…",
  "At the gate. Ring the bell!",
];
let opener, current, roundTimer, page, watchStep;
let deck = [];

function openPanel(id, control) {
  current = panels[id];
  opener = control;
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
  dialog.showModal();
  title.focus();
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
close.addEventListener("click", () => dialog.close());
dialog.addEventListener("click", (event) => {
  if (event.target === dialog) dialog.close();
});
dialog.addEventListener("close", () => {
  clearInterval(roundTimer);
  opener?.focus();
});
dialog.addEventListener("keydown", (event) => {
  if (event.key !== "Tab") return;
  const last = advance.hidden ? action : advance;
  if (event.shiftKey && document.activeElement === close) {
    event.preventDefault();
    last.focus();
  } else if (!event.shiftKey && document.activeElement === last) {
    event.preventDefault();
    close.focus();
  }
});
if (typeof dialog.showModal === "function") {
  for (const link of document.querySelectorAll("[data-panel]")) {
    link.hidden = false;
    link.setAttribute("aria-haspopup", "dialog");
    link.addEventListener("click", (event) => {
      if (event.ctrlKey || event.metaKey || event.altKey || event.shiftKey)
        return;
      event.preventDefault();
      openPanel(link.dataset.panel, link);
    });
  }
  lucky.hidden = false;
  lucky.addEventListener("click", () => {
    if (!deck.length) deck = projects.filter((project) => !project.url).map((project) => project.id);
    const [id] = deck.splice(Math.floor(Math.random() * deck.length), 1);
    openPanel(id, lucky);
  });
}
const time = document.querySelector("#time");
const arrival = new Date();
time.dateTime = arrival.toISOString();
time.textContent = new Intl.DateTimeFormat("en-US", {
  timeZone: "America/New_York",
  hour: "2-digit",
  minute: "2-digit",
  hour12: true,
}).format(arrival);
time.parentElement.hidden = false;

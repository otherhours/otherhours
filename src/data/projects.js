export const panels = {
  studio: {
    category: "Studio info",
    title: "Inside otherhours.",
    description:
      "Otherhours is the name Hugo puts on the little things he builds after work. The entire org chart fits in one chair.",
    button: "Turn over the studio card",
    items: [
      "Hugo\nDeveloper, playtester, and the person who forgot to update the README.",
      "Office hours\nSomewhere between dinner and “I should probably go to bed.”",
    ],
  },
  daymark: {
    category: "Workbench / news reader",
    title: "Daymark",
    description:
      "A personal news desk built around the pleasure of browsing a daily edition. Here’s a pocket version with headlines from the fictional studio paper.",
    button: "Turn the page",
    items: [
      "OTHERHOURS GAZETTE · FRONT PAGE\nLocal developer opens one more tab. Structural engineers called in.",
      "OTHERHOURS GAZETTE · CULTURE\nUnfinished side project enjoys quiet life as a desktop icon.",
      "OTHERHOURS GAZETTE · WEATHER\nCloud coverage increases after free-tier migration.",
    ],
  },
  marshward: {
    category: "Workbench / game",
    title: "Marshward",
    description:
      "A tower defense experiment about holding a little piece of marshland. Try a pocket-sized shift at the watchtower. Wait for the scout, then ring the bell at the gate. Take each turn at your own pace, or switch on the clock before you start.",
    button: "Start watch",
    items: ["The gate is quiet. The bell is yours."],
  },
  fable: {
    category: "Workbench / retired project",
    title: "Fable",
    description:
      "An experiment in bringing notes and tasks into one calm workspace. Fable is retired, but a few notes from building it are still pinned up.",
    button: "Flip the note",
    items: [
      "A note from the build\nA notebook can be beautiful and still sit empty.",
      "A note from the build\nWhen you own the notebook, every writing session can turn into a redesign.",
      "A note from the build\nSometimes the best feature to ship is a stopping point.",
    ],
  },
};

export const projects = [
  { id: "daymark", color: "day", caption: "A personal news desk" },
  { id: "marshward", color: "marsh", caption: "A tower defense experiment" },
  { id: "fable", color: "fable", caption: "A notebook from the archive" },
];

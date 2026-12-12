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
  openband: {
    category: "Workbench / news reader",
    title: "Openband",
    sourceUrl: "https://gitlab.com/otherhours/openband",
    description:
      "Openband puts your news and videos in one daily edition. Compare coverage, read a story, or watch a new upload. Sample headlines come from the fictional Otherhours Gazette.",
    demoUrl: "https://openband.pages.dev/app?demo=1",
    button: "Next headline",
    items: [
      "OTHERHOURS GAZETTE · FRONT PAGE\nLocal developer opens one more tab. Structural engineers called in.",
      "OTHERHOURS GAZETTE · CULTURE\nUnfinished side project enjoys quiet life as a desktop icon.",
      "OTHERHOURS GAZETTE · WEATHER\nCloud coverage increases after free-tier migration.",
    ],
  },
  marshward: {
    category: "Workbench / game",
    title: "Marshward",
    dialogTitle: "Watchtower bell",
    description:
      "Wait for the scout to reach the gate, then ring the bell. Take your turns at your own pace or play against the clock.",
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
  { id: "openband", kind: "App", caption: "A daily edition of your news and videos." },
  { id: "marshward", kind: "Game", caption: "A tower defense deckbuilder for the browser." },
  {
    id: "primer",
    title: "Primer",
    kind: "Design system",
    caption: "The building blocks behind Otherhours.",
    url: "https://otherhours.gitlab.io/primer/",
  },
];

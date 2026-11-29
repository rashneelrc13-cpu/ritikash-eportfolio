/*
  content.js
  ----------
  All of the words on the site live in this file, so you can edit text
  without touching the layout code.

  HOW TO ADD PHOTOS, VIDEOS AND INSTAGRAM POSTS TO A PROJECT
  ----------------------------------------------------------
  Each project has two optional image fields and a "media" list.

  cover:  a photo that replaces the generated artwork on the card and at
          the top of the project view. Leave as "" to keep the artwork.

  media:  items shown inside the project view, in order. Supported types:

    { type: "image",     src: "tandra-stage.jpg", caption: "Optional caption" }
    { type: "youtube",   id: "dQw4w9WgXcQ",       caption: "Optional caption" }
    { type: "vimeo",     id: "76979871",          caption: "Optional caption" }
    { type: "video",     src: "clip.mp4",         caption: "Optional caption" }
    { type: "instagram", url: "https://www.instagram.com/p/XXXXXXXXX/" }

  Image and video files can sit in the repository root next to index.html
  (no folder needed), e.g. src: "tandra-stage.jpg". Full web addresses
  starting with https:// also work.
*/

window.SITE = {
  name: "Ritikash Chand",
  location: "Fiji",

  intro:
    "I work across digital media, communications and interactive data projects. " +
    "Most of it is made in Fiji, for people and organisations here and around the Pacific.",

  about: [
    "I have always moved between two kinds of work. One is technical: an IT internship at ATS Fiji gave me a proper grounding, and I still enjoy the part of a project where something has to actually work. The other is about people, and getting them to stop and pay attention to something that matters.",
    "Since 2022 I have managed Tandra Dance Fiji and looked after its digital media. Alongside that I have worked on communications with PISFCC and YUMI Rise Collective. In 2026 I built The Rhythm That Guided Us, an interactive piece about Nadi's rainfall record, which won its category in the Pacific DataViz Challenge.",
    "Most of what I make is for audiences close to home. I try to give local stories the same care and finish they would get anywhere else, and I am usually happiest when a project asks me to write, design and build at the same time."
  ],

  contact: {
    email: "rashneelrc13@gmail.com",
    phone: "+679 929 5072",
    note: "If you are working on something in Fiji or the Pacific and think I could help, I would be glad to hear about it."
  },

  // Filter buttons. "key" must match the categories used in projects below.
  filters: [
    { key: "all", label: "All Work" },
    { key: "creative", label: "Creative" },
    { key: "communications", label: "Communications" },
    { key: "technology", label: "Technology" }
  ],

  projects: [
    {
      id: "tandra",
      title: "Tandra Dance Fiji",
      art: "tandra",
      categories: ["creative", "communications"],
      role: "Manager and Digital Media Lead",
      year: "2022 to present",
      summary: "Running a dance company and everything it shows the public.",
      body: [
        "I manage the day to day running of Tandra Dance Fiji and lead its digital media. That covers photography and video at rehearsals and shows, the company's social channels, and the promotion around performances and classes.",
        "Working inside the company, rather than coming in for a single job, means the visual side grows with the dancers. Over time the aim has been a consistent look that feels like Tandra, whether someone finds us on Instagram or on a poster in town."
      ],
      link: null,
      cover: "",
      media: []
    },
    {
      id: "pisfcc",
      title: "Pacific Islands Students Fighting Climate Change",
      shortTitle: "PISFCC",
      art: "pisfcc",
      categories: ["communications"],
      role: "Communications",
      year: "",
      summary: "Communications for a Pacific youth climate network.",
      body: [
        "PISFCC began in 2019 with a group of law students at the University of the South Pacific and grew into the youth network behind the push for an International Court of Justice advisory opinion on climate change.",
        "My work with them is on the communications side: content for campaigns, social posts and visual material that helps a serious legal and political effort reach young people across the region."
      ],
      link: null,
      cover: "",
      media: []
    },
    {
      id: "yumi",
      title: "YUMI Rise Collective",
      art: "yumi",
      categories: ["communications", "creative"],
      role: "Communications and creative",
      year: "",
      summary: "Communications and creative work for a Pacific collective.",
      body: [
        "With YUMI Rise Collective I work on communications and creative material, shaping how the collective presents its work and its people online.",
        "Details, photographs and posts from this work will be added here."
      ],
      link: null,
      cover: "",
      media: []
    },
    {
      id: "dataviz",
      title: "Pacific DataViz Challenge",
      art: "dataviz",
      categories: ["technology", "creative"],
      role: "Research, design and development",
      year: "2026",
      summary: "The Rhythm That Guided Us. Winner, Interactive, Pacific Youth.",
      body: [
        "The Rhythm That Guided Us is an interactive story about rain in Fiji. It is built on Nadi Airport's daily rainfall record from 1980 to 2024 and Fiji's national rainfall anomaly series, using measured data only, with nothing interpolated or estimated.",
        "Nadi sits in the Western Division, where sugarcane farming depends on knowing when the wet and dry seasons will come. The piece looks at how that rhythm has become harder to rely on, rather than simply drier.",
        "I built it on my own over about two weeks with plain HTML, CSS and JavaScript. It won the Interactive, Pacific Youth category of the 2026 Pacific DataViz Challenge."
      ],
      link: {
        label: "View the project",
        url: "https://rashneelrc13-cpu.github.io/pacificdataviz2026/"
      },
      cover: "",
      media: []
    },
    {
      id: "personal",
      title: "Personal Projects",
      art: "personal",
      categories: ["technology", "creative"],
      role: "Independent",
      year: "Ongoing",
      summary: "Smaller things I make to test an idea.",
      body: [
        "Not everything starts with a brief. These are the experiments I make in between: small web builds, design studies and visual ideas I want to see working before I decide whether they go anywhere.",
        "This site is one of them. It is written by hand in plain HTML, CSS and JavaScript so I can keep editing it myself."
      ],
      link: null,
      cover: "",
      media: []
    }
  ]
};

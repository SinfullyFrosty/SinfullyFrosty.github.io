/*
  ─────────────────────────────────────────────────────────────
  EDIT THIS FILE. Everything on the site comes from here.
  You never need to touch index.html, styles.css or main.js.

  Media options (used by featured projects and the tech section):
    { type: "youtube", src: "VIDEO_ID" }          // the part after watch?v=
    { type: "video",   src: "assets/clip.mp4", poster: "assets/clip.jpg", autoplay: true }
    { type: "image",   src: "assets/shot.png", alt: "What the image shows" }
    null                                          // shows a placeholder box

  Leave a field as "" or [] to hide it.
  ─────────────────────────────────────────────────────────────
*/

window.PORTFOLIO = {
  name: "Austin",
  handle: "SinfullyFrosty",
  role: "Roblox systems programmer",
  tagline:
    "I build the systems underneath Roblox games: data, networking, economies, UI architecture, and the tooling that keeps a team shipping.",

  // Shows a green dot + this text in the hero. Set available: false to hide.
  available: true,
  availabilityText: "Open to commissions and long-term roles",

  links: {
    github: "https://github.com/SinfullyFrosty",
    roblox: "",      // https://www.roblox.com/users/YOUR_ID/profile
    talentHub: "",   // your Talent Hub profile URL
    devforum: "",    // https://devforum.roblox.com/u/YOUR_NAME
    twitter: "",     // https://x.com/YOUR_NAME
    discord: "",     // your Discord username, e.g. "sinfullyfrosty"
    email: "",       // you@example.com
  },

  // ── Every game you've worked on. Shown at the top of the page. ──
  // thumbnail: put a 16:9 image in /assets and reference it here.
  // Leave thumbnail "" and the tile shows the game's initials instead.
  games: [
    { name: "Game One",   role: "Lead programmer", url: "https://www.roblox.com/games/0", thumbnail: "" },
    { name: "Game Two",   role: "Sole programmer", url: "https://www.roblox.com/games/0", thumbnail: "" },
    { name: "Game Three", role: "Systems programmer", url: "https://www.roblox.com/games/0", thumbnail: "" },
    { name: "Game Four",  role: "Contract: data & economy", url: "https://www.roblox.com/games/0", thumbnail: "" },
    { name: "Game Five",  role: "Contract: UI systems", url: "", thumbnail: "" },
  ],

  about: {
    photo: "", // optional: "assets/me.png"
    paragraphs: [
      "I'm Austin, a Roblox programmer. I like the parts of a game players never see but always feel: saving that never loses progress, servers that don't fall over, and economies that hold up after the first week.",
      "I work like a software team, not a solo Studio session. My projects live in Git, sync through Rojo, and get written in VS Code with typed Luau, so they're easy to review, hand off and maintain.",
      "Outside Roblox I've done reverse engineering, 3D pipelines in Blender and Unity, and some web and systems work. That background is why I'm comfortable digging into problems other people route around.",
    ],
    stack: [
      { group: "Language", items: ["Luau (strict typing)"] },
      { group: "Workflow", items: ["Rojo", "Rokit", "Git / GitHub", "VS Code"] },
      { group: "UI", items: ["Fusion"] },
      { group: "Frameworks", items: ["Knit", "Fabric", "Tether"] },
      { group: "Also", items: ["Blender", "Unity", "Node.js", "Reverse engineering"] },
    ],
  },

  // ── Your 3 star projects. Add or remove entries freely. ──
  featured: [
    {
      title: "Game One",
      role: "Lead programmer, 2-person team",
      summary:
        "One or two sentences on what the game is and who plays it. Keep it plain: genre, hook, current status.",
      media: null,
      built: [
        "Server-authoritative economy with transaction logging",
        "Session-locked player data with migration between save versions",
        "Fusion UI architecture shared across 30+ screens",
        "Analytics events feeding retention and monetization funnels",
      ],
      hardPart:
        "The one problem worth reading about. What broke or didn't scale, what you tried, what you shipped, and what it changed. One short paragraph beats a list of buzzwords.",
      stats: [
        { value: "0M+", label: "visits" },
        { value: "0k", label: "peak CCU" },
        { value: "0%", label: "D1 retention" },
      ],
      stack: ["Luau", "Rojo", "Fusion", "Knit"],
      links: [
        { label: "Play on Roblox", url: "https://www.roblox.com/games/0" },
      ],
    },
    {
      title: "Game Two",
      role: "Sole programmer",
      summary:
        "What the game is, in one or two sentences. If it isn't released yet, say so here.",
      media: null,
      built: [
        "System you built",
        "System you built",
        "System you built",
      ],
      hardPart:
        "The hardest technical problem on this project and how you solved it.",
      stats: [],
      stack: ["Luau", "Rojo"],
      links: [],
    },
    {
      title: "Game Three",
      role: "Systems programmer",
      summary:
        "What the game is, in one or two sentences.",
      media: null,
      built: [
        "System you built",
        "System you built",
        "System you built",
      ],
      hardPart:
        "The hardest technical problem on this project and how you solved it.",
      stats: [],
      stack: ["Luau"],
      links: [],
    },
  ],

  // ── Your code tech. Set to null to hide the section. ──
  tech: {
    title: "Your tech's name",
    summary:
      "What it does and why it exists, in two sentences. Who would use it and what it replaces.",
    media: null,
    howItWorks: [
      "Step or component one: what it does and why it's built that way.",
      "Step or component two.",
      "Step or component three.",
    ],
    stats: [
      { value: "0.0 ms", label: "server frame time" },
      { value: "0k", label: "objects handled" },
    ],
    code: {
      caption: "A core module, trimmed for reading",
      source: `--!strict
-- Replace this with a real excerpt from your tech.

local Signal = require(script.Parent.Signal)

export type Pool<T> = {
	acquire: (self: Pool<T>) -> T,
	release: (self: Pool<T>, item: T) -> (),
	Released: Signal.Signal<T>,
}

local Pool = {}
Pool.__index = Pool

function Pool.new<T>(create: () -> T, size: number): Pool<T>
	local self = setmetatable({ _free = table.create(size), _create = create }, Pool)
	for i = 1, size do
		self._free[i] = create()
	end
	self.Released = Signal.new()
	return (self :: any) :: Pool<T>
end

function Pool:acquire()
	return table.remove(self._free) or self._create()
end

function Pool:release(item)
	table.insert(self._free, item)
	self.Released:Fire(item)
end

return Pool`,
    },
    links: [
      { label: "View source on GitHub", url: "https://github.com/SinfullyFrosty" },
    ],
  },
};

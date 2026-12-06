/*
  ─────────────────────────────────────────────────────────────
  EDIT THIS FILE. Everything on the site comes from here.
  You never need to touch index.html, styles.css or main.js.

  Media options (used by featured projects and the tech section):
    { type: "youtube", src: "VIDEO_ID" }          // the part after watch?v=
    { type: "video",   src: "assets/clip.mp4", poster: "assets/clip.jpg", autoplay: true }
    { type: "image",   src: "assets/shot.png", alt: "What the image shows" }
    null                                          // shows a placeholder box

  For several clips in a side-scrolling strip, use a list. "caption" is optional:
    media: [
      { type: "video", src: "assets/killfeed.mp4", caption: "Killfeed" },
      { type: "video", src: "assets/settings.mp4", caption: "Settings menu" },
    ]

  Leave a field as "" or [] to hide it.
  ─────────────────────────────────────────────────────────────
*/

window.PORTFOLIO = {
  name: "Austin",
  handle: "SinfullyFrosty",
  role: "Roblox Full Stack Programmer",
  tagline:
    "I'm a Roblox programmer who works on the core systems of a game: player data, server logic, economies, and UI. I write strict-typed Luau in VS Code with Rojo and Git, so my code is easy to review, maintain, and hand off to a team.",

  // Shows a green dot + this text in the hero. Set available: false to hide.
  available: true,
  availabilityText: "Open to long-term roles",

  links: {
    github: "https://github.com/SinfullyFrosty",
    roblox: "https://www.roblox.com/users/50738622/profile",      // https://www.roblox.com/users/YOUR_ID/profile
    talentHub: "",   // your Talent Hub profile URL
    devforum: "",    // https://devforum.roblox.com/u/YOUR_NAME
    twitter: "https://x.com/SinfullyFrosty",     // https://x.com/YOUR_NAME
    discord: "SinfullyFrosty",     // your Discord username, e.g. "sinfullyfrosty"
    email: "ImSinfullyFrosty@gmail.com",       // you@example.com
  },

  // ── Every game you've worked on. Shown at the top of the page. ──
  // thumbnail: put a 16:9 image in /assets and reference it here.
  // Leave thumbnail "" and the tile shows the game's initials instead.
  games: [
    { name: "My Hospital",   role: "Sole programmer", url: "https://www.roblox.com/games/16883133081/My-Hospital", thumbnail: "assets/myHospital.webp" },
    { name: "Beauty Salon Tycoon", role: "Sole programmer", url: "https://www.roblox.com/games/104341919660475/Beauty-Salon-Tycoon", thumbnail: "assets/beautySalon.webp" },
    { name: "Anime League",   role: "UI programmer", url: "https://www.roblox.com/games/83211034158887/Anime-League", thumbnail: "assets/animeLeague.webp" },
    { name: "RB Battles Minigames", role: "3D Artist", url: "https://www.roblox.com/games/5036207802/RB-Battles-Minigames", thumbnail: "assets/rbBattles.webp" },
    { name: "My Airport Tycoon",  role: "Sole programmer", url: "https://www.roblox.com/games/121976225596856/My-Airport-Tycoon", thumbnail: "assets/myAirport.webp" },
    { name: "Wyverns Crest RP",  role: "Sole programmer", url: "https://www.roblox.com/games/11106716043/Wyverns-Crest-RP", thumbnail: "assets/wyvernsCrest.webp" },
  ],

  about: {
    photo: "", // optional: "assets/me.png"
    paragraphs: [
      "My name is Austin and I am a Roblox scripter with 5 years of professional experience both as a studio team member and solo developer. I'm a full-stack dev: client + server gameplay code, player data + economies, Fusion UI, as well as the external parts like Node. js backend, web dashboard and custom Studio tools. I am capable of delivering a feature end-to-end from server to screen.",
      "My background is actually on the art side; I was a 3D modeller on RB Battles which won the Best Live Event award at the 8th Annual Bloxy Awards, and I've worked on UI building as well. This means I know the whole pipeline, not just the end of it where the code is written. If a model, rig, or UI asset comes through half baked I will just fix it rather than pass it back up the chain and wait. On the code side I work like a software team: my projects live in Git, sync through Rojo, and get written in typed Luau, so they're easy to review, hand off, and maintain.",
      "At present I am a junior studying for a Computer Science Bachelor's degree at Saginaw Valley State University. The classes, which are focused around data structures, algorithms, and systems, have a direct impact on my game projects: I choose the right data structure for my systems rather than the easiest, most expedient one, and I consider performance before it becomes a problem.",
    ],
    stack: [
      { group: "Language", items: ["Luau (strict typing)"] },
      { group: "Workflow", items: ["Rojo", "Rokit", "Git / GitHub", "VS Code"] },
      { group: "UI", items: ["Fusion"] },
      { group: "Frameworks", items: ["Knit", "Custom Network"] },
      { group: "Also", items: ["Blender", "Unity"] },
    ],
  },

  // ── Your 3 star projects. Add or remove entries freely. ──
  featured: [
    {
      title: "My Hospital!",
      role: "Sole Programmer",
      summary:
        "A hospital tycoon game where the patients represent the economy. Create rooms like an exam room, a dental office or an operation theatre to attract patients whose ailments correspond to the rooms you build. You need to complete a brief minigame related to their ailment to treat the patients.",
      media: [
        { type: "video", src: "assets/myHospitalMinigames.mp4", caption: "Minigames" },
        { type: "video", src: "assets/myHospitalCustomerNavigation.mp4", caption: "Customer Navigation" },
      ],
      built: [
        "Patient spawning driven by the rooms a player owns. Each patient gets an issue themed to a room and the minigame that goes with it",
        "The full patient lifecycle: picking an issue, deciding whether to sit or walk to a seat, waiting in the queue for a free room, becoming interactable for the player, paying out, and leaving",
        "A separate minigame for each issue type, and healed patients can swap to a new look",
        "A reusable tycoon framework that also runs Beauty Salon Tycoon and My Airport, so new games ship on the same core code",
        "Mobile-first performance: patient visuals, minigames, and special animations all run on the client",
      ],
      hardPart:
        "Designed to be open-ended. Every game built on it requires its own content, and often a future project requires a feature the original never had. It's structured so that additional features can be plugged in without modifying the core, and existing ones can be tweaked for different purposes instead of being duplicated and forked, allowing me to release Beauty Salon Tycoon and My Airport on the same code base instead of building a new one for each.",
      stats: [
        { value: "48.1M+", label: "visits" },
        { value: "2.82k", label: "peak CCU" },
        //{ value: "0%", label: "D1 retention" },
        { value: "$12k", label: "peak monthly revenue" },
      ],
      stack: ["Luau", "Rojo", "Fusion", "Knit"],
      links: [
        { label: "Play on Roblox", url: "https://www.roblox.com/games/16883133081/My-Hospital" },
      ],
    },
    {
      title: "F1 Manager Concept",
      role: "Sole programmer",
      summary:
        "You lead a racing team, handling every aspect from driver signings to car developments, facilities construction, and more. Winning podiums in races generate the prize money that keeps your racing team running with the ultimate goal of championship success.",
      media: [
        { type: "video", src: "assets/RacingPReview.mp4", caption: "Race" },
        { type: "video", src: "assets/FullRace.mp4", caption: "Battling" },
        { type: "video", src: "assets/PlugIn.mp4", caption: "Plugin" },
      ],
      built: [
        "Every car and driver has braking, cornering and acceleration stats, determining how they navigate each segment of the circuit, whilst a drivers focus stat modifies those ratings.",
        "Wheel-to-wheel battles: Aggression and Defense stats decide how drivers attack and hold position, so overtakes come out of the simulation instead of being scripted",
        "Track reconstruction from the UV mapping of the track mesh, so that the simulation will always know which way is forward or backwards and left or right even on a self-crossing track, a loop or a corkscrew.",
        "Racing line generation that finds braking and acceleration zones, plus a custom Studio plugin that lets modelers edit and test the line before a track ever reaches me",
        "Additional racing lines created on runtime so cars can run three wide without colliding",
        "Client-server division: race progression and results are computed server-side, while track, car models and graphics are handled on the client. One server can host multiple separate races or a single race with multiple participants.",
        "A model streaming service that serializes (parts, meshes, decals, beams, etc) to JSON, compresses, and streams only when needed, so 20+ tracks don't occupy memory on clients that never visit them.",
      ],
      hardPart:
        "Cars moving without physics. Physics-based driving is expensive and unreliable in Roblox, so I avoided it entirely. A track is just a mesh, and to drive around it you need to know what forward and left mean at every point in the world. You can try to find a position's closest point on the track, but it fails spectacularly if the track crosses itself or loops. I rebuilt all the tracks from their UV maps, where one coordinate always represents along the track, and the other across it. All the track information, the racing line, the brake zones and the three lanes are defined in these coordinates.",
      stats: [],
      stack: ["Luau", "Fusion", "Rojo", "Custom Framework"],
      links: [
        { label: "Play on Roblox", url: "https://www.roblox.com/games/17387688284/F1-Concept" },
      ],
    },
    {
      title: "Anime League",
      role: "UI programmer, studio team",
      summary:
        "I was UI programmer on a high paced hero shooter game, developed by Play! Studios in-house team. In this role I developed front end gameplay features, implementing UIs designed by the UI artists and integrating them with backend systems developed by game play and data programmers.",
      media: [
        { type: "video", src: "assets/trailer_v2.mp4", caption: "Trailer" },
      ],
      built: [
        "Killfeed and killed-by UI, built against data from other team members' combat and stat systems, and updated with them each time kill and stat reporting was reworked",
        "A rebuilt settings menu, replacing an existing version that didn't meet requirements",
        "A keybinding system for settings, documented so anyone on the team could add new keybinds without needing my time",
        "Leaderboards and player stats UI, built with the data side of the team",
        "A full restructure of the game's UI so it adapts to mobile, console, and any screen size, using Roblox's layout and sizing properties instead of resize code",
        "Custom mobile touch handling so players scrolling a menu don't accidentally press buttons"
      ],
      hardPart:
        "Translating the UI artists' static mockups into dynamically-layouting UI. The static UI looked perfect at one resolution and scale, but UI needed to adapt to every possible screen size and resolution, every input device, and every set of variables that player could put into the UI elements. A prime example of this was the killfeed: player names appear on both sides and must be truncated or resized if they're too long to fit in a single row without overlapping, or being clipped. I used Roblox's built-in automatic layout and sizing features, reorganizing the UI hierarchy so that the layout would self-manage, keeping the UI scripts cleaner and decoupling artist changes from code modifications.",
      stats: [],
      stack: ["Luau", "Fusion", "Rojo"],
      links: [
        { label: "Play on Roblox", url: "https://www.roblox.com/games/83211034158887/Anime-League" },
    ],
    },
  ],

  // ── Your code tech. Set to null to hide the section. ──
  tech: {
    title: "Fabric & Tether",
    summary:
      "A typed game framework and networking layer for Roblox, inspired by Knit's Services and Controllers. Fabric runs every service and controller through a fixed, promise-based startup sequence, and Tether gives each service its own network namespace with typed signals, functions, and replicated properties. I built it to get Knit's structure without its weak spots: untyped remotes, load-order bugs, and modules that end up requiring each other.",
    media: { type: "image", src: "assets/FabricApi.png", alt: "Fabric API docs showing CreateService and CreateController" },
    howItWorks: [
      "Services (server) and Controllers (client) register with a name and a class. Registration is generic, so each class keeps its full type and autocomplete instead of collapsing to any.",
      "The lifecycle of a startup has three phases: OnInit which is for non-yielding setup, CreateNetwork where you specify remotes for each service and OnStart where yielding is safe and you can interact with other systems. Init is a promise that yields load time.",
      "No system relies on another system's load order. Any controller or service can wait on another by its name, using a started promise, and the client does not start its controllers until its server declares its services started. This removes all the race conditions and circular requires that a project using Knit accumulates over time.",
      "Every service is allocated a dedicated Tether namespace. Within this namespace the server generates three primitives: RemoteSignal for one-directional event (send to one player, all players, a filtered set, or a list), a RemoteFunction for request and response, and a RemoteProperty for replicated state.",
      "In the case of RemoteProperty, control over the value remains on the server. There is a global value with overrides available on a per-player basis (which clear themselves automatically when that player leaves), and the client includes an OnReady, Observe, and Changed so the UI never accesses a value before it has arrived.",
      "Since server and client receive different types and shapes of handles, trying to call a server-exclusive method on the client side results in a type error instead of a runtime one. Furthermore, each controller and service gets debug console commands with appropriate scope, automatically."
    ],
    stats: [
      { value: "3", label: "startup phases" },
      { value: "3", label: "typed network primitives" },
    ],
    code: {
      caption: "Using it: a service declares its network, a controller consumes it by name",
source: `-- Server: CurrencyService
local CurrencyService = {}

function CurrencyService:CreateNetwork()
	self.Coins = self.Network:CreateProperty("Coins", 0)
	self.Purchase = self.Network:CreateFunction("Purchase")
end

function CurrencyService:OnStart()
	self.Purchase:BindFunction(function(player: Player, itemId: unknown)
		if typeof(itemId) ~= "string" then return false end -- never trust the client
		-- validate, charge, grant
		return true
	end)
end

return Fabric:CreateService({ Name = "CurrencyService", Class = CurrencyService })

-- Client: ShopController
local ShopController = {}

function ShopController:OnStart()
	local currency = Tether.GetNetwork("CurrencyService")

	currency:GetProperty("Coins"):Observe(function(coins: number)
		-- update the coin label
	end)

	local bought = currency:GetFunction("Purchase"):GetAsync("sword_01")
end

return Fabric:CreateController({ Name = "ShopController", Class = ShopController })

-- Boot (both sides)
Fabric:Init():andThen(print):catch(warn)`,
  },
    links: [
      { label: "View source on GitHub", url: "https://github.com/SinfullyFrosty/Fabric" },
      { label: "Read the docs", url: "https://sinfullyfrosty.github.io/Fabric/"}
    ],
  },
};

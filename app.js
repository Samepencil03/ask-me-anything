/* ==========================================================================
   ASK ME ANYTHING (ANTIGRAVITY SEARCH) — APP.JS
   ========================================================================== */

// 1. GLOBAL STATE DEFINITION
const state = {
  theme: 'dark',
  accent: 'blue',
  category: 'all',
  query: '',
  layout: {
    showClock: false,
    showShortcuts: true,
    showGrid: true
  },
  shortcuts: [
    { name: 'GitHub', url: 'https://github.com' },
    { name: 'StackOverflow', url: 'https://stackoverflow.com' },
    { name: 'MDN Web Docs', url: 'https://developer.mozilla.org' },
    { name: 'Wikipedia', url: 'https://wikipedia.org' }
  ]
};

// 2. REALISTIC SEARCH DATABASE
const searchDatabase = [
  // Super Bowl Query
  {
    title: "NFL.com | Official Site of the National Football League",
    url: "https://www.nfl.com",
    path: "nfl.com",
    description: "The official source for NFL news, video highlights, fantasy football, game-day coverage, schedules, stats, scores and Super Bowl tickets.",
    category: "news",
    tags: ["superbowl", "super bowl", "nfl", "football", "sports"]
  },
  {
    title: "Super Bowl - Wikipedia",
    url: "https://en.wikipedia.org/wiki/Super_Bowl",
    path: "en.wikipedia.org > wiki > Super_Bowl",
    description: "The Super Bowl is the annual league championship game of the National Football League (NFL) of the United States. It has served as the final game of every NFL season since 1966.",
    category: "docs",
    tags: ["superbowl", "super bowl", "wikipedia", "history"]
  },
  {
    title: "Super Bowl News, Scores, and Highlights - ESPN",
    url: "https://www.espn.com/nfl/superbowl",
    path: "espn.com > nfl > superbowl",
    description: "Get the latest news, expert analysis, box scores, game recaps, and video highlights for the NFL Super Bowl championship game.",
    category: "news",
    tags: ["superbowl", "super bowl", "espn", "football", "news"]
  },
  {
    title: "Official NFL Channel: Game Highlights & Super Bowl Clips",
    url: "https://www.youtube.com/user/NFL",
    path: "youtube.com > user > NFL",
    description: "Watch official highlights, classic game recaps, player profiles, and spectacular Super Bowl halftime performances directly from the NFL team.",
    category: "videos",
    tags: ["superbowl", "super bowl", "youtube", "highlights", "videos"]
  },

  // React.js Query
  {
    title: "React — A JavaScript library for building user interfaces",
    url: "https://react.dev",
    path: "react.dev",
    description: "Welcome to the official React documentation. Learn about React components, JSX markup, state management, hooks, and single-page rendering architecture.",
    category: "docs",
    tags: ["react", "reactjs", "javascript", "developer", "frontend"]
  },
  {
    title: "GitHub - facebook/react: Declarative UI Library for Web & Native",
    url: "https://github.com/facebook/react",
    path: "github.com > facebook > react",
    description: "A declarative, efficient, and flexible JavaScript library for building user interfaces. Explore the source code, open issues, and join community discussions.",
    category: "docs",
    tags: ["react", "reactjs", "github", "source-code"]
  },
  {
    title: "Newest 'reactjs' Questions - Stack Overflow",
    url: "https://stackoverflow.com/questions/tagged/reactjs",
    path: "stackoverflow.com > questions > tagged > reactjs",
    description: "Browse the latest queries, community answers, bugs, and configuration tips relating to reactjs, hooks, and typescript on Stack Overflow.",
    category: "articles",
    tags: ["react", "reactjs", "stackoverflow", "help"]
  },
  {
    title: "React 19 Release Notes: Actions, Server Components & Hooks",
    url: "https://techcrunch.com/2026/react-19-release-candidate",
    path: "techcrunch.com > tech > react19",
    description: "Meta and the React core team announce the official launch of React 19. Learn how the new React Compiler removes the need for manual memoization.",
    category: "news",
    tags: ["react", "reactjs", "news", "updates"]
  },

  // Apple Design Query
  {
    title: "Human Interface Guidelines - Apple Developer",
    url: "https://developer.apple.com/design/human-interface-guidelines",
    path: "developer.apple.com > design > human-interface-guidelines",
    description: "Access official guidelines, Figma templates, typography sets, and code resources to design apps that integrate beautifully with Apple platforms.",
    category: "docs",
    tags: ["apple design", "apple", "design", "hig", "developer", "ios"]
  },
  {
    title: "Apple Design Awards - Celebrating Innovation and Aesthetics",
    url: "https://developer.apple.com/design/awards",
    path: "developer.apple.com > design > awards",
    description: "Explore the winners of the annual Apple Design Awards. Discover how developers design creative, accessible, and high-fidelity applications.",
    category: "articles",
    tags: ["apple design", "apple", "design", "awards", "ux"]
  },
  {
    title: "A Deep Dive into Apple's Design Philosophy and Typographical Grids",
    url: "https://medium.com/ux-planet/apple-design-philosophy",
    path: "medium.com > ux-planet > apple-design-philosophy",
    description: "An analysis of the core tenets of Apple design: clarity, deference, and depth. Understand how SF Pro typography sets the rhythm for reading experiences.",
    category: "articles",
    tags: ["apple design", "apple", "design", "philosophy", "typography"]
  },

  // Minimalism Query
  {
    title: "Minimalism in Web Design: Principles and Best Practices",
    url: "https://www.smashingmagazine.com/2021/04/minimalism-web-design-principles",
    path: "smashingmagazine.com > design > minimalism-principles",
    description: "Learn why less is more in UI layout. We study spacing, grid systems, high-contrast typographies, and how removing clutter increases conversion rates.",
    category: "articles",
    tags: ["minimalism", "design", "ui", "ux", "whitespace"]
  },
  {
    title: "Minimalism - Wikipedia",
    url: "https://en.wikipedia.org/wiki/Minimalism",
    path: "en.wikipedia.org > wiki > Minimalism",
    description: "Explore the history of minimalism across fine arts, music, architecture, and lifestyle design movements originating in late 20th-century post-WWII cultures.",
    category: "docs",
    tags: ["minimalism", "wikipedia", "art", "history"]
  },
  {
    title: "The Art of Doing Less: Minimalist UI/UX Case Studies",
    url: "https://uxdesign.cc/minimalist-ui-ux-design-principles",
    path: "uxdesign.cc > minimalist-ui-ux-design-principles",
    description: "Detailed case studies examining interfaces that strip away menus, visual borders, and dashboard widgets to build focused user experiences.",
    category: "articles",
    tags: ["minimalism", "design", "ui", "case-studies"]
  },

  // Quantum Query
  {
    title: "What is Quantum Computing? - IBM Quantum",
    url: "https://www.ibm.com/topics/quantum-computing",
    path: "ibm.com > topics > quantum-computing",
    description: "An accessible introduction to quantum physics and computing. Discover qubits, superposition, quantum gates, and current molecular simulations.",
    category: "docs",
    tags: ["quantum", "science", "physics", "computing", "ibm"]
  },
  {
    title: "Quantum computing - Wikipedia",
    url: "https://en.wikipedia.org/wiki/Quantum_computing",
    path: "en.wikipedia.org > wiki > Quantum_computing",
    description: "A comprehensive article documenting quantum qubits, superposition, entanglement, algorithms (Shor's and Grover's), and physical hardware systems.",
    category: "docs",
    tags: ["quantum", "wikipedia", "science", "physics"]
  },
  {
    title: "MIT Physics: Quantum Entanglement Verified at Macroscopic Scale",
    url: "https://news.mit.edu/2026/quantum-computing-breakthrough",
    path: "news.mit.edu > quantum-computing-breakthrough",
    description: "MIT researchers succeed in entangling macroscopic mechanical membranes. The result establishes key methods for scaling error-corrected quantum matrices.",
    category: "news",
    tags: ["quantum", "science", "physics", "news", "mit"]
  }
];

// 3. QUICK FACTS (KNOWLEDGE PANELS) DATABASE
const quickFactsDb = {
  "superbowl": {
    title: "Super Bowl",
    subtitle: "American Football Championship",
    facts: [
      { label: "Sport", value: "American Football" },
      { label: "Organizer", value: "National Football League (NFL)" },
      { label: "First Event", value: "January 15, 1967" },
      { label: "Most Titles", value: "New England Patriots & Pittsburgh Steelers (6)" },
      { label: "Broadcast Partners", value: "CBS, FOX, NBC, ESPN/ABC" }
    ]
  },
  "super bowl": {
    title: "Super Bowl",
    subtitle: "American Football Championship",
    facts: [
      { label: "Sport", value: "American Football" },
      { label: "Organizer", value: "National Football League (NFL)" },
      { label: "First Event", value: "January 15, 1967" },
      { label: "Most Titles", value: "New England Patriots & Pittsburgh Steelers (6)" }
    ]
  },
  "react": {
    title: "React.js",
    subtitle: "JavaScript UI Library",
    facts: [
      { label: "Initial Release", value: "May 29, 2013" },
      { label: "Original Developer", value: "Jordan Walke (Meta)" },
      { label: "Platform", value: "Web, Mobile (React Native)" },
      { label: "Repository", value: "github.com/facebook/react" },
      { label: "License", value: "MIT License" }
    ]
  },
  "reactjs": {
    title: "React.js",
    subtitle: "JavaScript UI Library",
    facts: [
      { label: "Initial Release", value: "May 29, 2013" },
      { label: "Original Developer", value: "Jordan Walke (Meta)" },
      { label: "License", value: "MIT License" }
    ]
  },
  "apple design": {
    title: "Apple Design System",
    subtitle: "Human Interface Guidelines",
    facts: [
      { label: "Key Typography", value: "SF Pro, SF Compact, New York" },
      { label: "Philosophy Core", value: "Clarity, Deference, Depth" },
      { label: "Standard Grid", value: "8pt Grid System" },
      { label: "Target OS", value: "iOS, macOS, watchOS, visionOS" }
    ]
  },
  "minimalism": {
    title: "Minimalism",
    subtitle: "Visual Art & Design Movement",
    facts: [
      { label: "Core Maxim", value: "Less is More" },
      { label: "Key Principles", value: "Whitespace, Clean Grids, Typography" },
      { label: "Famous Pioneers", value: "Donald Judd, Mies van der Rohe" },
      { label: "Origin Era", value: "Post-WWII Western Art (1960s)" }
    ]
  },
  "quantum": {
    title: "Quantum Computing",
    subtitle: "Computational Physics",
    facts: [
      { label: "Basic Units", value: "Qubits (Quantum Bits)" },
      { label: "Key Principles", value: "Superposition & Entanglement" },
      { label: "Algorithms", value: "Shor's Factorization, Grover's Search" },
      { label: "Major Developers", value: "IBM, Google Quantum AI, Rigetti" }
    ]
  }
};

// 4. RELATED SEARCHES DATABASE
const relatedSearchesDb = {
  "superbowl": ["super bowl teams", "super bowl history", "super bowl schedule", "nfl playoffs schedule"],
  "super bowl": ["super bowl teams", "super bowl history", "super bowl schedule", "nfl playoffs schedule"],
  "react": ["react 19 release date", "react hooks guide", "create react app typescript", "nextjs framework docs"],
  "reactjs": ["react 19 release date", "react hooks guide", "create react app typescript", "nextjs framework docs"],
  "apple design": ["apple hig documentation", "sf pro font download", "ios 18 figma ui kit", "apple design awards winners"],
  "minimalism": ["minimalist web design layouts", "whitespace in ui design", "minimalist style aesthetics", "less is more definition"],
  "quantum": ["quantum entanglement explained", "qubits superposition basics", "ibm quantum computer login", "quantum physics theories"]
};

// Autocomplete suggestions
const autocompleteKeywords = [
  "superbowl teams and history",
  "superbowl schedule next game",
  "react documentation guide",
  "react 19 new features",
  "apple human interface guidelines",
  "apple design philosophy",
  "minimalism in typography grids",
  "quantum computing qubits basics",
  "quantum entanglement verified",
  "antigravity web design"
];

// 5. INITIALIZATION & SETUP
document.addEventListener("DOMContentLoaded", () => {
  loadPreferences();
  setupEventListeners();
  handleUrlRouting();
  startClockService();
  lucide.createIcons();
});

// Watch URL Hash Changes
window.addEventListener("hashchange", handleUrlRouting);

function loadPreferences() {
  // Theme
  state.theme = localStorage.getItem("ama-theme") || "dark";
  document.documentElement.setAttribute("data-theme", state.theme);
  
  // Accent
  state.accent = localStorage.getItem("ama-accent") || "blue";
  document.documentElement.setAttribute("data-accent", state.accent);

  // Layout Components
  state.layout.showClock = localStorage.getItem("ama-layout-clock") === "true";
  state.layout.showShortcuts = localStorage.getItem("ama-layout-shortcuts") !== "false";
  state.layout.showGrid = localStorage.getItem("ama-layout-grid") !== "false";

  // Sync inputs / styles
  document.getElementById("toggleClock").checked = state.layout.showClock;
  document.getElementById("toggleShortcuts").checked = state.layout.showShortcuts;
  document.getElementById("toggleGrid").checked = state.layout.showGrid;

  applyLayoutStates();

  // Shortcuts
  const savedShortcuts = localStorage.getItem("ama-shortcuts");
  if (savedShortcuts) {
    state.shortcuts = JSON.parse(savedShortcuts);
  }
  renderShortcuts();
}

function applyLayoutStates() {
  const clockEl = document.getElementById("homeClock");
  clockEl.style.display = state.layout.showClock ? "flex" : "none";

  const shortcutsEl = document.getElementById("shortcutsWrapper");
  shortcutsEl.style.display = state.layout.showShortcuts ? "block" : "none";

  if (state.layout.showGrid) {
    document.body.classList.remove("hide-bg-dots");
  } else {
    document.body.classList.add("hide-bg-dots");
  }
}

// 6. ROUTER & CONTROLLER
function handleUrlRouting() {
  const hash = window.location.hash;
  if (hash.startsWith("#q=")) {
    const params = new URLSearchParams(hash.substring(1));
    const query = params.get("q");
    const category = params.get("category") || "all";

    state.query = query;
    state.category = category;

    // Set search inputs values
    document.getElementById("homeSearchInput").value = query;
    document.getElementById("headerSearchInput").value = query;

    // Toggle clear buttons
    toggleClearBtn(document.getElementById("homeSearchInput"), document.getElementById("homeSearchClear"));
    toggleClearBtn(document.getElementById("headerSearchInput"), document.getElementById("headerSearchClear"));

    // Activate Category tab
    document.querySelectorAll(".tab-btn").forEach(btn => {
      if (btn.getAttribute("data-category") === category) {
        btn.classList.add("active");
      } else {
        btn.classList.remove("active");
      }
    });

    executeSearch(query);
  } else {
    resetToHomepage();
  }
}

function updateUrlHash() {
  if (state.query) {
    window.location.hash = `q=${encodeURIComponent(state.query)}&category=${state.category}`;
  }
}

function triggerSearch(queryText) {
  if (!queryText || !queryText.trim()) return;
  state.query = queryText.trim();
  updateUrlHash();
}

function executeSearch(query) {
  document.body.classList.add("search-active");
  document.getElementById("homeView").style.display = "none";
  document.getElementById("resultsView").style.display = "flex";

  renderResultsList();
  renderQuickFacts();
  renderRelatedSearches();
}

function resetToHomepage() {
  state.query = "";
  window.location.hash = "";
  document.body.classList.remove("search-active");
  document.getElementById("homeView").style.display = "flex";
  document.getElementById("resultsView").style.display = "none";

  document.getElementById("homeSearchInput").value = "";
  document.getElementById("headerSearchInput").value = "";
  toggleClearBtn(document.getElementById("homeSearchInput"), document.getElementById("homeSearchClear"));
  hideSuggestions();
  
  document.getElementById("homeSearchInput").focus();
}

function toggleClearBtn(inputEl, clearBtn) {
  if (inputEl.value.length > 0) {
    clearBtn.style.display = "flex";
  } else {
    clearBtn.style.display = "none";
  }
}

// 7. EVENT LISTENERS SETUP
function setupEventListeners() {
  const homeInput = document.getElementById("homeSearchInput");
  const headerInput = document.getElementById("headerSearchInput");
  const homeClear = document.getElementById("homeSearchClear");
  const headerClear = document.getElementById("headerSearchClear");
  const headerLogo = document.getElementById("headerLogo");

  // Home Input Events
  homeInput.addEventListener("keydown", (e) => {
    if (e.key === "Enter") triggerSearch(homeInput.value);
  });
  homeInput.addEventListener("input", () => {
    toggleClearBtn(homeInput, homeClear);
    showSuggestions(homeInput.value);
  });
  homeClear.addEventListener("click", () => {
    homeInput.value = "";
    toggleClearBtn(homeInput, homeClear);
    hideSuggestions();
    homeInput.focus();
  });

  // Header Input Events
  headerInput.addEventListener("keydown", (e) => {
    if (e.key === "Enter") triggerSearch(headerInput.value);
  });
  headerInput.addEventListener("input", () => {
    toggleClearBtn(headerInput, headerClear);
  });
  headerClear.addEventListener("click", () => {
    headerInput.value = "";
    toggleClearBtn(headerInput, headerClear);
    headerInput.focus();
  });

  // Header Logo click returns to homepage
  headerLogo.addEventListener("click", resetToHomepage);

  // Focus slash trigger
  document.addEventListener("keydown", (e) => {
    if (e.key === "/" && document.activeElement !== homeInput && document.activeElement !== headerInput) {
      e.preventDefault();
      const activeInput = document.body.classList.contains("search-active") ? headerInput : homeInput;
      activeInput.focus();
    }
  });

  // Category Tabs click
  document.querySelectorAll(".tab-btn").forEach(tab => {
    tab.addEventListener("click", () => {
      document.querySelectorAll(".tab-btn").forEach(t => t.classList.remove("active"));
      tab.classList.add("active");
      state.category = tab.getAttribute("data-category");
      updateUrlHash();
      renderResultsList();
    });
  });

  // Preferences side sidebar toggles
  document.getElementById("settingsToggleBtn").addEventListener("click", openPreferences);
  document.getElementById("footerSettingsLink").addEventListener("click", (e) => {
    e.preventDefault();
    openPreferences();
  });
  document.getElementById("closePreferencesBtn").addEventListener("click", closePreferences);

  // Preference Values Toggles
  document.querySelectorAll(".theme-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      setTheme(btn.getAttribute("data-theme-val"));
    });
  });

  document.querySelectorAll(".accent-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      setAccent(btn.getAttribute("data-accent-val"));
    });
  });

  // Layout check toggles
  document.getElementById("toggleClock").addEventListener("change", (e) => {
    state.layout.showClock = e.target.checked;
    localStorage.setItem("ama-layout-clock", state.layout.showClock);
    applyLayoutStates();
  });

  document.getElementById("toggleShortcuts").addEventListener("change", (e) => {
    state.layout.showShortcuts = e.target.checked;
    localStorage.setItem("ama-layout-shortcuts", state.layout.showShortcuts);
    applyLayoutStates();
  });

  document.getElementById("toggleGrid").addEventListener("change", (e) => {
    state.layout.showGrid = e.target.checked;
    localStorage.setItem("ama-layout-grid", state.layout.showGrid);
    applyLayoutStates();
  });

  // Shortcuts Modals Triggers
  document.getElementById("addShortcutBtn").addEventListener("click", openAddShortcutDialog);
  document.getElementById("closeShortcutDialogBtn").addEventListener("click", closeAddShortcutDialog);
  document.getElementById("cancelShortcutBtn").addEventListener("click", closeAddShortcutDialog);
  document.getElementById("shortcutForm").addEventListener("submit", handleAddShortcut);

  // Hide suggestions when clicking outside
  document.addEventListener("click", (e) => {
    if (!e.target.closest(".search-container-wrapper")) {
      hideSuggestions();
    }
  });
}

// 8. SUGGESTIONS LIST CONTROL
function showSuggestions(val) {
  const container = document.getElementById("searchSuggestions");
  if (!val || !val.trim()) {
    container.style.display = "none";
    return;
  }

  const cleanVal = val.toLowerCase().trim();
  const matches = autocompleteKeywords.filter(k => k.includes(cleanVal)).slice(0, 4);

  if (matches.length === 0) {
    container.style.display = "none";
    return;
  }

  container.innerHTML = "";
  matches.forEach(m => {
    const item = document.createElement("div");
    item.className = "suggestion-item";
    
    const icon = document.createElement("i");
    icon.setAttribute("data-lucide", "search");
    
    const textSpan = document.createElement("span");
    const matchIdx = m.indexOf(cleanVal);
    const before = m.substring(0, matchIdx);
    const match = m.substring(matchIdx, matchIdx + cleanVal.length);
    const after = m.substring(matchIdx + cleanVal.length);
    
    textSpan.innerHTML = `${before}<span class="suggestion-keyword">${match}</span>${after}`;
    
    item.appendChild(icon);
    item.appendChild(textSpan);
    
    item.addEventListener("click", () => {
      triggerSearch(m);
      hideSuggestions();
    });

    container.appendChild(item);
  });

  container.style.display = "block";
  lucide.createIcons();
}

function hideSuggestions() {
  document.getElementById("searchSuggestions").style.display = "none";
}

// 9. RENDER RESULTS LIST (WITH FAVICONS & REAL DATA)
function renderResultsList() {
  const container = document.getElementById("resultsList");
  const metaText = document.getElementById("resultsMeta");
  container.innerHTML = "";

  const query = state.query.toLowerCase().trim();
  const category = state.category;

  // Filter local database objects
  let filtered = searchDatabase.filter(item => {
    // filter tab
    if (category !== 'all' && item.category !== category) return false;
    // match tag, title, or body
    const matchesStr = (item.title + " " + item.description + " " + item.tags.join(" ")).toLowerCase();
    return matchesStr.includes(query);
  });

  // Fallback results generator if database returns empty
  if (filtered.length === 0) {
    filtered = generateFallbackResults(state.query, category);
  }

  // Set meta description info
  const time = (0.01 + Math.random() * 0.02).toFixed(3);
  metaText.textContent = `Found ${filtered.length} relevant documents (${time}s)`;

  filtered.forEach(item => {
    const card = document.createElement("article");
    card.className = "result-card";

    // Extract domain for favicon lookup
    const domainMatch = item.url.match(/^(?:https?:\/\/)?(?:www\.)?([^\/]+)/);
    const domain = domainMatch ? domainMatch[1] : 'google.com';
    const faviconUrl = `https://www.google.com/s2/favicons?sz=64&domain=${domain}`;

    const headerRow = document.createElement("div");
    headerRow.className = "result-header-row";

    const faviconSpan = document.createElement("span");
    faviconSpan.className = "result-favicon";
    faviconSpan.innerHTML = `<img src="${faviconUrl}" alt="" onerror="this.src='data:image/svg+xml;utf8,<svg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 24 24%22 fill=%22none%22 stroke=%22currentColor%22 stroke-width=%222%22><circle cx=%2212%22 cy=%2212%22 r=%2210%22/></svg>'">`;

    const path = document.createElement("span");
    path.className = "result-path";
    path.textContent = item.path;

    headerRow.appendChild(faviconSpan);
    headerRow.appendChild(path);

    const title = document.createElement("h3");
    title.className = "result-link-title";
    title.innerHTML = `<a href="${item.url}" target="_blank">${item.title}</a>`;

    const desc = document.createElement("p");
    desc.className = "result-description";
    desc.textContent = item.description;

    card.appendChild(headerRow);
    card.appendChild(title);
    card.appendChild(desc);
    container.appendChild(card);
  });
}

function generateFallbackResults(query, category) {
  const prettyQuery = query.charAt(0).toUpperCase() + query.slice(1);
  const domain = query.replace(/\s+/g, '-').toLowerCase();
  const results = [];

  // Define realistic default sites
  const sources = [
    {
      title: `${prettyQuery} - Wikipedia`,
      url: `https://en.wikipedia.org/wiki/${encodeURIComponent(domain)}`,
      path: `en.wikipedia.org > wiki > ${prettyQuery}`,
      description: `Explore clean, focused details about ${query} on Wikipedia. This reference documents histories, usage paradigms, scientific classifications, and global standards.`,
      category: "docs"
    },
    {
      title: `GitHub - developer-repo/${domain}: Open-source project for ${prettyQuery}`,
      url: `https://github.com/developer-repo/${domain}`,
      path: `github.com > developer-repo > ${domain}`,
      description: `A complete repository and library template illustrating how to configure, package, test, and implement custom features relating to ${query}.`,
      category: "docs"
    },
    {
      title: `How to implement ${query} in modern web projects?`,
      url: `https://stackoverflow.com/questions/tagged/${domain}`,
      path: `stackoverflow.com > questions > ${domain}`,
      description: `Explore community discussions, code blocks, and accepted answers explaining standard implementations of ${query} and troubleshooting guides.`,
      category: "articles"
    },
    {
      title: `${prettyQuery} Crash Course & Tutorial for Beginners`,
      url: `https://www.youtube.com/watch?v=${domain}-tutorial`,
      path: `youtube.com > watch > ${domain}-tutorial`,
      description: `Learn how ${query} works in this beginner-friendly step-by-step video guide. Coverage includes installations, syntax rules, and production deployment tips.`,
      category: "videos"
    },
    {
      title: `Breaking Updates: New developments in ${prettyQuery} announced`,
      url: `https://www.nytimes.com/topic/${domain}`,
      path: `nytimes.com > topic > ${domain}`,
      description: `Journalists report on the latest commercial and economic impacts of ${query} updates. Read quotes from leading industry research labs.`,
      category: "news"
    }
  ];

  // Filter based on active tab category
  const filteredSources = category === 'all' 
    ? sources.slice(0, 3) 
    : sources.filter(s => s.category === category);

  // If active tab yields no matching category fallback, just show all
  return filteredSources.length > 0 ? filteredSources : sources.slice(0, 2);
}

// 10. QUICK FACTS & RELATED SEARCHES SIDEBAR GENERATION
function renderQuickFacts() {
  const container = document.getElementById("quickFactsContainer");
  container.innerHTML = "";

  const query = state.query.toLowerCase().trim();
  
  // Find matching Quick Facts entry
  let matchedKey = "";
  for (const key in quickFactsDb) {
    if (query.includes(key)) {
      matchedKey = key;
      break;
    }
  }

  if (!matchedKey) return;

  const data = quickFactsDb[matchedKey];
  const card = document.createElement("div");
  card.className = "quick-facts-card";

  const title = document.createElement("h3");
  title.className = "qf-title";
  title.textContent = data.title;

  const subtitle = document.createElement("span");
  subtitle.className = "qf-subtitle";
  subtitle.textContent = data.subtitle;

  const grid = document.createElement("div");
  grid.className = "qf-grid";

  data.facts.forEach(f => {
    const row = document.createElement("div");
    row.className = "qf-row";
    row.innerHTML = `<span class="qf-label">${f.label}</span><span class="qf-value">${f.value}</span>`;
    grid.appendChild(row);
  });

  card.appendChild(title);
  card.appendChild(subtitle);
  card.appendChild(grid);
  container.appendChild(card);
}

function renderRelatedSearches() {
  const card = document.getElementById("relatedSearchesCard");
  const list = document.getElementById("relatedQueriesList");
  list.innerHTML = "";

  const query = state.query.toLowerCase().trim();

  // Find matching related searches
  let queriesList = [];
  let matchedKey = "";
  for (const key in relatedSearchesDb) {
    if (query.includes(key)) {
      matchedKey = key;
      break;
    }
  }

  if (matchedKey) {
    queriesList = relatedSearchesDb[matchedKey];
  } else {
    // Generate fallback related searches
    queriesList = [
      `${state.query} news`,
      `${state.query} tutorial guide`,
      `${state.query} wikipedia`,
      `what is ${state.query}`
    ];
  }

  queriesList.forEach(q => {
    const link = document.createElement("button");
    link.className = "related-query-link";
    link.innerHTML = `<i data-lucide="search"></i><span>${q}</span>`;
    link.addEventListener("click", () => {
      triggerSearch(q);
    });
    list.appendChild(link);
  });

  card.style.display = "block";
  lucide.createIcons();
}

// 11. PREFERENCES PANEL HANDLERS
function openPreferences() {
  document.getElementById("preferencesPanel").classList.add("open");
}
function closePreferences() {
  document.getElementById("preferencesPanel").classList.remove("open");
}

function setTheme(themeName) {
  state.theme = themeName;
  document.documentElement.setAttribute("data-theme", themeName);
  localStorage.setItem("ama-theme", themeName);

  document.querySelectorAll(".theme-btn").forEach(btn => {
    if (btn.getAttribute("data-theme-val") === themeName) {
      btn.classList.add("active");
    } else {
      btn.classList.remove("active");
    }
  });
}

function setAccent(accentName) {
  state.accent = accentName;
  document.documentElement.setAttribute("data-accent", accentName);
  localStorage.setItem("ama-accent", accentName);

  document.querySelectorAll(".accent-btn").forEach(btn => {
    if (btn.getAttribute("data-accent-val") === accentName) {
      btn.classList.add("active");
    } else {
      btn.classList.remove("active");
    }
  });
}

// 12. HOMEPAGE SPEED DIAL SHORTCUTS
function renderShortcuts() {
  const grid = document.getElementById("shortcutsGrid");
  const cards = grid.querySelectorAll(".shortcut-card:not(.add-btn)");
  cards.forEach(c => c.remove());

  const addBtn = document.getElementById("addShortcutBtn");

  state.shortcuts.forEach((item, index) => {
    const card = document.createElement("div");
    card.className = "shortcut-card";

    const del = document.createElement("button");
    del.className = "shortcut-del-btn";
    del.innerHTML = "&times;";
    del.title = "Delete Link";
    del.addEventListener("click", (e) => {
      e.stopPropagation();
      deleteShortcut(index);
    });
    card.appendChild(del);

    card.addEventListener("click", () => {
      window.open(item.url, "_blank");
    });

    const icon = document.createElement("span");
    icon.className = "shortcut-icon";
    
    let iconName = 'globe';
    if (item.url.includes("github.com")) iconName = 'github';
    else if (item.url.includes("stackoverflow.com")) iconName = 'code-2';
    else if (item.url.includes("wikipedia.org")) iconName = 'book-open';
    else if (item.url.includes("mozilla.org")) iconName = 'code';

    const lucideIcon = document.createElement("i");
    lucideIcon.setAttribute("data-lucide", iconName);
    icon.appendChild(lucideIcon);

    const title = document.createElement("span");
    title.className = "shortcut-title";
    title.textContent = item.name;

    card.appendChild(icon);
    card.appendChild(title);

    grid.insertBefore(card, addBtn);
  });

  lucide.createIcons();
}

function openAddShortcutDialog() {
  document.getElementById("addShortcutDialog").style.display = "flex";
}
function closeAddShortcutDialog() {
  document.getElementById("addShortcutDialog").style.display = "none";
  document.getElementById("shortcutForm").reset();
}

function handleAddShortcut() {
  const name = document.getElementById("shortcutName").value.trim();
  let url = document.getElementById("shortcutUrl").value.trim();

  if (!url.startsWith("http://") && !url.startsWith("https://")) {
    url = "https://" + url;
  }

  state.shortcuts.push({ name, url });
  localStorage.setItem("ama-shortcuts", JSON.stringify(state.shortcuts));

  renderShortcuts();
  closeAddShortcutDialog();
}

function deleteShortcut(index) {
  state.shortcuts.splice(index, 1);
  localStorage.setItem("ama-shortcuts", JSON.stringify(state.shortcuts));
  renderShortcuts();
}

// 13. TIME CLOCK SERVICE
function startClockService() {
  updateClock();
  setInterval(updateClock, 1000);
}

function updateClock() {
  const now = new Date();
  
  let hours = now.getHours();
  let minutes = now.getMinutes();
  const ampm = hours >= 12 ? 'PM' : 'AM';
  hours = hours % 12;
  hours = hours ? hours : 12;
  minutes = minutes < 10 ? '0' + minutes : minutes;
  
  const timeString = `${hours}:${minutes} ${ampm}`;
  document.getElementById("clockTime").textContent = timeString;

  const options = { weekday: 'long', month: 'long', day: 'numeric' };
  const dateString = now.toLocaleDateString('en-US', options);
  document.getElementById("clockDate").textContent = dateString;
}

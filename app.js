// ---------- Elements ----------
const authScreen = document.getElementById("authScreen");
const authForm = document.getElementById("authForm");
const authName = document.getElementById("authName");
const authEmail = document.getElementById("authEmail");
const authRole = document.getElementById("authRole");
const guestBtn = document.getElementById("guestBtn");

const appShell = document.getElementById("appShell");
const userAvatar = document.getElementById("userAvatar");
const userNameEl = document.getElementById("userName");
const userEmailEl = document.getElementById("userEmail");
const logoutBtn = document.getElementById("logoutBtn");
const newSearchBtn = document.getElementById("newSearchBtn");
const historyList = document.getElementById("historyList");

const roleSelect = document.getElementById("roleSelect");
const profileBadge = document.getElementById("profileBadge");
const modeChipsBox = document.getElementById("modeChips");
const navBtns = document.querySelectorAll(".nav-btn");
const searchForm = document.getElementById("searchForm");
const searchInput = document.getElementById("searchInput");

const uploadImgBtn = document.getElementById("uploadImgBtn");
const imageUploadInput = document.getElementById("imageUploadInput");
const imageSearchPanel = document.getElementById("imageSearchPanel");
const uploadedPreview = document.getElementById("uploadedPreview");
const uploadedFileName = document.getElementById("uploadedFileName");
const clearImgBtn = document.getElementById("clearImgBtn");

const sourceToggles = document.getElementById("sourceToggles");
const credibleOnly = document.getElementById("credibleOnly");
const topicMapBar = document.getElementById("topicMapBar");
const quickLinksBar = document.getElementById("quickLinksBar");

const statusMsg = document.getElementById("statusMsg");
const resultsGrid = document.getElementById("resultsGrid");
const loadMoreWrap = document.getElementById("loadMoreWrap");
const loadMoreBtn = document.getElementById("loadMoreBtn");

const savedContainer = document.getElementById("savedContainer");
const folderFilters = document.getElementById("folderFilters");
const savedView = document.getElementById("savedView");
const savedCountEl = document.getElementById("savedCount");
const exportMdBtn = document.getElementById("exportMdBtn");
const exportPdfBtn = document.getElementById("exportPdfBtn");

const compareBar = document.getElementById("compareBar");
const compareCount = document.getElementById("compareCount");
const openCompareBtn = document.getElementById("openCompareBtn");
const clearCompareBtn = document.getElementById("clearCompareBtn");
const compareModal = document.getElementById("compareModal");
const closeCompareModal = document.getElementById("closeCompareModal");
const compareTableWrap = document.getElementById("compareTableWrap");

const themeToggle = document.getElementById("themeToggle");
const rotatingTitle = document.getElementById("rotatingTitle");

const USER_KEY = "discoverhub_user_v1";
const SAVED_KEY = "discoverhub_saved_v1";
const HISTORY_KEY = "discoverhub_history_v1";
const FOLDERS = ["General", "TY Major Project", "Exam Notes", "Startup Ideas"];

const ROLE_CONFIG = {
  student: {
    label: "Student Workspace",
    tabs: [
      { id: "all", label: "All Results", placeholder: "Search anything or click 📷 to upload an image..." },
      { id: "projects", label: "Projects & Repos", placeholder: "Try: IoT smart irrigation, ESP32, portfolio..." },
      { id: "papers", label: "Research Papers", placeholder: "Try: wireless sensor networks, AI in healthcare..." },
      { id: "study", label: "People, Study & Facts", placeholder: "Try: Bollywood actors, Ohm's Law, History..." },
      { id: "sponsors", label: "TY Sponsors & Grants", placeholder: "Try: automation, IoT, Pune, AICTE, DST, robotics..." }
    ]
  },
  teacher: {
    label: "Teacher / Professor Workspace",
    tabs: [
      { id: "all", label: "All Results", placeholder: "Search any topic, paper, project, or person..." },
      { id: "study", label: "Lesson Notes & Facts", placeholder: "Try: Digital Electronics, French Revolution..." },
      { id: "papers", label: "Research Papers", placeholder: "Try: adaptive learning, 5G communication..." },
      { id: "projects", label: "Classroom Projects", placeholder: "Try: Arduino lab projects, mini web apps..." },
      { id: "sponsors", label: "Grants & Funding", placeholder: "Try: AICTE, DST, MSME, incubation..." }
    ]
  },
  employee: {
    label: "Professional Workspace",
    tabs: [
      { id: "all", label: "All Results", placeholder: "Search tools, tech papers, or any topic..." },
      { id: "projects", label: "Open-Source Tools", placeholder: "Try: automation scripts, React dashboard..." },
      { id: "papers", label: "Tech Research", placeholder: "Try: LLM evaluation, edge computing..." },
      { id: "study", label: "People & Knowledge", placeholder: "Try: System design, Kubernetes, or any person..." }
    ]
  },
  founder: {
    label: "Founder / Creator Workspace",
    tabs: [
      { id: "all", label: "All Results", placeholder: "Search ideas, competitors, papers, or people..." },
      { id: "projects", label: "Existing Ideas & Repos", placeholder: "Try: SaaS billing, AI resume builder..." },
      { id: "papers", label: "Market & Tech Papers", placeholder: "Try: fintech adoption, agritech IoT..." },
      { id: "sponsors", label: "Incubators & Grants", placeholder: "Try: MSME, DST, Pune, robotics..." },
      { id: "study", label: "Market Facts", placeholder: "Try: startup ecosystems, EV battery tech..." }
    ]
  },
  shopper: {
    label: "Shopper Workspace",
    tabs: [
      { id: "all", label: "All Results", placeholder: "Search guides, celebrities, products, or facts..." },
      { id: "study", label: "Guides, People & Facts", placeholder: "Try: cotton vs linen, Bollywood fashion..." }
    ]
  }
};

let currentUser = loadJSON(USER_KEY, null);
let savedItems = loadJSON(SAVED_KEY, []);
let searchHistory = loadJSON(HISTORY_KEY, []);
let compareList = [];
let activeFolder = "All";
let currentMode = "all";
let lastQuery = "";
let currentPage = 1;

function loadJSON(key, fallback) {
  try { return JSON.parse(localStorage.getItem(key)) ?? fallback; } catch { return fallback; }
}
function showStatus(text) { statusMsg.textContent = text; statusMsg.hidden = false; }
function hideStatus() { statusMsg.hidden = true; }

// ---------- Auth Gate ----------
function enterApp(user) {
  currentUser = user;
  localStorage.setItem(USER_KEY, JSON.stringify(user));
  userNameEl.textContent = user.name;
  userEmailEl.textContent = user.email;
  userAvatar.textContent = (user.name || "U")[0].toUpperCase();
  roleSelect.value = user.role || "student";
  authScreen.hidden = true;
  appShell.hidden = false;
  renderTabs(roleSelect.value);
  renderHistory();
  updateSavedCount();
  if (rotatingTitle) {
    rotatingTitle.textContent = `Hello ${(user.name || "there").split(" ")[0]}, what do you want to discover?`;
  }
}
if (currentUser) enterApp(currentUser);

authForm.addEventListener("submit", (e) => {
  e.preventDefault();
  enterApp({ name: authName.value.trim(), email: authEmail.value.trim(), role: authRole.value });
});
guestBtn.addEventListener("click", () => {
  enterApp({ name: "Guest User", email: "guest@discoverhub.app", role: "student" });
});
logoutBtn.addEventListener("click", () => {
  localStorage.removeItem(USER_KEY);
  currentUser = null;
  appShell.hidden = true;
  authScreen.hidden = false;
});

// ---------- Tabs ----------
function renderTabs(roleKey) {
  const config = ROLE_CONFIG[roleKey] || ROLE_CONFIG.student;
  profileBadge.textContent = config.label;
  modeChipsBox.innerHTML = "";
  config.tabs.forEach((tab, index) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "chip" + (index === 0 ? " active" : "");
    btn.dataset.mode = tab.id;
    btn.textContent = tab.label;
    btn.addEventListener("click", () => {
      modeChipsBox.querySelectorAll(".chip").forEach((c) => c.classList.remove("active"));
      btn.classList.add("active");
      currentMode = tab.id;
      searchInput.placeholder = tab.placeholder;
    });
    modeChipsBox.appendChild(btn);
  });
  currentMode = config.tabs[0].id;
  searchInput.placeholder = config.tabs[0].placeholder;
}
roleSelect.addEventListener("change", () => {
  renderTabs(roleSelect.value);
  if (currentUser) {
    currentUser.role = roleSelect.value;
    localStorage.setItem(USER_KEY, JSON.stringify(currentUser));
  }
});

// ---------- Image Upload Search (Google Lens Style) ----------
uploadImgBtn.addEventListener("click", () => imageUploadInput.click());
imageUploadInput.addEventListener("change", () => {
  const file = imageUploadInput.files?.[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = () => {
    uploadedPreview.src = reader.result;
    uploadedFileName.textContent = file.name;
    imageSearchPanel.hidden = false;
    // Extract clean keywords from filename for immediate DiscoverHub search
    const cleanName = file.name
      .replace(/\.[^/.]+$/, "")
      .replace(/[-_]+/g, " ")
      .replace(/\b(img|image|photo|pic|whatsapp|screenshot|jpg|png)\b/gi, "")
      .trim();
    if (cleanName.length >= 2) {
      searchInput.value = cleanName;
      runSearch(cleanName, false);
    }
  };
  reader.readAsDataURL(file);
});
clearImgBtn.addEventListener("click", () => {
  imageUploadInput.value = "";
  imageSearchPanel.hidden = true;
});

// ---------- History ----------
function addHistory(query) {
  searchHistory = [query, ...searchHistory.filter((q) => q.toLowerCase() !== query.toLowerCase())].slice(0, 10);
  localStorage.setItem(HISTORY_KEY, JSON.stringify(searchHistory));
  renderHistory();
}
function renderHistory() {
  historyList.innerHTML = "";
  if (!searchHistory.length) {
    historyList.innerHTML = `<li class="history-item" style="cursor:default">No searches yet</li>`;
    return;
  }
  searchHistory.forEach((q) => {
    const li = document.createElement("li");
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "history-item";
    btn.textContent = q;
    btn.addEventListener("click", () => { searchInput.value = q; runSearch(q, false); });
    li.appendChild(btn);
    historyList.appendChild(li);
  });
}
newSearchBtn.addEventListener("click", () => {
  searchInput.value = "";
  resultsGrid.innerHTML = "";
  loadMoreWrap.hidden = true;
  if (quickLinksBar) quickLinksBar.hidden = true;
  if (topicMapBar) topicMapBar.hidden = true;
  hideStatus();
  navBtns.forEach((b) => b.classList.toggle("active", b.dataset.view === "explore"));
  resultsGrid.hidden = false;
  savedContainer.hidden = true;
  searchInput.focus();
});

// ---------- Compare Mode ----------
function updateCompareBar() {
  compareCount.textContent = `${compareList.length} selected to compare`;
  compareBar.hidden = compareList.length === 0;
}
function toggleCompare(item, checked) {
  if (checked) {
    if (compareList.length >= 3) {
      alert("You can compare up to 3 items side-by-side.");
      return false;
    }
    compareList.push(item);
  } else {
    compareList = compareList.filter((x) => x.id !== item.id);
  }
  updateCompareBar();
  return true;
}
openCompareBtn.addEventListener("click", () => {
  const headers = compareList.map((i) => `<th>${i.title}</th>`).join("");
  const rows = [
    ["Source", ...compareList.map((i) => i.source)],
    ["Meta / Metrics", ...compareList.map((i) => i.meta || "—")],
    ["Tags", ...compareList.map((i) => (i.tags || []).join(", ") || "—")],
    ["Summary", ...compareList.map((i) => i.description || "—")],
    ["Link", ...compareList.map((i) => `<a class="card-link" href="${i.url}" target="_blank" rel="noopener">Open ↗</a>`)]
  ]
    .map(([label, ...vals]) => `<tr><th>${label}</th>${vals.map((v) => `<td>${v}</td>`).join("")}</tr>`)
    .join("");
  compareTableWrap.innerHTML = `<table class="compare-table"><thead><tr><th>Attribute</th>${headers}</tr></thead><tbody>${rows}</tbody></table>`;
  compareModal.hidden = false;
});
clearCompareBtn.addEventListener("click", () => {
  compareList = [];
  updateCompareBar();
  document.querySelectorAll(".cmp-check").forEach((c) => (c.checked = false));
});
closeCompareModal.addEventListener("click", () => (compareModal.hidden = true));

// ---------- Saved, Folders, Notes & Export ----------
function persistSaved() {
  localStorage.setItem(SAVED_KEY, JSON.stringify(savedItems));
  updateSavedCount();
}
function updateSavedCount() { savedCountEl.textContent = String(savedItems.length); }
function isSaved(id) { return savedItems.some((item) => item.id === id); }
function toggleSave(item) {
  if (isSaved(item.id)) {
    savedItems = savedItems.filter((x) => x.id !== item.id);
  } else {
    savedItems.unshift({ ...item, folder: item.folder || "General", note: item.note || "" });
  }
  persistSaved();
  if (!savedContainer.hidden) renderSavedView();
}

function renderFolderFilters() {
  folderFilters.innerHTML = "";
  ["All", ...FOLDERS].forEach((f) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "chip" + (activeFolder === f ? " active" : "");
    btn.textContent = f;
    btn.addEventListener("click", () => { activeFolder = f; renderSavedView(); });
    folderFilters.appendChild(btn);
  });
}

function renderSavedView() {
  renderFolderFilters();
  savedView.innerHTML = "";
  const list = activeFolder === "All" ? savedItems : savedItems.filter((i) => (i.folder || "General") === activeFolder);
  if (!list.length) {
    savedView.innerHTML = `<p class="status-msg">No saved items in "${activeFolder}" yet.</p>`;
    return;
  }
  const frag = document.createDocumentFragment();
  list.forEach((item) => frag.appendChild(createCard(item, true)));
  savedView.appendChild(frag);
}

exportMdBtn.addEventListener("click", () => {
  if (!savedItems.length) return alert("Save some cards first to export!");
  const lines = [`# DiscoverHub Saved Report\nGenerated by ${currentUser?.name || "User"}\n`];
  savedItems.forEach((i, idx) => {
    lines.push(`## ${idx + 1}. ${i.title} (${i.source})`);
    lines.push(`- **Folder:** ${i.folder || "General"}`);
    if (i.meta) lines.push(`- **Meta:** ${i.meta}`);
    lines.push(`- **Summary:** ${i.description}`);
    if (i.note) lines.push(`- **My Note:** ${i.note}`);
    lines.push(`- **Link:** ${i.url}\n`);
  });
  const blob = new Blob([lines.join("\n")], { type: "text/markdown" });
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = "discoverhub-report.md";
  a.click();
});
exportPdfBtn.addEventListener("click", () => window.print());

// ---------- Card Builder ----------
function createCard(item, inSavedView = false) {
  const card = document.createElement("article");
  card.className = "card";

  if (item.image) {
    const img = document.createElement("img");
    img.className = "card-img";
    img.src = item.image;
    img.alt = item.title;
    img.loading = "lazy";
    img.onerror = () => img.remove();
    card.appendChild(img);
  }

  const top = document.createElement("div");
  top.className = "card-top";
  top.innerHTML = `<span class="pill">${item.source}</span><span class="meta-tag">${item.meta || ""}</span>`;

  const title = document.createElement("h3");
  title.className = "card-title";
  title.textContent = item.title;

  const desc = document.createElement("p");
  desc.className = "card-desc";
  desc.textContent = item.description || "No description provided by source.";

  card.append(top, title, desc);

  if (item.tags && item.tags.length) {
    const row = document.createElement("div");
    row.className = "card-meta-row";
    item.tags.slice(0, 4).forEach((t) => {
      const chip = document.createElement("span");
      chip.className = "chip-mini";
      chip.textContent = t;
      row.appendChild(chip);
    });
    card.appendChild(row);
  }

  // Personal Folder + Note inside Saved View
  if (inSavedView) {
    const noteBox = document.createElement("div");
    noteBox.className = "card-note-box";
    const sel = document.createElement("select");
    FOLDERS.forEach((f) => {
      const opt = document.createElement("option");
      opt.value = f; opt.textContent = f;
      if ((item.folder || "General") === f) opt.selected = true;
      sel.appendChild(opt);
    });
    sel.addEventListener("change", () => { item.folder = sel.value; persistSaved(); });
    const ta = document.createElement("textarea");
    ta.placeholder = "Add your personal note...";
    ta.value = item.note || "";
    ta.addEventListener("input", () => { item.note = ta.value; persistSaved(); });
    noteBox.append(sel, ta);
    card.appendChild(noteBox);
  }

  const footer = document.createElement("div");
  footer.className = "card-footer";

  const link = document.createElement("a");
  link.className = "card-link";
  link.href = item.url;
  link.target = "_blank";
  link.rel = "noopener noreferrer";
  link.textContent = "Open ↗";

  const actionsRight = document.createElement("div");
  actionsRight.className = "card-actions-right";

  const cmpLabel = document.createElement("label");
  cmpLabel.className = "cmp-label";
  const cmpCheck = document.createElement("input");
  cmpCheck.type = "checkbox";
  cmpCheck.className = "cmp-check";
  cmpCheck.checked = compareList.some((x) => x.id === item.id);
  cmpCheck.addEventListener("change", () => {
    if (!toggleCompare(item, cmpCheck.checked)) cmpCheck.checked = false;
  });
  cmpLabel.append(cmpCheck, document.createTextNode("Compare"));

  const saveBtn = document.createElement("button");
  saveBtn.type = "button";
  const alreadySaved = isSaved(item.id);
  saveBtn.className = "save-btn" + (alreadySaved ? " saved" : "");
  saveBtn.textContent = alreadySaved ? "Saved" : "Save";
  saveBtn.addEventListener("click", () => {
    toggleSave(item);
    const nowSaved = isSaved(item.id);
    saveBtn.classList.toggle("saved", nowSaved);
    saveBtn.textContent = nowSaved ? "Saved" : "Save";
  });

  actionsRight.append(cmpLabel, saveBtn);
  footer.append(link, actionsRight);

  if (item.source === "Grant Portal" || item.source === "Automation Company") {
    const pitchBtn = document.createElement("button");
    pitchBtn.type = "button";
    pitchBtn.className = "save-btn";
    pitchBtn.textContent = "Copy Pitch";
    pitchBtn.addEventListener("click", () => {
      const sender = currentUser?.name || "Engineering Student";
      const pitch = `Subject: Request for Final Year Automation / ENTC Project Sponsorship\n\nHello ${item.title} Team,\n\nI am ${sender}, a final-year Engineering student working on an automation / IoT project. We would love to explore mentorship, component support, or project sponsorship with your team.\n\nBest regards,\n${sender}\n${currentUser?.email || ""}`;
      navigator.clipboard?.writeText(pitch);
      pitchBtn.textContent = "Copied!";
      setTimeout(() => (pitchBtn.textContent = "Copy Pitch"), 1600);
    });
    card.appendChild(pitchBtn);
  }

  card.appendChild(footer);
  return card;
}

function appendCards(items) {
  const fragment = document.createDocumentFragment();
  items.forEach((item) => fragment.appendChild(createCard(item, false)));
  resultsGrid.appendChild(fragment);
}

// ---------- Auto-Generated Topic Map ----------
function renderTopicMap(items) {
  const freq = {};
  items.forEach((i) => {
    (i.tags || []).forEach((t) => {
      const k = t.trim();
      if (k.length > 2 && !/^\d/.test(k) && !k.includes(":") && k !== "Article" && k !== "Open Library") {
        freq[k] = (freq[k] || 0) + 1;
      }
    });
  });
  const topTags = Object.entries(freq).sort((a, b) => b[1] - a[1]).slice(0, 7).map(([t]) => t);
  if (!topTags.length) { topicMapBar.hidden = true; return; }
  topicMapBar.innerHTML = `<span style="font-size:0.74rem; color:var(--muted); align-self:center;">Topic Map:</span>`;
  topTags.forEach((tag) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "topic-node";
    btn.textContent = `${tag} →`;
    btn.addEventListener("click", () => {
      const next = `${lastQuery} ${tag}`;
      searchInput.value = next;
      runSearch(next, false);
    });
    topicMapBar.appendChild(btn);
  });
  topicMapBar.hidden = false;
}

// ---------- Real Public APIs ----------
async function fetchGitHubRepos(query, page = 1, limit = 5) {
  const res = await fetch(`https://api.github.com/search/repositories?q=${encodeURIComponent(query)}&sort=stars&page=${page}&per_page=${limit}`);
  if (!res.ok) return [];
  const data = await res.json();
  return (data.items || []).map((repo) => ({
    id: `gh-${repo.id}`, source: "GitHub", meta: `★ ${repo.stargazers_count}`,
    title: repo.full_name, description: repo.description || "Open-source repository hosted on GitHub.",
    url: repo.html_url, image: "",
    tags: [repo.language || "Code", `Forks: ${repo.forks_count}`, ...(repo.topics || []).slice(0, 2)].filter(Boolean)
  }));
}
async function fetchOpenAlexPapers(query, page = 1, limit = 5) {
  const res = await fetch(`https://api.openalex.org/works?search=${encodeURIComponent(query)}&page=${page}&per-page=${limit}`);
  if (!res.ok) return [];
  const data = await res.json();
  return (data.results || []).map((work, idx) => ({
    id: `oa-${work.id || `${page}-${idx}`}`, source: "OpenAlex",
    meta: work.publication_year ? String(work.publication_year) : "Paper",
    title: work.title || "Untitled Research Work",
    description: `Authors: ${work.authorships?.slice(0, 4).map((a) => a.author?.display_name).filter(Boolean).join(", ") || "Research authors"}.`,
    url: work.primary_location?.landing_page_url || work.id, image: "",
    tags: [typeof work.cited_by_count === "number" ? `Citations: ${work.cited_by_count}` : "", work.open_access?.is_oa ? "Open Access" : ""].filter(Boolean)
  }));
}
async function fetchWikipediaSummary(query, limit = 4) {
  const searchRes = await fetch(`https://en.wikipedia.org/w/api.php?action=opensearch&search=${encodeURIComponent(query)}&limit=${limit}&namespace=0&format=json&origin=*`);
  if (!searchRes.ok) return [];
  const searchData = await searchRes.json();
  const titles = searchData[1] || [];
  const summaries = await Promise.all(
    titles.map(async (title) => {
      const r = await fetch(`https://en.wikipedia.org/api/rest_v1/page/summary/${encodeURIComponent(title)}`);
      if (!r.ok) return null;
      const d = await r.json();
      if (!d.extract) return null;
      return {
        id: `wiki-${d.pageid || title}`, source: "Wikipedia", meta: d.description || "Knowledge",
        title: d.title, description: d.extract,
        url: d.content_urls?.desktop?.page || `https://en.wikipedia.org/wiki/${encodeURIComponent(title)}`,
        image: d.thumbnail?.source || "", tags: [d.description?.split(" ")[0] || "Article"].filter(Boolean)
      };
    })
  );
  return summaries.filter(Boolean);
}
async function fetchCommonsImages(query, limit = 4) {
  const url = `https://commons.wikimedia.org/w/api.php?action=query&generator=search&gsrsearch=${encodeURIComponent(query)}&gsrnamespace=6&gsrlimit=${limit}&prop=imageinfo&iiprop=url|mime&iiurlwidth=500&format=json&origin=*`;
  const res = await fetch(url);
  if (!res.ok) return [];
  const data = await res.json();
  return Object.values(data.query?.pages || {}).map((p) => {
    const info = p.imageinfo?.[0];
    if (!info || !info.mime?.startsWith("image/")) return null;
    return {
      id: `img-${p.pageid}`, source: "Image", meta: "Wikimedia Commons",
      title: p.title.replace(/^File:/i, "").replace(/\.[^/.]+$/, ""),
      description: "Publicly licensed image matched for your query.",
      url: info.descriptionurl || info.url, image: info.thumburl || info.url,
      tags: ["Visual", info.mime.split("/")[1]?.toUpperCase() || "IMG"]
    };
  }).filter(Boolean);
}
async function fetchGitHubUsers(query, limit = 3) {
  const res = await fetch(`https://api.github.com/search/users?q=${encodeURIComponent(query)}&per_page=${limit}`);
  if (!res.ok) return [];
  const data = await res.json();
  return (data.items || []).map((u) => ({
    id: `ghu-${u.id}`, source: "Account", meta: u.type || "User",
    title: `@${u.login}`, description: `Public GitHub profile matching "${query}".`,
    url: u.html_url, image: u.avatar_url || "", tags: ["GitHub Profile", u.type]
  }));
}
async function fetchOpenLibraryBooks(query, limit = 3) {
  const res = await fetch(`https://openlibrary.org/search.json?q=${encodeURIComponent(query)}&limit=${limit}`);
  if (!res.ok) return [];
  const data = await res.json();
  return (data.docs || []).map((b, idx) => ({
    id: `book-${b.key || idx}`, source: "Book", meta: b.first_publish_year ? String(b.first_publish_year) : "Book",
    title: b.title || "Untitled Book", description: `Author(s): ${(b.author_name || []).slice(0, 3).join(", ") || "Unknown"}.`,
    url: `https://openlibrary.org${b.key}`, image: b.cover_i ? `https://covers.openlibrary.org/b/id/${b.cover_i}-M.jpg` : "",
    tags: ["Open Library", b.language?.[0]?.toUpperCase() || ""].filter(Boolean)
  }));
}
function renderQuickLinks(query) {
  const q = encodeURIComponent(query);
  const links = [
    { label: "Google Images ↗", url: `https://www.google.com/search?tbm=isch&q=${q}` },
    { label: "YouTube ↗", url: `https://www.youtube.com/results?search_query=${q}` },
    { label: "LinkedIn ↗", url: `https://www.google.com/search?q=site:linkedin.com+${q}` },
    { label: "Instagram ↗", url: `https://www.google.com/search?q=site:instagram.com+${q}` },
    { label: "Google Scholar ↗", url: `https://scholar.google.com/scholar?q=${q}` }
  ];
  quickLinksBar.innerHTML = links.map((l) => `<a class="q-link" href="${l.url}" target="_blank" rel="noopener noreferrer">${l.label}</a>`).join("");
  quickLinksBar.hidden = false;
}

// ---------- Sponsors Directory ----------
const SPONSORS_DIRECTORY = [
  { id: "sp-aicte", source: "Grant Portal", meta: "National • India", title: "AICTE", description: "Supports engineering institutions and student innovation through IDEA Labs, MODROB, RPS, SPICES, and Innovation Cell initiatives.", url: "https://www.aicte-india.org", tags: ["Automation", "IoT", "Smart Labs"] },
  { id: "sp-dst", source: "Grant Portal", meta: "National • India", title: "DST – Department of Science and Technology", description: "Funds science and engineering research, technology startups, and early-stage innovation through NIDHI and core grant programs.", url: "https://dst.gov.in", tags: ["Research", "Startups", "Hardware"] },
  { id: "sp-aim", source: "Grant Portal", meta: "National • India", title: "Atal Innovation Mission (AIM)", description: "Promotes innovation hubs, tinkering labs, prototype development, and startup incubation across colleges.", url: "https://aim.gov.in", tags: ["Robotics", "Automation", "Incubation"] },
  { id: "sp-meity", source: "Grant Portal", meta: "National • India", title: "MeitY", description: "Supports electronics, embedded systems, AI, cybersecurity, and hardware startup initiatives across India.", url: "https://www.meity.gov.in", tags: ["Electronics", "ENTC", "AI", "IoT"] },
  { id: "sp-msme", source: "Grant Portal", meta: "National • India", title: "MSME", description: "Offers incubation funding, industry collaboration, and innovation schemes suitable for student-led prototypes.", url: "https://msme.gov.in", tags: ["Incubation", "Funding", "Hardware"] },
  { id: "sp-cotmac", source: "Automation Company", meta: "Pune, Maharashtra", title: "Cotmac Electronics", description: "Industrial automation company in Pune specializing in factory automation and electrical control systems.", url: "https://www.cotmac.com", tags: ["Factory Automation", "PLC", "Pune"] },
  { id: "sp-cybernetik", source: "Automation Company", meta: "Pune, Maharashtra", title: "Cybernetik", description: "Industrial automation and robotics system integrator working on process, packaging, and robotics engineering.", url: "https://www.cybernetik.com", tags: ["Robotics", "Automation", "Pune"] },
  { id: "sp-infinite-uptime", source: "Automation Company", meta: "Pune, Maharashtra", title: "Infinite Uptime", description: "Uses AI and sensors for machine diagnostics, predictive maintenance, and smart factory workflows.", url: "https://www.infinite-uptime.com", tags: ["AI", "Sensors", "IIoT"] }
];
function searchSponsors(query) {
  const words = query.toLowerCase().split(/\s+/).filter((w) => w.length > 1);
  if (!words.length) return SPONSORS_DIRECTORY;
  const matches = SPONSORS_DIRECTORY.filter((i) => words.some((w) => `${i.title} ${i.description} ${i.meta} ${i.tags.join(" ")}`.toLowerCase().includes(w)));
  return matches.length ? matches : SPONSORS_DIRECTORY;
}

const STOP_WORDS = new Set(["which","gives","give","for","the","and","with","about","that","from","what","who","how","where","when","list","contact","info","show","me","find","best","top","companies","companiens","company","sponsorship","sponsorships","sponsership","project","projects"]);
function extractKeywords(raw) {
  const words = raw.toLowerCase().replace(/[^a-z0-9\s]/g, " ").split(/\s+/).filter((w) => w.length > 2 && !STOP_WORDS.has(w));
  return words.length ? words.slice(0, 4).join(" ") : raw.trim();
}

function getEnabledSources() {
  const map = {};
  sourceToggles.querySelectorAll("input[data-src]").forEach((cb) => (map[cb.dataset.src] = cb.checked));
  return map;
}

// ---------- Search Execution ----------
async function runSearch(query, append = false) {
  if (!query) return;
  if (!append) {
    lastQuery = query;
    currentPage = 1;
    resultsGrid.innerHTML = "";
    addHistory(query);
    renderQuickLinks(query);
  }
  navBtns.forEach((b) => b.classList.toggle("active", b.dataset.view === "explore"));
  resultsGrid.hidden = false;
  savedContainer.hidden = true;
  showStatus(`Fetching live results for "${query}"...`);
  loadMoreWrap.hidden = true;

  const src = getEnabledSources();
  const verifiedOnly = credibleOnly.checked;

  try {
    const fetchAllSources = async (q) => {
      if (currentMode === "all") {
        const [wiki, images, users, books, gh, oa] = await Promise.all([
          !append && src.wiki ? fetchWikipediaSummary(q, 4) : Promise.resolve([]),
          !append && src.images && !verifiedOnly ? fetchCommonsImages(q, 4) : Promise.resolve([]),
          !append && src.users && !verifiedOnly ? fetchGitHubUsers(q, 3) : Promise.resolve([]),
          !append && src.books ? fetchOpenLibraryBooks(q, 3) : Promise.resolve([]),
          src.gh && !verifiedOnly ? fetchGitHubRepos(q, currentPage, 4) : Promise.resolve([]),
          src.oa ? fetchOpenAlexPapers(q, currentPage, 4) : Promise.resolve([])
        ]);
        return [...wiki, ...images, ...users, ...books, ...gh, ...oa];
      } else if (currentMode === "projects") {
        return fetchGitHubRepos(q, currentPage, 9);
      } else if (currentMode === "papers") {
        return fetchOpenAlexPapers(q, currentPage, 9);
      } else if (currentMode === "study") {
        return fetchWikipediaSummary(q, 10);
      } else if (currentMode === "sponsors") {
        return searchSponsors(q);
      }
      return [];
    };

    let items = await fetchAllSources(query);
    if (!items.length && !append) {
      const cleaned = extractKeywords(query);
      if (cleaned && cleaned.toLowerCase() !== query.toLowerCase()) {
        items = await fetchAllSources(cleaned);
      }
    }

    hideStatus();
    if (!items.length && !append) {
      showStatus("No results found. Check your source toggles or try simpler keywords.");
      return;
    }

    appendCards(items);
    if (!append) renderTopicMap(items);
    loadMoreWrap.hidden = currentMode === "study" || currentMode === "sponsors" || items.length < 3;
  } catch {
    showStatus("Network issue while fetching live data. Please try again.");
  }
}

searchForm.addEventListener("submit", (e) => {
  e.preventDefault();
  runSearch(searchInput.value.trim(), false);
});
loadMoreBtn.addEventListener("click", () => { currentPage += 1; runSearch(lastQuery, true); });

// Re-run search when toggles change
sourceToggles.addEventListener("change", () => {
  if (lastQuery && !resultsGrid.hidden) runSearch(lastQuery, false);
});

// Sidebar View Switch
navBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    navBtns.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    const isSaved = btn.dataset.view === "saved";
    resultsGrid.hidden = isSaved;
    loadMoreWrap.hidden = isSaved || !resultsGrid.children.length;
    savedContainer.hidden = !isSaved;
    if (isSaved) renderSavedView();
  });
});

// Theme Toggle
themeToggle.addEventListener("click", () => {
  const isLight = document.documentElement.getAttribute("data-theme") === "light";
  document.documentElement.setAttribute("data-theme", isLight ? "dark" : "light");
  themeToggle.textContent = isLight ? "Light mode" : "Dark mode";
});
// ---------- Voice Search (Web Speech API) ----------
const voiceSearchBtn = document.getElementById("voiceSearchBtn");
const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;

if (voiceSearchBtn) {
  if (!SpeechRecognition) {
    voiceSearchBtn.title = "Voice search not supported in this browser";
    voiceSearchBtn.style.opacity = "0.55";
  } else {
    voiceSearchBtn.addEventListener("click", () => {
      const rec = new SpeechRecognition();
      rec.lang = "en-IN";
      rec.interimResults = false;
      voiceSearchBtn.textContent = "⏺";
      rec.onresult = (ev) => {
        const transcript = ev.results?.[0]?.[0]?.transcript || "";
        if (transcript) {
          searchInput.value = transcript;
          runSearch(transcript, false);
        }
      };
      rec.onend = () => { voiceSearchBtn.textContent = "🎤"; };
      rec.onerror = () => { voiceSearchBtn.textContent = "🎤"; };
      rec.start();
    });
  }
}

// ---------- Custom Folders + JSON Share ----------
const FOLDERS_KEY = "discoverhub_folders_v1";
let customFolders = loadJSON(FOLDERS_KEY, ["General", "TY Major Project", "Exam Notes", "Startup Ideas"]);

function saveFolders() {
  localStorage.setItem(FOLDERS_KEY, JSON.stringify(customFolders));
}

// Override renderFolderFilters to include "+ Folder" input
renderFolderFilters = function () {
  folderFilters.innerHTML = "";
  ["All", ...customFolders].forEach((f) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "chip" + (activeFolder === f ? " active" : "");
    btn.textContent = f;
    btn.addEventListener("click", () => { activeFolder = f; renderSavedView(); });
    folderFilters.appendChild(btn);
  });

  const wrap = document.createElement("div");
  wrap.className = "folder-create-row";
  const inp = document.createElement("input");
  inp.placeholder = "New folder...";
  const addBtn = document.createElement("button");
  addBtn.type = "button";
  addBtn.className = "save-btn";
  addBtn.textContent = "+ Folder";
  addBtn.addEventListener("click", () => {
    const name = inp.value.trim();
    if (!name || customFolders.includes(name)) return;
    customFolders.push(name);
    saveFolders();
    activeFolder = name;
    renderSavedView();
  });
  wrap.append(inp, addBtn);
  folderFilters.appendChild(wrap);
};

const exportJsonBtn = document.getElementById("exportJsonBtn");
const importJsonBtn = document.getElementById("importJsonBtn");
const importJsonInput = document.getElementById("importJsonInput");

exportJsonBtn?.addEventListener("click", () => {
  const payload = {
    exportedAt: new Date().toISOString(),
    folders: customFolders,
    items: activeFolder === "All" ? savedItems : savedItems.filter((i) => (i.folder || "General") === activeFolder)
  };
  const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" });
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = `discoverhub-${activeFolder.toLowerCase().replace(/\s+/g, "-")}.json`;
  a.click();
});

importJsonBtn?.addEventListener("click", () => importJsonInput?.click());
importJsonInput?.addEventListener("change", () => {
  const file = importJsonInput.files?.[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = () => {
    try {
      const data = JSON.parse(reader.result);
      if (Array.isArray(data.folders)) {
        customFolders = Array.from(new Set([...customFolders, ...data.folders]));
        saveFolders();
      }
      if (Array.isArray(data.items)) {
        const existingIds = new Set(savedItems.map((i) => i.id));
        const merged = data.items.filter((i) => i && i.id && !existingIds.has(i.id));
        savedItems = [...merged, ...savedItems];
        persistSaved();
        renderSavedView();
      }
    } catch {
      alert("Invalid DiscoverHub JSON file.");
    }
  };
  reader.readAsText(file);
});

// ---------- Lightbox + Keyboard Shortcuts ----------
const lightboxModal = document.getElementById("lightboxModal");
const lightboxTitle = document.getElementById("lightboxTitle");
const lightboxImg = document.getElementById("lightboxImg");
const lightboxLink = document.getElementById("lightboxLink");
const closeLightboxBtn = document.getElementById("closeLightboxBtn");

function openLightbox(item) {
  if (!lightboxModal || !item.image) return;
  lightboxTitle.textContent = item.title;
  lightboxImg.src = item.image;
  lightboxImg.alt = item.title;
  lightboxLink.href = item.url;
  lightboxModal.hidden = false;
}
closeLightboxBtn?.addEventListener("click", () => { lightboxModal.hidden = true; });

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    if (compareModal) compareModal.hidden = true;
    if (lightboxModal) lightboxModal.hidden = true;
  }
  if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k" && !appShell.hidden) {
    e.preventDefault();
    newSearchBtn?.click();
  }
  if (e.key === "/" && document.activeElement?.tagName !== "INPUT" && document.activeElement?.tagName !== "TEXTAREA" && !appShell.hidden) {
    e.preventDefault();
    searchInput?.focus();
  }
});
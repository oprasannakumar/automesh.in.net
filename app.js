(function () {
  const projects = window.PROJECTS_DATA || [];

  const state = {
    view: "grid",
    search: "",
    category: "All",
    sort: "recent",
    theme: localStorage.getItem("hub_theme") || "dark"
  };

  const els = {
    statsGrid: document.getElementById("statsGrid"),
    searchInput: document.getElementById("searchInput"),
    sortSelect: document.getElementById("sortSelect"),
    filterPills: document.getElementById("filterPills"),
    gridView: document.getElementById("gridView"),
    tableView: document.getElementById("tableView"),
    matrixBody: document.getElementById("matrixBody"),
    schemasView: document.getElementById("schemasView"),
    emptyState: document.getElementById("emptyState"),
    resetFiltersBtn: document.getElementById("resetFiltersBtn"),
    detailModal: document.getElementById("detailModal"),
    modalContent: document.getElementById("modalContent"),
    closeModalBtn: document.getElementById("closeModalBtn"),
    themeToggle: document.getElementById("themeToggle"),
    themeIcon: document.getElementById("themeIcon"),
    toast: document.getElementById("toast")
  };

  function applyTheme(theme) {
    document.documentElement.setAttribute("data-theme", theme);
    els.themeIcon.textContent = theme === "dark" ? "☀️" : "🌙";
    localStorage.setItem("hub_theme", theme);
  }

  function renderStats() {
    const totalCommits = projects.reduce((sum, p) => sum + (p.commits || 0), 0);
    const totalFiles = projects.reduce((sum, p) => sum + (p.sourceFiles || 0), 0);
    const flutterCount = projects.filter((p) => p.stack.includes("Flutter")).length;
    const androidCount = projects.filter((p) => p.stack.includes("Kotlin")).length;
    const sheetsCount = projects.filter((p) => p.categories.includes("Google Sheets")).length;

    const cards = [
      { label: "Total Projects", value: projects.length, sub: "Apps, extension & analytics" },
      { label: "Git Commits", value: totalCommits.toLocaleString(), sub: "Across tracked repositories" },
      { label: "Source Files", value: totalFiles.toLocaleString(), sub: "Dart, Kotlin, JS, Python & config" },
      { label: "Tech Split", value: `${flutterCount}F · ${androidCount}K`, sub: `${sheetsCount} Google Sheets backed` }
    ];

    els.statsGrid.innerHTML = cards
      .map(
        (c) => `
      <div class="stat-card">
        <div class="stat-label">${c.label}</div>
        <div class="stat-value">${c.value}</div>
        <div class="stat-sub">${c.sub}</div>
      </div>`
      )
      .join("");
  }

  function renderFilterPills() {
    const counts = { All: projects.length };
    projects.forEach((p) => {
      p.categories.forEach((cat) => {
        counts[cat] = (counts[cat] || 0) + 1;
      });
    });

    const ordered = [
      "All",
      "Flutter",
      "Android / Kotlin",
      "Browser Extension",
      "Python / Web",
      "Google Sheets",
      "Firebase",
      "AI / ML Kit",
      "Security",
      "Finance"
    ].filter((c) => counts[c]);

    els.filterPills.innerHTML = ordered
      .map(
        (cat) => `
      <button class="pill ${state.category === cat ? "active" : ""}" data-cat="${cat}">
        ${cat} (${counts[cat]})
      </button>`
      )
      .join("");
  }

  function getFilteredProjects() {
    const q = state.search.trim().toLowerCase();
    let list = projects.filter((p) => {
      const catOk = state.category === "All" || p.categories.includes(state.category);
      if (!catOk) return false;
      if (!q) return true;
      const haystack = [
        p.name,
        p.folder,
        p.stack,
        p.tagline,
        p.packageId,
        p.storageBackend,
        p.securityModel,
        ...p.categories,
        ...p.highlights,
        ...p.dependencies,
        ...(p.schemaItems || []).map((s) => `${s.key} ${s.desc}`)
      ]
        .join(" ")
        .toLowerCase();
      return haystack.includes(q);
    });

    list.sort((a, b) => {
      if (state.sort === "commits") return (b.commits || 0) - (a.commits || 0);
      if (state.sort === "files") return (b.sourceFiles || 0) - (a.sourceFiles || 0);
      if (state.sort === "name") return a.name.localeCompare(b.name);
      return b.lastUpdated.localeCompare(a.lastUpdated) || (b.commits || 0) - (a.commits || 0);
    });

    return list;
  }

  function renderGrid(list) {
    els.gridView.innerHTML = list
      .map(
        (p) => `
      <article class="project-card" data-id="${p.id}" tabindex="0">
        <div class="card-head">
          <div class="card-title-group">
            <div class="proj-emoji">${p.emoji}</div>
            <div>
              <h2 class="proj-title">${p.name}</h2>
              <div class="proj-folder">${p.folder}</div>
            </div>
          </div>
          <span class="version-badge">v${p.version}</span>
        </div>

        <p class="proj-tagline">${p.tagline}</p>

        <div class="tag-row">
          <span class="tag">${p.stack}</span>
          ${p.categories
            .filter((c) => c !== p.stack)
            .slice(0, 3)
            .map((c) => `<span class="tag">${c}</span>`)
            .join("")}
        </div>

        <ul class="feature-preview">
          ${p.highlights
            .slice(0, 3)
            .map((h) => `<li>${h}</li>`)
            .join("")}
        </ul>

        <div class="card-meta">
          <span>${p.commits !== null ? `${p.commits} commits · ` : ""}${p.sourceFiles} files · ${p.lastUpdated}</span>
          <div class="card-links" onclick="event.stopPropagation()">
            <a class="mini-link" href="privacy.html?app=${p.id}">Privacy</a>
            ${
              p.repoUrl
                ? `<a class="mini-link" href="${p.repoUrl}" target="_blank" rel="noopener">GitHub</a>`
                : ""
            }
            ${
              p.releasesUrl
                ? `<a class="mini-link" href="${p.releasesUrl}" target="_blank" rel="noopener">Releases</a>`
                : ""
            }
          </div>
        </div>
      </article>`
      )
      .join("");
  }

  function renderMatrix(list) {
    els.matrixBody.innerHTML = list
      .map(
        (p) => `
      <tr data-id="${p.id}">
        <td>
          <strong>${p.emoji} ${p.name}</strong><br />
          <span class="proj-folder">${p.folder}</span>
        </td>
        <td><span class="version-badge">v${p.version}</span></td>
        <td>${p.stack}</td>
        <td>${p.storageBackend}</td>
        <td>${p.securityModel}</td>
        <td>${p.commits !== null ? p.commits : "—"}</td>
        <td>${p.sourceFiles}</td>
        <td>${p.lastUpdated}</td>
        <td onclick="event.stopPropagation()">
          <a class="mini-link" href="privacy.html?app=${p.id}">Privacy</a>
          ${p.repoUrl ? `<a class="mini-link" href="${p.repoUrl}" target="_blank" rel="noopener">Repo</a>` : ""}
        </td>
      </tr>`
      )
      .join("");
  }

  function renderSchemas(list) {
    els.schemasView.innerHTML = list
      .map(
        (p) => `
      <article class="schema-card">
        <div class="card-head">
          <h3>${p.emoji} ${p.name}</h3>
          <span class="version-badge">v${p.version}</span>
        </div>
        <p class="proj-tagline"><strong>${p.schemaTitle}</strong> — ${p.securityModel}</p>
        <ul class="schema-list">
          ${(p.schemaItems || [])
            .map((item) => `<li><strong>${item.key}:</strong> ${item.desc}</li>`)
            .join("")}
        </ul>
      </article>`
      )
      .join("");
  }

  function openModal(projectId) {
    const p = projects.find((item) => item.id === projectId);
    if (!p) return;

    els.modalContent.innerHTML = `
      <div class="modal-header">
        <div class="proj-emoji">${p.emoji}</div>
        <div>
          <h2 id="modalTitle">${p.name} <span class="version-badge">v${p.version}</span></h2>
          <div class="proj-folder">${p.packageId}</div>
        </div>
      </div>

      <p class="proj-tagline">${p.tagline}</p>

      <div class="modal-section">
        <h4>Project Telemetry</h4>
        <div class="detail-grid">
          <div class="detail-box"><span>Stack</span><strong>${p.stack}</strong></div>
          <div class="detail-box"><span>Commits</span><strong>${p.commits !== null ? p.commits : "Not Git-tracked"}</strong></div>
          <div class="detail-box"><span>Source Files</span><strong>${p.sourceFiles}</strong></div>
          <div class="detail-box"><span>Last Updated</span><strong>${p.lastUpdated}</strong></div>
        </div>
      </div>

      <div class="modal-section">
        <h4>Latest Activity</h4>
        <div class="detail-box">
          <span>Last Commit / Note</span>
          <strong>${p.lastCommit}</strong>
        </div>
      </div>

      <div class="modal-section">
        <h4>Storage &amp; Security Architecture</h4>
        <div class="detail-grid">
          <div class="detail-box"><span>Storage / Backend</span><strong>${p.storageBackend}</strong></div>
          <div class="detail-box"><span>Auth &amp; Encryption</span><strong>${p.securityModel}</strong></div>
        </div>
      </div>

      <div class="modal-section">
        <h4>Key Features</h4>
        <ul class="modal-features">
          ${p.highlights.map((h) => `<li>${h}</li>`).join("")}
        </ul>
      </div>

      <div class="modal-section">
        <h4>${p.schemaTitle}</h4>
        <ul class="schema-list">
          ${(p.schemaItems || []).map((s) => `<li><strong>${s.key}:</strong> ${s.desc}</li>`).join("")}
        </ul>
      </div>

      <div class="modal-section">
        <h4>Core Dependencies</h4>
        <div class="tag-row">
          ${p.dependencies.map((d) => `<span class="tag">${d}</span>`).join("")}
        </div>
      </div>

      <div class="modal-section">
        <h4>Links &amp; Privacy</h4>
        <div class="card-links">
          <a class="mini-link" href="privacy.html?app=${p.id}">View Privacy Policy ↗</a>
          ${p.repoUrl ? `<a class="mini-link" href="${p.repoUrl}" target="_blank" rel="noopener">Open GitHub Repository ↗</a>` : ""}
          ${p.releasesUrl ? `<a class="mini-link" href="${p.releasesUrl}" target="_blank" rel="noopener">Download Latest Release ↗</a>` : ""}
        </div>
      </div>
    `;

    els.detailModal.classList.remove("hidden");
  }

  function closeModal() {
    els.detailModal.classList.add("hidden");
  }

  function render() {
    const list = getFilteredProjects();
    const isEmpty = list.length === 0;

    els.emptyState.classList.toggle("hidden", !isEmpty);
    els.gridView.classList.toggle("hidden", isEmpty || state.view !== "grid");
    els.tableView.classList.toggle("hidden", isEmpty || state.view !== "table");
    els.schemasView.classList.toggle("hidden", isEmpty || state.view !== "schemas");

    if (!isEmpty) {
      if (state.view === "grid") renderGrid(list);
      else if (state.view === "table") renderMatrix(list);
      else renderSchemas(list);
    }
  }

  // Event Listeners
  els.searchInput.addEventListener("input", (e) => {
    state.search = e.target.value;
    render();
  });

  els.sortSelect.addEventListener("change", (e) => {
    state.sort = e.target.value;
    render();
  });

  els.filterPills.addEventListener("click", (e) => {
    const btn = e.target.closest(".pill");
    if (!btn) return;
    state.category = btn.dataset.cat;
    renderFilterPills();
    render();
  });

  document.querySelectorAll(".view-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".view-btn").forEach((b) => {
        b.classList.remove("active");
        b.setAttribute("aria-selected", "false");
      });
      btn.classList.add("active");
      btn.setAttribute("aria-selected", "true");
      state.view = btn.dataset.view;
      render();
    });
  });

  els.gridView.addEventListener("click", (e) => {
    const card = e.target.closest(".project-card");
    if (card) openModal(card.dataset.id);
  });

  els.gridView.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      const card = e.target.closest(".project-card");
      if (card) {
        e.preventDefault();
        openModal(card.dataset.id);
      }
    }
  });

  els.matrixBody.addEventListener("click", (e) => {
    const row = e.target.closest("tr");
    if (row) openModal(row.dataset.id);
  });

  els.resetFiltersBtn.addEventListener("click", () => {
    state.search = "";
    state.category = "All";
    els.searchInput.value = "";
    renderFilterPills();
    render();
  });

  els.closeModalBtn.addEventListener("click", closeModal);
  els.detailModal.addEventListener("click", (e) => {
    if (e.target === els.detailModal) closeModal();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !els.detailModal.classList.contains("hidden")) {
      closeModal();
    }
  });

  els.themeToggle.addEventListener("click", () => {
    state.theme = state.theme === "dark" ? "light" : "dark";
    applyTheme(state.theme);
  });

  // Init
  applyTheme(state.theme);
  renderStats();
  renderFilterPills();
  render();
})();

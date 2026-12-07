// 黑苹果驱动链接集 - 交互逻辑

(function () {
  "use strict";

  const grid = document.getElementById("linksGrid");
  const emptyState = document.getElementById("emptyState");
  const resultCount = document.getElementById("resultCount");
  const searchInput = document.getElementById("searchInput");
  const filterContainer = document.getElementById("filters");

  // 状态
  let currentCategory = "all";
  let currentSearch = "";

  // ===== 渲染来源统计 =====
  function renderSourceStats() {
    const container = document.getElementById("sourceStatsList");
    if (!container) return;

    const counts = {};
    DRIVER_DATA.forEach((item) => {
      const source = item.source;
      counts[source] = (counts[source] || 0) + 1;
    });

    const total = DRIVER_DATA.length;
    const entries = Object.entries(counts).sort((a, b) => b[1] - a[1]);

    container.innerHTML = "";
    const fragment = document.createDocumentFragment();
    entries.forEach((entry) => {
      const source = entry[0];
      const count = entry[1];
      const percent = total ? Math.round((count / total) * 100) : 0;

      const row = document.createElement("div");
      row.className = "source-stat-row";
      row.innerHTML =
        '<div class="source-stat-head">' +
        '  <span class="source-stat-name">' +
        escapeHtml(source) +
        "</span>" +
        '  <span class="source-stat-count">' +
        count +
        ' <em>' +
        percent +
        "%</em></span>" +
        "</div>" +
        '<div class="source-stat-bar">' +
        '  <span class="source-stat-fill" style="width:' +
        percent +
        '%"></span>' +
        "</div>";
      fragment.appendChild(row);
    });

    container.appendChild(fragment);
  }

  // ===== 来源统计折叠切换 =====
  function setupSourceStatsToggle() {
    const toggle = document.getElementById("sourceStatsToggle");
    const list = document.getElementById("sourceStatsList");
    if (!toggle || !list) return;

    const label = toggle.querySelector(".toggle-label");

    toggle.addEventListener("click", () => {
      const expanded = toggle.getAttribute("aria-expanded") === "true";
      if (expanded) {
        list.hidden = true;
        toggle.setAttribute("aria-expanded", "false");
      } else {
        list.hidden = false;
        toggle.setAttribute("aria-expanded", "true");
      }
      if (label) {
        label.textContent = expanded ? "展开明细" : "收起明细";
      }
    });
  }

  // ===== 渲染分类按钮 =====
  function renderFilters() {
    const categories = Object.keys(CATEGORY_NAMES);
    const fragment = document.createDocumentFragment();

    categories.forEach((key) => {
      const btn = document.createElement("button");
      btn.className = "filter-btn";
      btn.dataset.category = key;
      btn.textContent = CATEGORY_NAMES[key];
      fragment.appendChild(btn);
    });

    filterContainer.appendChild(fragment);
  }

  // ===== 转义 HTML，防止注入 =====
  function escapeHtml(str) {
    const div = document.createElement("div");
    div.textContent = str;
    return div.innerHTML;
  }

  // ===== 渲染卡片列表 =====
  function render() {
    const keyword = currentSearch.trim().toLowerCase();

    const filtered = DRIVER_DATA.filter((item) => {
      // 分类过滤
      const matchCategory =
        currentCategory === "all" || item.category === currentCategory;

      // 搜索过滤（名称、描述、来源、URL）
      const haystack = [
        item.name,
        item.description,
        item.source,
        item.url,
        CATEGORY_NAMES[item.category]
      ]
        .join(" ")
        .toLowerCase();

      const matchSearch = !keyword || haystack.includes(keyword);

      return matchCategory && matchSearch;
    });

    resultCount.textContent = `共 ${filtered.length} 条链接`;

    // 清空旧卡片
    grid.innerHTML = "";

    if (filtered.length === 0) {
      emptyState.hidden = false;
      return;
    }

    emptyState.hidden = true;

    const fragment = document.createDocumentFragment();

    filtered.forEach((item) => {
      const card = document.createElement("article");
      card.className = "link-card";

      const tagClass = CATEGORY_TAG_CLASS[item.category] || "tag-misc";
      const tagName = CATEGORY_NAMES[item.category] || "其他";

      card.innerHTML =
        '<div class="card-header">' +
        '  <span class="card-title">' +
        escapeHtml(item.name) +
        "</span>" +
        '  <span class="card-tag ' +
        tagClass +
        '">' +
        escapeHtml(tagName) +
        "</span>" +
        "</div>" +
        '<p class="card-description">' +
        escapeHtml(item.description) +
        "</p>" +
        '<div class="card-footer">' +
        '  <span class="card-source">' +
        escapeHtml(item.source) +
        "</span>" +
        '  <a class="card-link" href="' +
        escapeHtml(item.url) +
        '" target="_blank" rel="noopener noreferrer">访问链接 →</a>' +
        "</div>";

      fragment.appendChild(card);
    });

    grid.appendChild(fragment);
  }

  // ===== 事件绑定 =====
  // 分类筛选
  filterContainer.addEventListener("click", function (e) {
    const btn = e.target.closest(".filter-btn");
    if (!btn) return;

    filterContainer.querySelectorAll(".filter-btn").forEach((b) => {
      b.classList.remove("active");
    });
    btn.classList.add("active");
    currentCategory = btn.dataset.category;
    render();
  });

  // 搜索（带防抖）
  let debounceTimer;
  searchInput.addEventListener("input", function (e) {
    clearTimeout(debounceTimer);
    debounceTimer = setTimeout(() => {
      currentSearch = e.target.value;
      render();
    }, 200);
  });

  // ===== 初始化 =====
  document.getElementById("year").textContent = new Date().getFullYear();
  renderSourceStats();
  renderFilters();
  render();
  setupSourceStatsToggle();
})();

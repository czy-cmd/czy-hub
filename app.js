/* ===== czy 转接站 · 数据与交互 ===== */
(function () {
  "use strict";

  /* ---------- 项目数据 ---------- */
  const WP = "https://htmlpreview.github.io/?https://github.com/czy-cmd/";
  const wugang = (v) => WP + "wugang/blob/main/" + v + "/index.html";

  const PROJECTS = [
    {
      name: "码头 · 清夜", rank: 53982, author: "czy-cmd", badge: "更新",
      versions: [
        { label: "1.0", url: "https://czy-cmd.github.io/clean-night/1.0/" },
        { label: "2.0", url: "https://czy-cmd.github.io/clean-night/2.0/" },
        { label: "3.0", url: "https://czy-cmd.github.io/clean-night/3.0/" },
        { label: "4.0", url: "https://czy-cmd.github.io/clean-night/4.0/" }
      ]
    },
    {
      name: "雾港", rank: 39464, author: "czy-cmd",
      versions: [
        { label: "1.0", url: wugang("1.0") },
        { label: "2.0", url: wugang("2.0") },
        { label: "3.0", url: wugang("3.0") },
        { label: "4.0", url: wugang("4.0") },
        { label: "5.0", url: "https://czy-cmd.github.io/wugang/5.0/" },
        { label: "5.2", url: "https://czy-cmd.github.io/wugang/5.2/" },
        { label: "6.0", url: "https://czy-cmd.github.io/wugang/6.0/" },
        { label: "6.2", status: "规划中" }
      ]
    },
    {
      name: "方块冲刺", rank: 23980, author: "czy-cmd",
      versions: [
        { label: "2.1.5", links: [
          { label: "GitHub", url: WP + "Cube-Dash/blob/main/%E6%96%B9%E5%9D%97%E5%86%B2%E5%88%BAv2.1.5/%E6%96%B9%E5%9D%97%E5%86%B2%E5%88%BA2.1.5.html" }
        ]},
        { label: "2.1.6", links: [
          { label: "WorkBuddy", url: "https://wbapp-n26s0ofykrynokz16hzww7.app.workbuddy.host/?sharecode=JJBLGZKQ5U" },
          { label: "GitHub", url: "https://czy-cmd.github.io/Cube-Dash/" }
        ]}
      ]
    },
    {
      name: "跃升计划", rank: 21908, author: "czy-cmd",
      versions: ["1.0", "2.0", "2.1", "3.0", "3.1", "3.2", "4.0", "5.0"].map((v) => ({
        label: v,
        url: "https://czy-cmd.github.io/yuesheng-plan/" + v + "/"
      })).concat([{ label: "6.0", status: "草案未通过" }])
    },
    { name: "纸上生花（信息课作业）", rank: 19098, author: "czy-cmd", versions: [
      { label: "选端页", url: "https://czy-cmd.github.io/traditional-cuts/" },
      { label: "1.0", url: "https://czy-cmd.github.io/traditional-cuts/1.0/" },
      { label: "2.0", url: "https://czy-cmd.github.io/traditional-cuts/2.0/" },
      { label: "3.0", url: "https://czy-cmd.github.io/traditional-cuts/3.0/" },
      { label: "4.0", url: "https://czy-cmd.github.io/traditional-cuts/4.0/" },
      { label: "5.0", url: "https://czy-cmd.github.io/traditional-cuts/5.0/" },
      { label: "6.0", url: "https://czy-cmd.github.io/traditional-cuts/6.0/" }
    ]},
    {
      name: "闪点协议", rank: 12000, author: "czy-cmd",
      versions: [
        { label: "1.0", url: "https://czy-cmd.github.io/Flash-Point/" },
        { label: "2.0", status: "修改中" }
      ]
    },
    { name: "武士刃-丐版", rank: 9200, author: "Xiaobei", versions: [
      { label: "1.0", url: "https://czy-cmd.github.io/wushiren/" }
    ]},
    { name: "冬夜 · 造神计划", rank: 7900, author: "czy-cmd", versions: [
      { label: "预览：v0.0.1 - snapshot 1", preview: true, url: "https://czy-cmd.github.io/winter-god/1.0-test/" },
      { label: "1.0", status: "制作中" }
    ]},
    { name: "AXIOM", rank: 7400, author: "czy-cmd", versions: [
      { label: "1.0", url: "https://czy-cmd.github.io/AXIOM-K4/" }
    ]},
    { name: "极域脱控器下载", rank: 7000, author: "czy-cmd", versions: [
      { label: "1.0", url: "https://czy-cmd.github.io/jiyu-closed/" }
    ]},
    { name: "表扬信验证", rank: 4467, author: "czy-cmd", versions: [
      { label: "1.0", url: "https://czy-cmd.github.io/midclass/" }
    ]},
    { name: "“虚拟”读后闯关", rank: 2600, author: "czy-cmd", versions: [
      { label: "1.0", url: "https://czy-cmd.github.io/after-reading/" }
    ]},
    { name: "气温曲线与降水量柱状图 · 分布类型判断", rank: 2142, author: "czy-cmd", versions: [
      { label: "1.0", url: "https://czy-cmd.github.io/geography-test/" }
    ]},
    { name: "数据加密", rank: 2000, author: "czy-cmd", versions: [
      { label: "1.0", url: "https://czy-cmd.github.io/encryption/" }
    ]},
    { name: "HTML 速查手册", rank: 42, author: "czy-cmd", versions: [
      { label: "1.0", url: "https://czy-cmd.github.io/about-html5/" }
    ]}
  ];

  const $ = (s) => document.querySelector(s);

  /* ---------- 主界面 ---------- */
  function showApp() {
    $("#app").classList.add("show");
  }

  function renderBlocks() {
    const list = $("#list");
    const count = $("#count");
    count.textContent = "共 " + PROJECTS.length + " 个项目";
    list.innerHTML = "";

    PROJECTS.forEach((p) => {
      const block = document.createElement("button");
      block.className = "block";
      block.type = "button";

      const nm = document.createElement("div");
      nm.className = "nm";
      nm.textContent = p.name;
      block.appendChild(nm);

      const flame = document.createElement("div");
      flame.className = "flame";
      flame.textContent = "🔥 " + p.rank;
      block.appendChild(flame);

      const author = document.createElement("div");
      author.className = "author";
      author.textContent = "作者：" + p.author;
      block.appendChild(author);

      if (p.badge) {
        const st = document.createElement("span");
        st.className = "sticker-new";
        st.textContent = p.badge;
        block.appendChild(st);
      }

      block.addEventListener("click", () => openModal(p));
      list.appendChild(block);
    });
  }

  function renderRank() {
    const list = $("#rank-list");
    if (!list) return;
    list.innerHTML = "";

    const table = document.createElement("table");
    table.className = "rank-table";

    const thead = document.createElement("thead");
    const hr = document.createElement("tr");
    ["排名", "项目", "热度", ""].forEach((h) => {
      const th = document.createElement("th");
      th.textContent = h;
      hr.appendChild(th);
    });
    thead.appendChild(hr);
    table.appendChild(thead);

    const tbody = document.createElement("tbody");
    PROJECTS.forEach((p, i) => {
      const tr = document.createElement("tr");
      const tdIdx = document.createElement("td");
      tdIdx.className = "td-idx";
      tdIdx.textContent = i + 1;
      const tdName = document.createElement("td");
      tdName.className = "td-name";
      tdName.textContent = p.name;
      const tdFlame = document.createElement("td");
      tdFlame.className = "td-flame";
      tdFlame.textContent = "🔥 " + p.rank;
      const tdAct = document.createElement("td");
      tdAct.className = "td-act";
      const btn = document.createElement("button");
      btn.className = "open-btn";
      btn.textContent = "打开";
      btn.addEventListener("click", () => openModal(p));
      tdAct.appendChild(btn);
      tr.appendChild(tdIdx);
      tr.appendChild(tdName);
      tr.appendChild(tdFlame);
      tr.appendChild(tdAct);
      tbody.appendChild(tr);
    });
    table.appendChild(tbody);
    list.appendChild(table);
  }

  /* ---------- 版本选择弹窗 ---------- */
  function openModal(p) {
    $("#modal-title").textContent = p.name;
    const body = $("#modal-body");
    body.innerHTML = "";
    p.versions.forEach((v) => {
      const row = document.createElement("div");
      row.className = "ver" + (v.status ? " in-dev" : "");

      const label = document.createElement("div");
      label.className = "v-label";
      label.textContent = v.label;
      if (!v.status) {
        const small = document.createElement("small");
        small.textContent = "版本";
        label.appendChild(small);
      }
      row.appendChild(label);

      if (v.status) {
        const tag = document.createElement("span");
        tag.className = "v-status";
        tag.textContent = v.status;
        row.appendChild(tag);
      } else {
        const linksWrap = document.createElement("div");
        linksWrap.className = "v-links";

        if (v.links) {
          v.links.forEach((lk) => {
            const a = document.createElement("span");
            a.className = "v-link " + (lk.label === "WorkBuddy" ? "wb" : "gh");
            a.textContent = lk.label;
            a.addEventListener("click", () => window.open(lk.url, "_blank", "noopener"));
            linksWrap.appendChild(a);
          });
        } else if (v.preview) {
          const a = document.createElement("span");
          a.className = "v-link pv";
          a.textContent = "查看";
          a.addEventListener("click", () => openPreview(v.url));
          linksWrap.appendChild(a);
        } else if (v.url) {
          const a = document.createElement("span");
          a.className = "v-link";
          a.textContent = "前往";
          a.addEventListener("click", () => window.open(v.url, "_blank", "noopener"));
          linksWrap.appendChild(a);
        }
        row.appendChild(linksWrap);
      }
      body.appendChild(row);
    });

    $("#modal").classList.add("show");
  }

  function closeModal() {
    $("#modal").classList.remove("show");
  }

  let previewUrl = "";

  function openPreview(url) {
    previewUrl = url || "";
    $("#preview-modal").classList.add("show");
  }

  function closePreview() {
    $("#preview-modal").classList.remove("show");
  }

  /* ---------- 初始化 ---------- */
  function init() {
    if (window.TERMS) {
      $("#ag-user").innerHTML = window.TERMS.user;
      $("#ag-privacy").innerHTML = window.TERMS.privacy;
    }
    renderBlocks();
    renderRank();

    $(".modal-close").addEventListener("click", closeModal);
    $("#modal").addEventListener("click", (e) => {
      if (e.target === $("#modal")) closeModal();
    });

    $("#pv-think").addEventListener("click", closePreview);
    $("#pv-go").addEventListener("click", () => {
      const u = previewUrl;
      closePreview();
      if (u) window.open(u, "_blank", "noopener");
    });
    $("#preview-modal").addEventListener("click", (e) => {
      if (e.target === $("#preview-modal")) closePreview();
    });

    document.querySelectorAll(".side-item").forEach((btn) => {
      btn.addEventListener("click", () => {
        document.querySelectorAll(".side-item").forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        const page = btn.dataset.page;
        ["web", "rank", "about"].forEach((p) => {
          $("#page-" + p).classList.toggle("active", page === p);
        });
      });
    });

    $("#about-terms").addEventListener("click", () => {
      $("#agreement").classList.add("show");
    });
    $("#ag-close").addEventListener("click", () => {
      $("#agreement").classList.remove("show");
    });

    showApp();
  }

  document.addEventListener("DOMContentLoaded", init);
})();

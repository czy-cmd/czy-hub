/* ===== czy 转接站 · 数据与交互 ===== */
(function () {
  "use strict";

  /* ---------- 项目数据 ---------- */
  const WP = "https://htmlpreview.github.io/?https://github.com/czy-cmd/";
  const wugang = (v) => WP + "wugang/blob/main/" + v + "/index.html";

  const PROJECTS = [
    {
      name: "码头 · 清夜",
      rank: 47982,
      isNew: true,
      versions: ["1.0", "2.0"].map((v) => ({
        label: v,
        url: "https://czy-cmd.github.io/clean-night/" + v + "/"
      }))
    },
    {
      name: "雾港",
      rank: 39764,
      versions: [
        { label: "1.0", url: wugang("1.0") },
        { label: "2.0", url: wugang("2.0") },
        { label: "3.0", url: wugang("3.0") },
        { label: "4.0", url: wugang("4.0") },
        { label: "5.0", url: "https://czy-cmd.github.io/wugang/5.0/" },
        { label: "5.2", url: "https://czy-cmd.github.io/wugang/5.2/" },
        { label: "6.0", url: "https://czy-cmd.github.io/wugang/6.0/" }
      ]
    },
    {
      name: "方块冲刺",
      rank: 23980,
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
      name: "跃升计划",
      rank: 21908,
      versions: ["1.0", "2.0", "2.1", "3.0", "3.1", "3.2", "4.0", "5.0"].map((v) => ({
        label: v,
        url: "https://czy-cmd.github.io/yuesheng-plan/" + v + "/"
      }))
    },
    { name: "闪点协议", rank: 12000, url: "https://czy-cmd.github.io/Flash-Point/" },
    { name: "AXIOM", rank: 7400, url: "https://czy-cmd.github.io/AXIOM-K4/" },
    { name: "表扬信验证", rank: 4467, url: "https://czy-cmd.github.io/midclass/" },
    { name: "武士刃-丐版（非原创）", rank: 3200, url: "https://czy-cmd.github.io/wushiren/" }
  ];

  const AGREED_KEY = "czyhub.agreed.v1";

  const $ = (s) => document.querySelector(s);

  /* ---------- 协议签署 ---------- */
  function bindAgreement() {
    const scroll = $(".ag-scroll");
    const check = $("#ag-check");
    const btn = $("#ag-btn");
    const tips = $("#ag-tips");

    function onScroll() {
      const bottom = scroll.scrollHeight - scroll.clientHeight - scroll.scrollTop < 24;
      if (bottom) {
        check.disabled = false;
        tips.textContent = "已阅读至底部，可勾选同意";
        tips.classList.add("ok");
      }
    }
    scroll.addEventListener("scroll", onScroll);
    onScroll();

    function onCheck() {
      btn.classList.toggle("on", check.checked);
      btn.disabled = !check.checked;
    }
    check.addEventListener("change", onCheck);

    btn.addEventListener("click", () => {
      if (!check.checked) return;
      localStorage.setItem(AGREED_KEY, "1");
      $("#agreement").classList.remove("show");
      showApp();
    });
  }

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
      const block = document.createElement("a");
      block.className = "block";
      const nm = document.createElement("div");
      nm.className = "nm";
      nm.textContent = p.name;
      block.appendChild(nm);

      const flame = document.createElement("div");
      flame.className = "flame";
      flame.textContent = "🔥 " + p.rank;
      block.appendChild(flame);

      if (p.isNew) {
        const st = document.createElement("span");
        st.className = "sticker-new";
        st.textContent = "新";
        block.appendChild(st);
      }

      if (p.versions) {
        const pick = document.createElement("span");
        pick.className = "pick";
        pick.textContent = "未选择版本";
        block.appendChild(pick);
        block.href = "javascript:void(0)";
        block.addEventListener("click", (e) => {
          e.preventDefault();
          openModal(p);
        });
      } else {
        const line = document.createElement("div");
        line.className = "line url";
        line.textContent = p.url;
        block.appendChild(line);
        block.href = p.url;
        block.target = "_blank";
        block.rel = "noopener";
      }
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
      btn.addEventListener("click", () => {
        if (p.versions) {
          openModal(p);
        } else {
          window.open(p.url, "_blank", "noopener");
        }
      });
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
      row.className = "ver";

      const label = document.createElement("div");
      label.className = "v-label";
      label.textContent = v.label;
      const small = document.createElement("small");
      small.textContent = "版本";
      label.appendChild(small);
      row.appendChild(label);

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
      } else if (v.url) {
        const a = document.createElement("span");
        a.className = "v-link";
        a.textContent = "前往";
        a.addEventListener("click", () => window.open(v.url, "_blank", "noopener"));
        linksWrap.appendChild(a);
      }
      row.appendChild(linksWrap);
      body.appendChild(row);
    });

    $("#modal").classList.add("show");
  }

  function closeModal() {
    $("#modal").classList.remove("show");
  }

  /* ---------- 初始化 ---------- */
  function init() {
    if (window.TERMS) {
      $("#ag-user").innerHTML = window.TERMS.user;
      $("#ag-privacy").innerHTML = window.TERMS.privacy;
    }
    renderBlocks();
    renderRank();
    bindAgreement();

    $(".modal-close").addEventListener("click", closeModal);
    $("#modal").addEventListener("click", (e) => {
      if (e.target === $("#modal")) closeModal();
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

    $("#btn-review").addEventListener("click", () => {
      $("#agreement").classList.add("show");
    });
    $("#ag-close").addEventListener("click", () => {
      if (localStorage.getItem(AGREED_KEY) === "1") {
        $("#agreement").classList.remove("show");
        showApp();
      }
    });

    if (localStorage.getItem(AGREED_KEY) === "1") {
      showApp();
    } else {
      $("#agreement").classList.add("show");
    }
  }

  document.addEventListener("DOMContentLoaded", init);
})();

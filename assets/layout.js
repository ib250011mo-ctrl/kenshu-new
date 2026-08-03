/* ==========================================================================
   KenshuLink — 共通レイアウト（ヘッダー / フッター）
   全ページで <div id="site-header"></div> / <div id="site-footer"></div>
   を用意すれば、ここから自動的に描画される。
   ========================================================================== */

const NAV_LINKS = [
  { href: "index.html", label: "トップ" },
  { href: "instructors.html", label: "講師を探す" },
  { href: "mypage.html", label: "マイページ" },
];

function renderHeader(activeHref) {
  const el = document.getElementById("site-header");
  if (!el) return;

  const navHtml = NAV_LINKS.map(link => `
    <a class="main-nav__link ${link.href === activeHref ? "is-active" : ""}" href="${link.href}">
      ${link.label}
    </a>
  `).join("");

  el.innerHTML = `
    <div class="site-header__inner">
      <a class="brand" href="index.html">
        <span class="hanko hanko--logo" aria-hidden="true">研</span>
        <span>
          <span class="brand__name">ケンシュウリンク</span>
          <span class="brand__sub">KENSHU LINK — Bサービス</span>
        </span>
      </a>

      <nav class="main-nav" aria-label="メインナビゲーション">
        ${navHtml}
      </nav>

      <div class="header-actions" id="headerActions"></div>
    </div>
  `;

  renderHeaderActions();
  document.addEventListener("kenshulink:authchange", renderHeaderActions);
}

function renderHeaderActions() {
  const el = document.getElementById("headerActions");
  if (!el) return;
  const user = typeof getCurrentUser === "function" ? getCurrentUser() : null;

  if (!user) {
    el.innerHTML = `
      <a class="btn btn--ghost" href="login.html">ログイン</a>
      <a class="btn btn--primary" href="register.html">無料登録</a>
      <button class="nav-toggle" aria-label="メニューを開く"><span></span></button>
    `;
    return;
  }

  const roleLabel = ROLE_META[user.role]?.label || "";
  el.innerHTML = `
    <a class="header-user" href="mypage.html">
      <span class="hanko hanko--role" aria-hidden="true" style="width:26px;height:26px;font-size:12px;">${roleLabel.slice(0,1)}</span>
      <span class="header-user__name">${user.name}</span>
    </a>
    <button class="nav-toggle" aria-label="メニューを開く"><span></span></button>
  `;
}

function renderFooter() {
  const el = document.getElementById("site-footer");
  if (!el) return;

  el.innerHTML = `
    <div class="site-footer__inner">
      <div>
        <div class="brand">
          <span class="hanko hanko--logo" aria-hidden="true" style="width:32px;height:32px;font-size:15px;">研</span>
          <span class="brand__name" style="font-size:16px;">ケンシュウリンク</span>
        </div>
        <p class="site-footer__copy">© 2026 KenshuLink（Bサービス）— 研修講師 × 企業・個人マッチング</p>
      </div>
      <div class="site-footer__links">
        <a href="#">利用規約</a>
        <a href="#">プライバシーポリシー</a>
        <a href="#">お問い合わせ</a>
        <a href="#">運営会社</a>
      </div>
    </div>
  `;
}

function showToast(message, duration = 2600) {
  let toast = document.querySelector(".toast");
  if (!toast) {
    toast = document.createElement("div");
    toast.className = "toast";
    document.body.appendChild(toast);
  }
  toast.textContent = message;
  toast.classList.add("is-visible");
  clearTimeout(toast._timer);
  toast._timer = setTimeout(() => toast.classList.remove("is-visible"), duration);
}

document.addEventListener("DOMContentLoaded", () => {
  const page = document.body.dataset.activeNav || "";
  renderHeader(page);
  renderFooter();
});

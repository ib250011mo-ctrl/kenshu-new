/* ==========================================================================
   KenshuLink — デモ用ログイン状態管理
   ステップ④で Supabase Auth に接続するまでの仮の状態管理。
   sessionStorage に { role, name } を保存し、ページ間で共有する。
   ========================================================================== */

const AUTH_STORAGE_KEY = "kenshulink_demo_user";

const ROLE_META = {
  instructor: { label: "講師", sample: "田中 陽子（デモ）" },
  business:   { label: "企業", sample: "株式会社サンプル（デモ）" },
  individual: { label: "個人", sample: "山田 太郎（デモ）" },
};

function getCurrentUser() {
  try {
    const raw = sessionStorage.getItem(AUTH_STORAGE_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

function setDemoUser(role) {
  if (!role) {
    sessionStorage.removeItem(AUTH_STORAGE_KEY);
  } else {
    sessionStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify({
      role,
      name: ROLE_META[role].sample,
    }));
  }
  document.dispatchEvent(new CustomEvent("kenshulink:authchange"));
}

/* --- 開発用：ログイン状態切替ウィジェット --- */
function renderDemoAuthSwitcher() {
  const wrap = document.createElement("div");
  wrap.className = "demo-switcher";
  wrap.innerHTML = `
    <div class="demo-switcher__label">デモ用ログイン状態（開発確認用）</div>
    <div class="demo-switcher__buttons">
      <button type="button" data-role="">ゲスト</button>
      <button type="button" data-role="business">企業</button>
      <button type="button" data-role="individual">個人</button>
      <button type="button" data-role="instructor">講師</button>
    </div>
  `;
  document.body.appendChild(wrap);

  function syncActive() {
    const user = getCurrentUser();
    wrap.querySelectorAll("button").forEach(btn => {
      btn.classList.toggle("is-active", (btn.dataset.role || null) === (user ? user.role : null));
    });
  }

  wrap.querySelectorAll("button").forEach(btn => {
    btn.addEventListener("click", () => {
      setDemoUser(btn.dataset.role || null);
      syncActive();
    });
  });

  document.addEventListener("kenshulink:authchange", syncActive);
  syncActive();
}

document.addEventListener("DOMContentLoaded", renderDemoAuthSwitcher);

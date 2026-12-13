import { LitElement as o, css as s, html as r } from "lit";
const i = class i extends o {
  constructor() {
    super(), this.scrollTargets = [], this.animationFrame = 0, this.config = {};
  }
  connectedCallback() {
    super.connectedCallback(), this.addGlobalStyles();
  }
  addGlobalStyles() {
    if (document.getElementById("creed-header-global-styles")) return;
    const e = document.createElement("style");
    e.id = "creed-header-global-styles", e.textContent = `
      .component-card {
        min-height: 0 !important;
        background: transparent !important;
      }

      creed-header {
        display: block !important;
        min-height: 0 !important;
        height: 0 !important;
        overflow: visible !important;
        background: transparent !important;
      }
    `, document.head.appendChild(e);
  }
  get settings() {
    if (typeof this.config == "string")
      try {
        return JSON.parse(this.config);
      } catch {
        return {};
      }
    return this.config ?? {};
  }
  getValue(e, t) {
    const n = this.settings[e];
    return n == null || n === "" ? t : String(n);
  }
  firstUpdated() {
    this.scrollHandler = () => {
      this.animationFrame && cancelAnimationFrame(this.animationFrame), this.animationFrame = requestAnimationFrame(() => {
        this.syncNav();
      });
    }, window.addEventListener("scroll", this.scrollHandler, {
      passive: !0
    }), document.addEventListener("scroll", this.scrollHandler, {
      passive: !0,
      capture: !0
    }), this.syncNav();
  }
  disconnectedCallback() {
    super.disconnectedCallback(), this.scrollHandler && (window.removeEventListener("scroll", this.scrollHandler), document.removeEventListener(
      "scroll",
      this.scrollHandler,
      !0
    )), this.animationFrame && cancelAnimationFrame(this.animationFrame);
  }
  /**
   * تحديد موضع التمرير وتفعيل التمويه.
   */
  syncNav() {
    const e = this.renderRoot.querySelector(".nav");
    if (!e) return;
    const t = Math.max(
      window.scrollY || 0,
      document.documentElement.scrollTop || 0,
      document.body.scrollTop || 0
    );
    e.classList.toggle("scrolled", t > 24);
  }
  /**
   * الانتقال إلى بداية الصفحة بسلاسة.
   */
  handleLogoClick(e) {
    e.preventDefault(), window.scrollTo({
      top: 0,
      behavior: "smooth"
    }), history.replaceState(
      null,
      "",
      window.location.pathname + window.location.search
    );
  }
  render() {
    const e = this.getValue("header_logo_url", "").trim(), t = this.getValue("header_brand_name", "").trim(), n = this.getValue(
      "header_menu_text_color",
      "#ebe1ff"
    );
    return r`
      <header
        class="nav"
        style=${`--header-menu-text: ${n};`}
      >
        <div class="nav-inner">
          ${e ? r`
                <a
                  class="brand"
                  href="#top"
                  aria-label=${t || "العودة إلى بداية الصفحة"}
                  @click=${this.handleLogoClick}
                >
                  <img
                    class="brand-logo"
                    src=${e}
                    alt=${t || "الشعار"}
                  />

                  ${t ? r`
                        <span class="brand-name">
                          ${t}
                        </span>
                      ` : ""}
                </a>
              ` : ""}
        </div>
      </header>
    `;
  }
};
i.properties = {
  config: { type: Object }
}, i.styles = s`
    :host {
      display: block;
      width: 100%;
      height: 0;
      min-height: 0;
      direction: rtl;
      position: relative;
      z-index: 10000;
      overflow: visible;
      background: transparent;
    }

    * {
      box-sizing: border-box;
    }

    .nav {
      position: fixed;
      top: 0;
      left: 0;
      right: 0;
      z-index: 10000;
      width: 100%;
      padding: 14px 20px;
      background: transparent;
      border-bottom: 1px solid transparent;

      backdrop-filter: none;
      -webkit-backdrop-filter: none;

      transition:
        backdrop-filter 0.35s ease,
        -webkit-backdrop-filter 0.35s ease;
    }

    .nav.scrolled {
      backdrop-filter: blur(40px);
      -webkit-backdrop-filter: blur(40px);
    }

    .nav-inner {
      display: flex;
      align-items: center;
      justify-content: center;
      width: 100%;
      max-width: 1240px;
      min-height: 48px;
      margin-inline: auto;
    }

    .brand {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      gap: 10px;
      max-width: 100%;
      color: var(--header-menu-text, #ebe1ff);
      text-decoration: none;
      cursor: pointer;
      transition: opacity 0.25s ease;
    }

    .brand:hover {
      opacity: 0.8;
    }

    .brand-logo {
      display: block;
      width: auto;
      max-width: 150px;
      max-height: 52px;
      object-fit: contain;
    }

    .brand-name {
      display: inline-block;
      color: var(--header-menu-text, #ebe1ff);
      font-size: 16px;
      font-weight: 700;
      white-space: nowrap;
    }

    @media (max-width: 720px) {
      .nav {
        padding: 10px 12px;
      }

      .nav-inner {
        min-height: 42px;
      }

      .brand {
        gap: 7px;
      }

      .brand-logo {
        max-width: 110px;
        max-height: 42px;
      }

      .brand-name {
        font-size: 13px;
      }
    }

    @media (max-width: 380px) {
      .brand-logo {
        max-width: 90px;
        max-height: 36px;
      }

      .brand-name {
        font-size: 12px;
      }
    }

    @media (prefers-reduced-motion: reduce) {
      .nav,
      .brand {
        transition: none;
      }
    }
  `;
let a = i;
typeof a < "u" && a.registerSallaComponent("salla-creed-header");
export {
  a as default
};

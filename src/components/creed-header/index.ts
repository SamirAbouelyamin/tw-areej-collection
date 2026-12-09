
import { css, html, LitElement } from "lit";

interface HeaderConfig {
  [key: string]: unknown;
}

export default class CreedHeader extends LitElement {
  static properties = {
    config: { type: Object },
  };

  declare config: HeaderConfig | string | undefined;

  private scrollHandler?: () => void;
  private scrollTargets: EventTarget[] = [];
  private animationFrame = 0;

  constructor() {
    super();
    this.config = {};
  }

  connectedCallback() {
    super.connectedCallback();
    this.addGlobalStyles();
  }

  private addGlobalStyles() {
    if (document.getElementById("creed-header-global-styles")) return;

    const style = document.createElement("style");
    style.id = "creed-header-global-styles";

    style.textContent = `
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
    `;

    document.head.appendChild(style);
  }

  private get settings(): HeaderConfig {
    if (typeof this.config === "string") {
      try {
        return JSON.parse(this.config);
      } catch {
        return {};
      }
    }

    return this.config ?? {};
  }

  private getValue(key: string, fallback: string): string {
    const value = this.settings[key];

    if (value === undefined || value === null || value === "") {
      return fallback;
    }

    return String(value);
  }

  static styles = css`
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

  firstUpdated() {
    this.scrollHandler = () => {
      if (this.animationFrame) {
        cancelAnimationFrame(this.animationFrame);
      }

      this.animationFrame = requestAnimationFrame(() => {
        this.syncNav();
      });
    };

    // مراقبة تمرير الصفحة.
    window.addEventListener("scroll", this.scrollHandler, {
      passive: true,
    });

    // مراقبة التمرير داخل العناصر القابلة للتمرير.
    document.addEventListener("scroll", this.scrollHandler, {
      passive: true,
      capture: true,
    });

    this.syncNav();
  }

  disconnectedCallback() {
    super.disconnectedCallback();

    if (this.scrollHandler) {
      window.removeEventListener("scroll", this.scrollHandler);

      document.removeEventListener(
        "scroll",
        this.scrollHandler,
        true
      );
    }

    if (this.animationFrame) {
      cancelAnimationFrame(this.animationFrame);
    }
  }

  /**
   * تحديد موضع التمرير وتفعيل التمويه.
   */
  private syncNav() {
    const nav = this.renderRoot.querySelector(".nav") as HTMLElement | null;

    if (!nav) return;

    const scrollPosition = Math.max(
      window.scrollY || 0,
      document.documentElement.scrollTop || 0,
      document.body.scrollTop || 0
    );

    nav.classList.toggle("scrolled", scrollPosition > 24);
  }

  /**
   * الانتقال إلى بداية الصفحة بسلاسة.
   */
  private handleLogoClick(event: Event) {
    event.preventDefault();

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });

    history.replaceState(
      null,
      "",
      window.location.pathname + window.location.search
    );
  }

  render() {
    const logoUrl = this.getValue("header_logo_url", "").trim();
    const brandName = this.getValue("header_brand_name", "").trim();

    const textColor = this.getValue(
      "header_menu_text_color",
      "#ebe1ff"
    );

    return html`
      <header
        class="nav"
        style=${`--header-menu-text: ${textColor};`}
      >
        <div class="nav-inner">
          ${logoUrl
            ? html`
                <a
                  class="brand"
                  href="#top"
                  aria-label=${brandName || "العودة إلى بداية الصفحة"}
                  @click=${this.handleLogoClick}
                >
                  <img
                    class="brand-logo"
                    src=${logoUrl}
                    alt=${brandName || "الشعار"}
                  />

                  ${brandName
                    ? html`
                        <span class="brand-name">
                          ${brandName}
                        </span>
                      `
                    : ""}
                </a>
              `
            : ""}
        </div>
      </header>
    `;
  }
}

import { LitElement as s, css as l, html as f } from "lit";
const o = class o extends s {
  constructor() {
    super(), this.config = {};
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
  getValue(r, i) {
    const t = this.settings[r];
    return t == null || t === "" ? i : String(t);
  }
  get cssVariables() {
    return `
      --footer-bg: ${this.getValue("footer_background", "#0d071a")};
      --footer-text: ${this.getValue("footer_text_color", "#a99bbd")};
      --footer-link: ${this.getValue("footer_link_color", "#c8a4ff")};
      --footer-link-hover: ${this.getValue("footer_link_hover_color", "#ffffff")};
      --footer-border: ${this.getValue("footer_border_color", "#38264e")};
    `;
  }
  render() {
    const r = (/* @__PURE__ */ new Date()).getFullYear(), i = this.getValue(
      "footer_brand_name",
      "كريد أفينتوس"
    ), t = this.getValue(
      "footer_copyright_text",
      "جميع الحقوق محفوظة"
    ), n = this.getValue(
      "footer_back_text",
      "العودة إلى الأعلى"
    ), a = this.getValue(
      "footer_back_url",
      "#hero"
    );
    return f`
      <footer class="footer" style=${this.cssVariables}>
        <p class="footer-text">
          © ${r} ${i} — ${t}
        </p>

        <a class="footer-link" href=${a}>
          ${n}
        </a>
      </footer>
    `;
  }
};
o.properties = {
  config: { type: Object }
}, o.styles = l`
    :host {
      display: block;
      width: 100%;
      direction: rtl;
    }

    * {
      box-sizing: border-box;
    }

    .footer {
      display: flex;
      justify-content: space-between;
      align-items: center;
      flex-wrap: wrap;
      gap: 12px;
      width: 100%;
      max-width: 100%;
      margin-inline: auto;
      padding: 32px clamp(16px, 4vw, 48px) 40px;
      background: var(--footer-bg);
      border-top: 1px solid var(--footer-border);
      color: var(--footer-text);
      font-size: 16px;
      font-weight: 500;
      line-height: 1.8;
    }

    .footer-text {
      margin: 0;
    }

    .footer-link {
      color: var(--footer-link);
      text-decoration: none;
      transition: color 0.25s ease;
      white-space: nowrap;
    }

    .footer-link:hover,
    .footer-link:focus-visible {
      color: var(--footer-link-hover);
    }

    @media (max-width: 600px) {
      .footer {
        justify-content: center;
        flex-direction: column;
        text-align: center;
        gap: 8px;
        padding: 24px 16px 32px;
        font-size: 14px;
      }
    }

    @media (prefers-reduced-motion: reduce) {
      .footer-link {
        transition: none;
      }
    }
  `;
let e = o;
typeof e < "u" && e.registerSallaComponent("salla-creed-footer");
export {
  e as default
};

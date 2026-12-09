
import { css, html, LitElement } from "lit";

interface FooterConfig {
  [key: string]: unknown;
}

export default class CreedFooter extends LitElement {
  static properties = {
    config: { type: Object },
  };

  declare config: FooterConfig | string | undefined;

  constructor() {
    super();
    this.config = {};
  }

  private get settings(): FooterConfig {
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

  private get cssVariables(): string {
    return `
      --footer-bg: ${this.getValue("footer_background", "#0d071a")};
      --footer-text: ${this.getValue("footer_text_color", "#a99bbd")};
      --footer-link: ${this.getValue("footer_link_color", "#c8a4ff")};
      --footer-link-hover: ${this.getValue("footer_link_hover_color", "#ffffff")};
      --footer-border: ${this.getValue("footer_border_color", "#38264e")};
    `;
  }

  static styles = css`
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
      max-width: 1240px;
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

  render() {
    const year = new Date().getFullYear();

    const brandName = this.getValue(
      "footer_brand_name",
      "كريد أفينتوس"
    );

    const copyrightText = this.getValue(
      "footer_copyright_text",
      "جميع الحقوق محفوظة"
    );

    const backToTopText = this.getValue(
      "footer_back_text",
      "العودة إلى الأعلى"
    );

    const backToTopUrl = this.getValue(
      "footer_back_url",
      "#hero"
    );

    return html`
      <footer class="footer" style=${this.cssVariables}>
        <p class="footer-text">
          © ${year} ${brandName} — ${copyrightText}
        </p>

        <a class="footer-link" href=${backToTopUrl}>
          ${backToTopText}
        </a>
      </footer>
    `;
  }
}

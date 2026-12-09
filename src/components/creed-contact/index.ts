
import { css, html, LitElement } from "lit";

interface ContactConfig {
  [key: string]: unknown;
}

export default class CreedContact extends LitElement {
  static properties = {
    config: { type: Object },
  };

  declare config: ContactConfig | string | undefined;

  private observer?: IntersectionObserver;

  constructor() {
    super();
    this.config = {};
  }

  private get settings(): ContactConfig {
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
      --contact-section-bg: ${this.getValue("section_background", "#120d1c")};
      --contact-bg: ${this.getValue("contact_background", "#1c0d35")};
      --contact-text: ${this.getValue("contact_text_color", "#ffffff")};
      --contact-text-end: ${this.getValue("contact_text_end_color", "#c8a4ff")};
      --contact-border: ${this.getValue("contact_border_color", "#8d4dff")};
      --contact-icon-bg: ${this.getValue("contact_icon_background", "#160b2a")};
      --contact-icon-color: ${this.getValue("contact_icon_color", "#ffffff")};
      --contact-hover-bg: ${this.getValue("contact_hover_background", "#8d4dff")};
      --contact-glow: ${this.getValue("contact_glow_color", "#8d4dff")};
    `;
  }

  private get whatsappNumber(): string {
    return this.getValue("whatsapp_number", "966500000000")
      .replace(/\D/g, "");
  }

  private get phoneNumber(): string {
    const value = this.getValue("phone_number", "+966500000000");

    return value.replace(/[^\d+]/g, "");
  }

  private get whatsappUrl(): string {
    const message = this.getValue(
      "whatsapp_message",
      "أرغب بطلب عطر كريد أفينتوس بسعر 100 ريال"
    );

    return `https://wa.me/${this.whatsappNumber}?text=${encodeURIComponent(message)}`;
  }

  static styles = css`
    :host {
      display: block;
      width: 100%;
      direction: rtl;
      color: #f6f2ff;
    }

    * {
      box-sizing: border-box;
    }

    .contact {
      width: 100%;
      max-width: 1240px;
      margin-inline: auto;
      padding: 8px clamp(16px, 4vw, 48px) 36px;
      scroll-margin-top: 100px;

      background-color: var(--contact-section-bg, #120d1c);

      opacity: 0;
      transform: translateY(40px);
      transition:
        opacity 0.9s cubic-bezier(0.16, 1, 0.3, 1),
        transform 0.9s cubic-bezier(0.16, 1, 0.3, 1);
    }

    .contact.visible {
      opacity: 1;
      transform: none;
    }

    .contact-strip {
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 14px 28px;
      flex-wrap: wrap;
      padding: 24px 30px;
      border-radius: 24px;

      background: var(--contact-bg, #1c0d35);

      border: 1px solid var(--contact-border, #8d4dff);

      box-shadow: 0 0 34px var(--contact-glow, #8d4dff);
    }

    .contact-text {
      margin: 0;
      font-weight: 700;
      font-size: clamp(18px, 2vw, 24px);
      line-height: 1.5;
      text-align: center;

      background: linear-gradient(
        90deg,
        var(--contact-text, #ffffff),
        var(--contact-text-end, #c8a4ff)
      );

      -webkit-background-clip: text;
      background-clip: text;
      color: transparent;
    }

    .contact-links {
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 12px;
      flex: none;
    }

    .social {
      display: grid;
      place-items: center;
      width: 46px;
      height: 46px;
      flex: none;
      border-radius: 50%;

      color: var(--contact-icon-color, #ffffff);
      background: var(--contact-icon-bg, #160b2a);

      border: 1px solid var(--contact-border, #8d4dff);

      transition:
        transform 0.3s cubic-bezier(0.16, 1, 0.3, 1),
        background 0.3s,
        box-shadow 0.3s;
    }

    .social:hover,
    .social:focus-visible {
      transform: translateY(-3px);
      background: var(--contact-hover-bg, #8d4dff);
      box-shadow: 0 0 24px var(--contact-glow, #8d4dff);
    }

    .social svg {
      display: block;
      width: 20px;
      height: 20px;
      fill: none;
      stroke: currentColor;
      stroke-width: 2;
      stroke-linecap: round;
      stroke-linejoin: round;
    }

    @media (max-width: 720px) {
      .contact {
        padding: 8px 16px 28px;
      }

      .contact-strip {
        gap: 16px;
        padding: 20px 16px;
        border-radius: 20px;
      }

      .contact-text {
        font-size: clamp(16px, 4vw, 20px);
      }
    }

    @media (prefers-reduced-motion: reduce) {
      .contact {
        opacity: 1;
        transform: none;
        transition: none;
      }
    }
  `;

  protected firstUpdated(): void {
    const section = this.renderRoot.querySelector<HTMLElement>(".contact");

    if (!section) return;

    if (
      !("IntersectionObserver" in window) ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      section.classList.add("visible");
      return;
    }

    this.observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;

          section.classList.add("visible");
          this.observer?.unobserve(section);
        });
      },
      {
        threshold: 0.08,
      }
    );

    this.observer.observe(section);
  }

  disconnectedCallback(): void {
    super.disconnectedCallback();
    this.observer?.disconnect();
  }

  render() {
    const contactText = this.getValue(
      "contact_text",
      "جاهز لاقتناء كريد أفينتوس؟ تواصل معنا مباشرة — السعر 100 ريال فقط"
    );

    return html`
      <section
        class="contact"
        id="contact"
        style=${this.cssVariables}
      >
        <div class="contact-strip">
          <p class="contact-text">${contactText}</p>

          <div class="contact-links">
            <a
              class="social"
              href=${this.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="واتساب"
            >
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path
                  d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"
                ></path>
              </svg>
            </a>

            <a
              class="social"
              href=${`tel:${this.phoneNumber}`}
              aria-label="اتصال هاتفي"
            >
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path
                  d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"
                ></path>
              </svg>
            </a>
          </div>
        </div>
      </section>
    `;
  }
}

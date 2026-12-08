
import { css, html, LitElement } from "lit";

export default class CreedAventus extends LitElement {
  static properties = {
    config: { type: Object }
  };

  declare config: Record<string, any> | string | undefined;

  private get settings(): Record<string, any> {
    if (this.config && typeof this.config === "object") {
      return this.config;
    }

    if (typeof this.config === "string") {
      try {
        const parsed = JSON.parse(this.config);

        return parsed && typeof parsed === "object"
          ? parsed
          : {};
      } catch {
        console.error("[CreedAventus] Invalid config:", this.config);
        return {};
      }
    }

    return {};
  }

  static styles = css`
    :host {
      display: block;
      direction: rtl;
      font-family: "Cairo", sans-serif;
    }

    * {
      box-sizing: border-box;
    }

    .hero {
      --hf: clamp(60px, 11.5vw, 158px);
      position: relative;
      min-height: 100svh;
      display: flex;
      align-items: center;
      padding-block: 32px;
      overflow: hidden;
      isolation: isolate;
      background:
        radial-gradient(
          55% 65% at 50% 78%,
          color-mix(in srgb, var(--hero-accent-color) 40%, transparent),
          color-mix(in srgb, var(--hero-accent-color) 12%, transparent) 45%,
          transparent 75%
        ),
        var(--hero-bg-color);
    }

    .hero::before {
      content: "";
      position: absolute;
      inset: 0;
      z-index: -1;
      opacity: 0.14;
      background-image: radial-gradient(
        color-mix(in srgb, var(--hero-accent-color) 65%, transparent) 1.2px,
        transparent 1.4px
      );
      background-size: 40px 40px;
      pointer-events: none;
    }

    .container {
      width: 100%;
      max-width: 1240px;
      margin-inline: auto;
      padding-inline: clamp(16px, 4vw, 48px);
    }

    .hero-stage {
      position: relative;
      text-align: center;
    }

    .hero-phrase {
      margin: 0;
      font-weight: 900;
      font-size: var(--hf);
      line-height: 1.15;
      color: var(--hero-title-color);
      animation: creed-rise 1.1s 0.2s cubic-bezier(.16, 1, .3, 1) both;
    }

    .hero-phrase span {
      display: block;
    }

    .hero-phrase .l2 {
      background: linear-gradient(
        180deg,
        color-mix(in srgb, var(--hero-accent-color) 35%, white),
        var(--hero-accent-color) 75%
      );
      -webkit-background-clip: text;
      background-clip: text;
      color: transparent;
    }

    .hero-avatar {
      position: relative;
      z-index: 2;
      width: clamp(240px, 36vw, 500px);
      margin: calc(var(--hf) * -0.8) auto 0;
      animation: creed-avatar-in 1.2s 0.5s cubic-bezier(.16, 1, .3, 1) both;
    }

    .hero-avatar img {
      display: block;
      width: 100%;
      max-height: 460px;
      object-fit: contain;
      filter:
        drop-shadow(0 30px 40px rgba(0, 0, 0, 0.65))
        drop-shadow(
          0 0 35px
          color-mix(in srgb, var(--hero-accent-color) 35%, transparent)
        );
      animation: creed-bob 5.2s 1.7s ease-in-out infinite;
    }

    .hero-meta {
      position: relative;
      z-index: 3;
      display: flex;
      align-items: flex-end;
      justify-content: space-between;
      gap: 24px;
      margin-top: calc(var(--hf) * -0.75);
      animation: creed-rise 1s 0.9s cubic-bezier(.16, 1, .3, 1) both;
    }

    .hero-name {
      text-align: right;
      line-height: 1.5;
    }

    .hero-name strong {
      display: block;
      font-weight: 900;
      font-size: clamp(25px, 3.2vw, 44px);
      color: var(--hero-title-color);
    }

    .hero-name span {
      display: block;
      color: var(--hero-text-color);
      font-size: clamp(16px, 1.8vw, 26px);
    }

    .hero-btn {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      min-height: 58px;
      padding: 0 32px;
      border-radius: 30px;
      background: linear-gradient(
        135deg,
        var(--hero-button-color),
        color-mix(in srgb, var(--hero-button-color) 55%, black)
      );
      color: var(--hero-button-text-color);
      font-weight: 700;
      font-size: clamp(16px, 1.6vw, 22px);
      text-decoration: none;
      white-space: nowrap;
      box-shadow: 0 0 30px
        color-mix(in srgb, var(--hero-button-color) 50%, transparent);
      transition: transform 0.3s ease, box-shadow 0.3s ease;
    }

    .hero-btn:hover {
      transform: translateY(-3px);
      box-shadow: 0 0 44px
        color-mix(in srgb, var(--hero-button-color) 75%, transparent);
    }

    @keyframes creed-rise {
      from {
        opacity: 0;
        transform: translateY(60px);
      }
      to {
        opacity: 1;
        transform: translateY(0);
      }
    }

    @keyframes creed-avatar-in {
      from {
        opacity: 0;
        transform: scale(0.9);
      }
      to {
        opacity: 1;
        transform: scale(1);
      }
    }

    @keyframes creed-bob {
      0%, 100% {
        transform: translateY(0);
      }
      50% {
        transform: translateY(-12px);
      }
    }

    @media (max-width: 720px) {
      .hero-avatar {
        margin-top: calc(var(--hf) * -0.5);
      }

      .hero-meta {
        flex-direction: column;
        align-items: center;
        gap: 18px;
        margin-top: 14px;
      }

      .hero-name {
        text-align: center;
      }

      .hero-btn {
        min-height: 52px;
        padding-inline: 24px;
      }
    }

    @media (prefers-reduced-motion: reduce) {
      *,
      *::before,
      *::after {
        animation: none !important;
        transition: none !important;
      }
    }
  `;

  render() {
    const config = this.settings;

    const titleLine1 = config.title_line_1 || "أسطورة";
    const titleLine2 = config.title_line_2 || "أفينتوس";
    const productName =
      config.product_name || "كريد أفينتوس (Creed Aventus)";
    const description =
      config.description || "أو دو بارفيوم 100 مل • السعر: 100 ريال";
    const image = config.image || "https://iili.io/onOomRR.png";
    const imageAlt = config.image_alt || "زجاجة عطر كريد أفينتوس";
    const buttonText = config.button_text || "تواصل للطلب — 100 ريال";
    const buttonUrl = config.button_url || "#contact";

    const bgColor = config.bg_color || "#0D071A";
    const titleColor = config.title_color || "#FFFFFF";
    const accentColor = config.accent_color || "#A78BFA";
    const textColor = config.text_color || "#C4B5FD";
    const buttonColor = config.button_color || "#A78BFA";
    const buttonTextColor = config.button_text_color || "#0D071A";

    const heroStyle = `
      --hero-bg-color: ${bgColor};
      --hero-title-color: ${titleColor};
      --hero-accent-color: ${accentColor};
      --hero-text-color: ${textColor};
      --hero-button-color: ${buttonColor};
      --hero-button-text-color: ${buttonTextColor};
    `;

    return html`
      <section class="hero" id="hero" style=${heroStyle}>
        <div class="container hero-stage">
          <h1 class="hero-phrase">
            <span class="l1">${titleLine1}</span>
            <span class="l2">${titleLine2}</span>
          </h1>

          <div class="hero-avatar">
            <img src=${image} alt=${imageAlt} loading="eager" />
          </div>

          <div class="hero-meta">
            <div class="hero-name">
              <strong>${productName}</strong>
              <span>${description}</span>
            </div>

            <a class="hero-btn" href=${buttonUrl}>
              ${buttonText}
            </a>
          </div>
        </div>
      </section>
    `;
  }
}

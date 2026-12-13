import { LitElement as v, css as u, html as y } from "lit";
const e = class e extends v {
  get settings() {
    if (this.config && typeof this.config == "object")
      return this.config;
    if (typeof this.config == "string")
      try {
        const t = JSON.parse(this.config);
        return t && typeof t == "object" ? t : {};
      } catch {
        return console.error("[CreedAventus] Invalid config:", this.config), {};
      }
    return {};
  }
  render() {
    const t = this.settings, r = t.title_line_1 || "أسطورة", n = t.title_line_2 || "أفينتوس", a = t.product_name || "كريد أفينتوس (Creed Aventus)", i = t.description || "أو دو بارفيوم 100 مل • السعر: 100 ريال", s = t.image || "https://iili.io/onOomRR.png", c = t.image_alt || "زجاجة عطر كريد أفينتوس", l = t.button_text || "تواصل للطلب — 100 ريال", p = t.button_url || "#contact", h = t.bg_color || "#0D071A", d = t.title_color || "#FFFFFF", g = t.accent_color || "#A78BFA", x = t.text_color || "#C4B5FD", m = t.button_color || "#A78BFA", b = t.button_text_color || "#0D071A", f = `
      --hero-bg-color: ${h};
      --hero-title-color: ${d};
      --hero-accent-color: ${g};
      --hero-text-color: ${x};
      --hero-button-color: ${m};
      --hero-button-text-color: ${b};
    `;
    return y`
      <section class="hero" id="hero" style=${f}>
        <div class="container hero-stage">
          <h1 class="hero-phrase">
            <span class="l1">${r}</span>
            <span class="l2">${n}</span>
          </h1>

          <div class="hero-avatar">
            <img src=${s} alt=${c} loading="eager" />
          </div>

          <div class="hero-meta">
            <div class="hero-name">
              <strong>${a}</strong>
              <span>${i}</span>
            </div>

            <a class="hero-btn" href=${p}>
              ${l}
            </a>
          </div>
        </div>
      </section>
    `;
  }
};
e.properties = {
  config: { type: Object }
}, e.styles = u`
    :host {
      display: block;
      direction: rtl;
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
let o = e;
typeof o < "u" && o.registerSallaComponent("salla-creed-aventus");
export {
  o as default
};

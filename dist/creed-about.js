import { LitElement as i, css as r, html as n } from "lit";
const o = class o extends i {
  get settings() {
    let t = {};
    try {
      typeof this.config == "string" ? t = JSON.parse(this.config) : this.config && typeof this.config == "object" && (t = this.config);
    } catch {
      t = {};
    }
    return {
      image: t.product_image || "https://iili.io/onOomRR.png",
      imageAlt: t.image_alt || "عطر كريد أفينتوس",
      kicker: t.kicker || "عطر القوة والهيبة",
      title: t.title || "كريد أفينتوس",
      paragraph1: t.paragraph_1 || "يُعتبر عطر كريد أفينتوس (Creed Aventus) واحداً من أشهر العطور الرجالية وأكثرها تميزاً في العالم؛ صُمم ليعكس الثقة، النجاح، والحضور اللافت في جميع المناسبات اليومية والرسمية.",
      paragraph2: t.paragraph_2 || "يمتاز بتناغم ساحر بين الفواكه المنعشة والأخشاب المدخنة والمسك الفاخر، ليترك أثراً لا يُنسى أينما ذهبت. متوفر الآن بحجم 100 مل وبسعر خاص قدره 100 ريال فقط.",
      accentColor: t.accent_color || "#8d4dff",
      brightColor: t.bright_color || "#c8a4ff",
      textColor: t.text_color || "#f6f2ff",
      mutedColor: t.muted_color || "#f0eaffe0",
      backgroundColor: t.background_color || "#0d071a",
      surfaceColor: t.surface_color || "#120824",
      imageRadius: t.image_radius || "26px",
      imageGlow: t.image_glow !== !1 && t.image_glow !== "false",
      reverse: t.reverse === !0 || t.reverse === "true"
    };
  }
  render() {
    const t = this.settings, a = `
      --about-bg: ${t.backgroundColor};
      --about-surface: ${t.surfaceColor};
      --about-accent: ${t.accentColor};
      --about-bright: ${t.brightColor};
      --about-text: ${t.textColor};
      --about-muted: ${t.mutedColor};
      --about-radius: ${t.imageRadius};
    `;
    return n`
      <section
        class="section"
        style=${a}
      >
        <div class="container">
          <div class="about ${t.reverse ? "reverse" : ""}">
            <div
              class="about-photo ${t.imageGlow ? "" : "no-glow"}"
            >
              <img
                src=${t.image}
                alt=${t.imageAlt}
                loading="lazy"
                decoding="async"
              />
            </div>

            <div class="about-text">
              <div class="kicker">
                ${t.kicker}
              </div>

              <h2>
                ${t.title}
              </h2>

              <div class="bar"></div>

              <p>
                ${t.paragraph1}
              </p>

              <p>
                ${t.paragraph2}
              </p>
            </div>
          </div>
        </div>
      </section>
    `;
  }
};
o.properties = {
  config: { type: Object }
}, o.styles = r`
    :host {
      display: block;
      width: 100%;
      direction: rtl;
      color: var(--about-text);
      box-sizing: border-box;
      overflow: hidden;
    }

    *,
    *::before,
    *::after {
      box-sizing: border-box;
    }

    /* Section */

    .section {
      position: relative;
      width: 100%;
      padding-block: clamp(72px, 11vh, 128px);
      padding-inline: clamp(16px, 4vw, 48px);
      overflow: hidden;
      background: var(--about-bg);
    }

    .container {
      width: 100%;
      max-width: 1240px;
      margin-inline: auto;
    }

    /* About Layout */

    .about {
      display: flex;
      align-items: center;
      justify-content: center;
      gap: clamp(28px, 5vw, 60px);
    }

    /* About Photo */

    .about-photo {
      flex: none;
      width: clamp(240px, 28vw, 360px);
      aspect-ratio: 360 / 450;
      border-radius: var(--about-radius);
      overflow: hidden;

      background:
        radial-gradient(
          circle at 50% 45%,
          #361768,
          var(--about-surface) 75%
        );

      padding: 22px;

      display: grid;
      place-items: center;

      box-shadow:
        0 30px 60px #0009,
        0 0 0 2px rgba(200, 164, 255, 0.3),
        0 0 60px rgba(141, 77, 255, 0.35);
    }

    .about-photo.no-glow {
      box-shadow: none;
    }

    .about-photo img {
      display: block;
      width: 100%;
      height: 100%;
      object-fit: contain;
      object-position: center;
      filter: drop-shadow(
        0 20px 30px rgba(0, 0, 0, 0.65)
      );
    }

    /* About Text */

    .about-text {
      flex: 1;
      min-width: 0;
      max-width: 670px;
    }

    .kicker {
      margin: 0;
      color: var(--about-accent);
      font-weight: 700;
      font-size: 24px;
      line-height: 1.7;
    }

    .about-text h2 {
      margin: 0;
      color: var(--about-text);
      font-weight: 900;
      font-size: clamp(42px, 5.2vw, 70px);
      line-height: 1.3;
    }

    .bar {
      width: 96px;
      height: 5px;
      border-radius: 3px;
      margin: 16px 0 26px;

      background:
        linear-gradient(
          90deg,
          var(--about-accent),
          var(--about-bright)
        );
    }

    .about-text p {
      margin: 0 0 20px;
      color: var(--about-muted);
      font-weight: 500;
      font-size: clamp(17px, 1.8vw, 24px);
      line-height: 1.9;
      text-align: justify;
      text-align-last: right;
    }

    .about-text p:last-child {
      margin-bottom: 0;
    }

    .about-text strong {
      color: var(--about-text);
      font-weight: 900;
    }

    /* Reverse Layout */

    .about.reverse .about-photo {
      order: 2;
    }

    .about.reverse .about-text {
      order: 1;
    }

    /* Tablet */

    @media (max-width: 900px) {
      .about {
        flex-direction: column;
        align-items: center;
      }

      .about-photo {
        width: min(360px, 85vw);
      }

      .about-text {
        width: 100%;
        max-width: 670px;
        text-align: center;
      }

      .about-text .bar {
        margin-inline: auto;
      }

      .about-text p {
        text-align: justify;
        text-align-last: right;
      }

      .about.reverse .about-photo,
      .about.reverse .about-text {
        order: initial;
      }
    }

    /* Mobile */

    @media (max-width: 560px) {
      .section {
        padding-inline: 18px;
      }

      .about {
        gap: 30px;
      }

      .about-photo {
        width: min(300px, 82vw);
        border-radius: 22px;
      }

      .kicker {
        font-size: 19px;
      }

      .about-text h2 {
        font-size: clamp(36px, 10vw, 46px);
      }

      .bar {
        width: 75px;
        height: 4px;
        margin: 14px auto 22px;
      }

      .about-text p {
        font-size: 16px;
        line-height: 1.9;
      }
    }
  `;
let e = o;
typeof e < "u" && e.registerSallaComponent("salla-creed-about");
export {
  e as default
};

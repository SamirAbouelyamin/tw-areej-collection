
import { css, html, LitElement } from "lit";

export default class CreedAbout extends LitElement {
  static properties = {
    config: { type: Object },
  };

  declare config: Record<string, any> | string | undefined;

  private get settings() {
    let config: Record<string, any> = {};

    try {
      if (typeof this.config === "string") {
        config = JSON.parse(this.config);
      } else if (
        this.config &&
        typeof this.config === "object"
      ) {
        config = this.config;
      }
    } catch {
      config = {};
    }

    return {
      image:
        config.product_image  ||
        "https://iili.io/onOomRR.png",

      imageAlt:
        config.image_alt ||
        "عطر كريد أفينتوس",

      kicker:
        config.kicker ||
        "عطر القوة والهيبة",

      title:
        config.title ||
        "كريد أفينتوس",

      paragraph1:
        config.paragraph_1 ||
        "يُعتبر عطر كريد أفينتوس (Creed Aventus) واحداً من أشهر العطور الرجالية وأكثرها تميزاً في العالم؛ صُمم ليعكس الثقة، النجاح، والحضور اللافت في جميع المناسبات اليومية والرسمية.",

      paragraph2:
        config.paragraph_2 ||
        "يمتاز بتناغم ساحر بين الفواكه المنعشة والأخشاب المدخنة والمسك الفاخر، ليترك أثراً لا يُنسى أينما ذهبت. متوفر الآن بحجم 100 مل وبسعر خاص قدره 100 ريال فقط.",

      accentColor:
        config.accent_color || "#8d4dff",

      brightColor:
        config.bright_color || "#c8a4ff",

      textColor:
        config.text_color || "#f6f2ff",

      mutedColor:
        config.muted_color || "#f0eaffe0",

      backgroundColor:
        config.background_color || "#0d071a",

      surfaceColor:
        config.surface_color || "#120824",

      imageRadius:
        config.image_radius || "26px",

      imageGlow:
        config.image_glow !== false &&
        config.image_glow !== "false",

      reverse:
        config.reverse === true ||
        config.reverse === "true",
    };
  }

  static styles = css`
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

  render() {
    const s = this.settings;

    const sectionStyle = `
      --about-bg: ${s.backgroundColor};
      --about-surface: ${s.surfaceColor};
      --about-accent: ${s.accentColor};
      --about-bright: ${s.brightColor};
      --about-text: ${s.textColor};
      --about-muted: ${s.mutedColor};
      --about-radius: ${s.imageRadius};
    `;

    return html`
      <section
        class="section"
        style=${sectionStyle}
      >
        <div class="container">
          <div class="about ${s.reverse ? "reverse" : ""}">
            <div
              class="about-photo ${s.imageGlow ? "" : "no-glow"}"
            >
              <img
                src=${s.image}
                alt=${s.imageAlt}
                loading="lazy"
                decoding="async"
              />
            </div>

            <div class="about-text">
              <div class="kicker">
                ${s.kicker}
              </div>

              <h2>
                ${s.title}
              </h2>

              <div class="bar"></div>

              <p>
                ${s.paragraph1}
              </p>

              <p>
                ${s.paragraph2}
              </p>
            </div>
          </div>
        </div>
      </section>
    `;
  }
}

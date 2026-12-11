
import { css, html, LitElement } from "lit";

type FeatureItem = {
  image?: string;
  title?: string;
  description?: string;
  side?: "left" | "right";
};

type FeaturesConfig = {
  section_title?: string;
  subtitle?: string;
  product_image?: string;
  product_image_alt?: string;

  background?: string;
  title_color?: string;
  subtitle_color?: string;
  card_background?: string;
  card_border?: string;
  card_title_color?: string;
  card_text_color?: string;
  accent_color?: string;

  feature_1_image?: string;
  feature_1_title?: string;
  feature_1_description?: string;

  feature_2_image?: string;
  feature_2_title?: string;
  feature_2_description?: string;

  feature_3_image?: string;
  feature_3_title?: string;
  feature_3_description?: string;

  feature_4_image?: string;
  feature_4_title?: string;
  feature_4_description?: string;
};

export default class CreedFeatures extends LitElement {
  static properties = {
    config: { type: Object },
  };

  declare config: FeaturesConfig | string | undefined;

  constructor() {
    super();
    this.config = {};
  }

  // =========================================
  // CONFIG
  // =========================================

  private get settings(): FeaturesConfig {
    if (typeof this.config === "string") {
      try {
        return JSON.parse(this.config);
      } catch {
        return {};
      }
    }

    return this.config || {};
  }

  // =========================================
  // FEATURES
  // =========================================

  private get features(): FeatureItem[] {
    const config = this.settings;

    const features: FeatureItem[] = [
      {
        image: config.feature_1_image,
        title: config.feature_1_title,
        description: config.feature_1_description,
        side: "left",
      },
      {
        image: config.feature_2_image,
        title: config.feature_2_title,
        description: config.feature_2_description,
        side: "right",
      },
      {
        image: config.feature_3_image,
        title: config.feature_3_title,
        description: config.feature_3_description,
        side: "left",
      },
      {
        image: config.feature_4_image,
        title: config.feature_4_title,
        description: config.feature_4_description,
        side: "right",
      },
    ];

    return features.filter(
      (feature) =>
        feature.title?.trim() ||
        feature.description?.trim() ||
        feature.image?.trim()
    );
  }

  // =========================================
  // STYLE VARIABLES
  // =========================================

  private get sectionStyle() {
    const config = this.settings;

    return `
      --pf-bg: ${config.background || "#f5f4f2"};
      --pf-title: ${config.title_color || "#14181f"};
      --pf-subtitle: ${config.subtitle_color || "#5b6573"};
      --pf-card-bg: ${config.card_background || "#ffffff"};
      --pf-card-border: ${config.card_border || "#f1f1f2"};
      --pf-card-title: ${config.card_title_color || "#14181f"};
      --pf-card-text: ${config.card_text_color || "#6b7280"};
      --pf-accent: ${config.accent_color || "#8d4dff"};
    `;
  }

  // =========================================
  // CSS
  // =========================================

  static styles = css`
    :host {
      display: block;
      width: 100%;
      direction: rtl;
      font-family: inherit;
    }

    * {
      box-sizing: border-box;
    }

    .pf {
      width: 100%;
      padding: 64px 20px;
      overflow: hidden;
      background: var(--pf-bg);
    }

    .pf-inner {
      width: 100%;
      max-width: 1200px;
      margin: 0 auto;
    }

    /* Header */

    .pf-header {
      text-align: center;
      margin: 0 auto 36px;
    }

    .pf-title {
      margin: 0;
      color: var(--pf-title);
      font-size: clamp(23px, 3vw, 34px);
      line-height: 1.5;
      font-weight: 800;
    }

    .pf-subtitle {
      margin: 10px auto 0;
      max-width: 650px;
      color: var(--pf-subtitle);
      font-size: 15px;
      line-height: 1.9;
      text-align: center;
    }

    /* =====================================
       MAIN STAGE
    ===================================== */

    .pf-stage {
      position: relative;
      display: grid;
      grid-template-columns: minmax(0, 1fr) minmax(260px, 340px) minmax(0, 1fr);
      align-items: center;
      column-gap: 34px;
      width: 100%;
      max-width: 1100px;
      min-height: 620px;
      margin: 0 auto;
    }

    /* =====================================
       PRODUCT CENTER
    ===================================== */

    .pf-product-wrap {
      position: relative;
      grid-column: 2;
      grid-row: 1;
      z-index: 1;
      display: flex;
      align-items: center;
      justify-content: center;
      width: 100%;
      height: 520px;
      min-width: 0;
    }

    .pf-product {
      display: block;
      width: 100%;
      height: 100%;
      object-fit: contain;
      object-position: center;
      border-radius: 0;
      filter: drop-shadow(0 18px 35px rgba(0, 0, 0, 0.12));
    }

    /* =====================================
       FEATURE POSITIONS
    ===================================== */

    .pf-pin {
      position: absolute;
      z-index: 2;
      width: calc((100% - 340px - 68px) / 2);
      transform: translateY(-50%);
    }

    .pf-pin[data-side="left"] {
      left: 0;
    }

    .pf-pin[data-side="right"] {
      right: 0;
    }

    /* =====================================
       CONNECTOR LINES
    ===================================== */

    .pf-pin::after {
      content: "";
      position: absolute;
      top: 50%;
      width: 34px;
      height: 1px;
      background: var(--pf-accent);
      opacity: 0.65;
      transform: translateY(-50%);
      pointer-events: none;
    }

    /* Left cards connect toward center */

    .pf-pin[data-side="left"]::after {
      right: -34px;
    }

    /* Right cards connect toward center */

    .pf-pin[data-side="right"]::after {
      left: -34px;
    }

    /* Connector endpoint */

    .pf-pin::before {
      content: "";
      position: absolute;
      top: 50%;
      z-index: 3;
      width: 7px;
      height: 7px;
      border: 1px solid var(--pf-accent);
      border-radius: 50%;
      background: var(--pf-bg);
      transform: translateY(-50%);
      pointer-events: none;
    }

    .pf-pin[data-side="left"]::before {
      right: -38px;
    }

    .pf-pin[data-side="right"]::before {
      left: -38px;
    }

    /* =====================================
       FEATURE CARD
    ===================================== */

    .pf-card {
      position: relative;
      width: 100%;
      min-height: 100px;
      display: flex;
      flex-direction: row;
      align-items: center;
      justify-content: center;
      gap: 12px;
      padding: 15px 17px;
      background: var(--pf-card-bg);
      border: 1px solid var(--pf-card-border);
      border-radius: 16px;
      box-shadow: 0 8px 28px rgba(20, 24, 31, 0.08);
      backdrop-filter: blur(12px);
      -webkit-backdrop-filter: blur(12px);
      transition:
        transform 0.3s ease,
        box-shadow 0.3s ease;
    }

    .pf-card:hover {
      transform: translateY(-3px);
      box-shadow: 0 12px 32px rgba(20, 24, 31, 0.12);
    }

    /* Thumbnail */

    .pf-thumb {
      width: 48px;
      height: 48px;
      flex: 0 0 48px;
      display: block;
      overflow: hidden;
      border-radius: 50%;
      background: transparent;
    }

    .pf-thumb img {
      display: block;
      width: 100%;
      height: 100%;
      object-fit: cover;
      border-radius: 50%;
    }

    /* Card content */

    .pf-card-content {
      flex: 1;
      min-width: 0;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      gap: 3px;
      text-align: center;
    }

    .pf-card-title {
      width: 100%;
      margin: 0;
      color: var(--pf-card-title);
      font-size: 16px;
      font-weight: 800;
      line-height: 1.6;
      text-align: center;
    }

    .pf-card-text {
      width: 100%;
      margin: 0;
      color: var(--pf-card-text);
      font-size: 13px;
      line-height: 1.8;
      text-align: center;
    }

    /* =====================================
       MOBILE
    ===================================== */

    @media (max-width: 700px) {
      .pf {
        padding: 40px 16px;
      }

      .pf-header {
        margin-bottom: 25px;
      }

      .pf-stage {
        display: flex;
        flex-direction: column;
        align-items: stretch;
        gap: 14px;
        min-height: 0;
      }

      .pf-product-wrap {
        position: relative;
        order: 0;
        width: min(75%, 300px);
        height: 320px;
        margin: 0 auto 12px;
      }

      .pf-pin,
      .pf-pin[data-side="left"],
      .pf-pin[data-side="right"] {
        position: relative;
        top: auto;
        left: auto;
        right: auto;
        width: 100%;
        transform: none;
      }

      .pf-pin::before,
      .pf-pin::after {
        display: none;
      }

      .pf-card {
        min-height: 0;
        padding: 14px;
        gap: 12px;
      }

      .pf-thumb {
        width: 42px;
        height: 42px;
        flex-basis: 42px;
      }

      .pf-card-title {
        font-size: 15px;
      }

      .pf-card-text {
        font-size: 13px;
      }
    }

    @media (max-width: 420px) {
      .pf-product-wrap {
        width: 78%;
        height: 290px;
      }

      .pf {
        padding-inline: 13px;
      }
    }

    @media (prefers-reduced-motion: reduce) {
      .pf-card {
        transition: none;
      }
    }
  `;

  // =========================================
  // RENDER
  // =========================================

  render() {
    const config = this.settings;

    const sectionTitle = config.section_title?.trim();
    const subtitle = config.subtitle?.trim();
    const productImage = config.product_image?.trim();
    const productImageAlt = config.product_image_alt?.trim();

    const positions = [8, 18, 82, 92];

    return html`
      <section class="pf" style=${this.sectionStyle}>
        <div class="pf-inner">

          ${sectionTitle || subtitle
            ? html`
                <header class="pf-header">
                  ${sectionTitle
                    ? html`
                        <h2 class="pf-title">
                          ${sectionTitle}
                        </h2>
                      `
                    : ""}

                  ${subtitle
                    ? html`
                        <p class="pf-subtitle">
                          ${subtitle}
                        </p>
                      `
                    : ""}
                </header>
              `
            : ""}

          <div class="pf-stage">

            ${productImage
              ? html`
                  <div class="pf-product-wrap">
                    <img
                      class="pf-product"
                      src=${productImage}
                      alt=${productImageAlt || ""}
                      loading="lazy"
                      decoding="async"
                    />
                  </div>
                `
              : ""}

            ${this.features.map((feature, index) => {
              const position = positions[index] ?? 50;

              return html`
                <div
                  class="pf-pin"
                  data-side=${feature.side || "left"}
                  style=${`top: ${position}%`}
                >
                  <article class="pf-card">

                    ${feature.image?.trim()
                      ? html`
                          <span class="pf-thumb">
                            <img
                              src=${feature.image}
                              alt=${feature.title || ""}
                              loading="lazy"
                              decoding="async"
                            />
                          </span>
                        `
                      : ""}

                    <div class="pf-card-content">

                      ${feature.title?.trim()
                        ? html`
                            <h3 class="pf-card-title">
                              ${feature.title}
                            </h3>
                          `
                        : ""}

                      ${feature.description?.trim()
                        ? html`
                            <p class="pf-card-text">
                              ${feature.description}
                            </p>
                          `
                        : ""}

                    </div>
                  </article>
                </div>
              `;
            })}

          </div>
        </div>
      </section>
    `;
  }
}

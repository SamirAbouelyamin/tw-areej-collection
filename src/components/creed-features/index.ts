
import { css, html, LitElement } from "lit";
import { keyed } from "lit/directives/keyed.js";

type FeatureItem = {
  image: string;
  title: string;
  description: string;
  side: "left" | "right";
  top: number;
};

type Settings = Record<string, unknown>;

export default class CreedFeatures extends LitElement {
  static properties = {
    config: { type: Object },
    data: { type: Object },
    failedImages: { state: true },
  };

  declare config: Settings | string | undefined;
  declare data: Settings | string | undefined;
  declare failedImages: Set<string>;

  constructor() {
    super();
    this.config = {};
    this.data = {};
    this.failedImages = new Set();
  }

  // =========================================
  // CONFIG
  // =========================================

  private parseObject(value: unknown): Settings {
    if (typeof value === "string") {
      try {
        value = JSON.parse(value);
      } catch {
        return {};
      }
    }

    return value && typeof value === "object" && !Array.isArray(value)
      ? (value as Settings)
      : {};
  }

  private isEmpty(value: unknown): boolean {
    if (value == null) return true;

    if (typeof value === "string") {
      return !value.trim();
    }

    if (Array.isArray(value)) {
      return value.length === 0 || value.every((item) => this.isEmpty(item));
    }

    if (typeof value === "object") {
      const values = Object.values(value as Settings);

      return (
        values.length === 0 ||
        values.every((item) => this.isEmpty(item))
      );
    }

    return false;
  }

  private readFields(fields: unknown): Settings {
    const result: Settings = {};

    if (!Array.isArray(fields)) return result;

    for (const field of fields) {
      if (!field || typeof field !== "object") continue;

      const item = field as Settings;

      if (typeof item.id === "string") {
        result[item.id] = item.value;
      }
    }

    return result;
  }

  private get settings(): Settings {
    const config = this.parseObject(this.config);
    const data = this.parseObject(this.data);

    const sources: Settings[] = [
      this.readFields(data.fields),
      this.readFields(config.fields),
      data,
      this.parseObject(data.settings),
      this.parseObject(config.data),
      this.parseObject(config.config),
      this.parseObject(config.settings),
      config,
    ];

    const result: Settings = {};

    for (const source of sources) {
      for (const [key, value] of Object.entries(source)) {
        if (this.isEmpty(value) && !this.isEmpty(result[key])) {
          continue;
        }

        result[key] = value;
      }
    }

    return result;
  }

  private getText(value: unknown, fallback = ""): string {
    if (typeof value === "string") {
      return value.trim() || fallback;
    }

    const localized = this.parseObject(value);

    const lang =
      typeof document !== "undefined"
        ? document.documentElement.lang?.slice(0, 2) || "ar"
        : "ar";

    const text =
      localized[lang] ??
      localized.ar ??
      localized.en;

    return typeof text === "string"
      ? text.trim() || fallback
      : fallback;
  }

  // =========================================
  // IMAGE URL
  // =========================================

  private looksLikeUrl(value: string): boolean {
    return (
      /^(https?:)?\/\//i.test(value) ||
      /^(data:image\/|blob:|\/|\.\/)/i.test(value) ||
      /\.(png|jpe?g|webp|gif|svg|avif)(\?.*)?$/i.test(value)
    );
  }

  private getImageUrl(value: unknown, depth = 0): string {
    if (depth > 8 || value == null) return "";

    if (typeof value === "string") {
      const text = value.trim();

      if (!text) return "";

      if (/^[\[{"]/.test(text)) {
        try {
          const parsed = JSON.parse(text);
          return this.getImageUrl(parsed, depth + 1);
        } catch {
          return "";
        }
      }

      return this.looksLikeUrl(text) ? text : "";
    }

    if (typeof value !== "object") return "";

    const object = value as Settings;

    const preferredKeys = [
      "url",
      "original_url",
      "secure_url",
      "image_url",
      "file_url",
      "download_url",
      "src",
      "path",
      "value",
      "image",
      "file",
    ];

    const keys = Array.isArray(value)
      ? Object.keys(value)
      : [
          ...new Set([
            ...preferredKeys,
            ...Object.keys(object),
          ]),
        ];

    for (const key of keys) {
      const nestedValue = (value as Record<string, unknown>)[key];
      const url = this.getImageUrl(nestedValue, depth + 1);

      if (url) return url;
    }

    return "";
  }

  private pickImage(config: Settings, id: string): string {
    const manualUrl = this.getImageUrl(config[`${id}_url`]);

    if (manualUrl) return manualUrl;

    return this.getImageUrl(config[id]);
  }

  private handleImageError(url: string): void {
    this.failedImages = new Set([
      ...this.failedImages,
      url,
    ]);

    console.warn(
      "[Creed Features] Failed to load image:",
      url
    );
  }

  private renderImage(
    url: string,
    alt: string,
    className: string,
    loading: "eager" | "lazy"
  ) {
    return keyed(
      url,
      html`
        <img
          class=${className}
          src=${url}
          alt=${alt}
          loading=${loading}
          decoding="async"
          @error=${() => this.handleImageError(url)}
        />
      `
    );
  }

  // =========================================
  // FEATURES
  // =========================================

  private getFeatures(config: Settings): FeatureItem[] {
    const positions = [8, 18, 82, 92];

    return [1, 2, 3, 4]
      .map((n): FeatureItem => ({
        image: this.pickImage(
          config,
          `feature_${n}_image`
        ),

        title: this.getText(
          config[`feature_${n}_title`]
        ),

        description: this.getText(
          config[`feature_${n}_description`]
        ),

        side: n % 2 ? "left" : "right",
        top: positions[n - 1],
      }))
      .filter(
        (feature) =>
          feature.title ||
          feature.description ||
          feature.image
      );
  }

  // =========================================
  // SECTION STYLE
  // =========================================

  private getSectionStyle(config: Settings): string {
    const color = (key: string, fallback: string) =>
      this.getText(config[key], fallback);

    return `
      --pf-bg: ${color("background", "#f5f4f2")};
      --pf-title: ${color("title_color", "#14181f")};
      --pf-subtitle: ${color("subtitle_color", "#5b6573")};

      --pf-card-bg: ${color("card_background", "#ffffff")};
      --pf-card-border: ${color("card_border", "#f1f1f2")};
      --pf-card-title: ${color("card_title_color", "#14181f")};
      --pf-card-text: ${color("card_text_color", "#6b7280")};

      --pf-accent: ${color("accent_color", "#8d4dff")};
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

    /* عنوان القسم */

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
    }

    /* منطقة المنتج والبطاقات */

    .pf-stage {
      position: relative;
      display: grid;
      grid-template-columns:
        minmax(0, 1fr)
        minmax(260px, 340px)
        minmax(0, 1fr);
      align-items: center;
      column-gap: 34px;
      width: 100%;
      max-width: 1100px;
      min-height: 620px;
      margin: 0 auto;
    }

    /* صورة المنتج */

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
      border-radius: 16px;
      filter: drop-shadow(
        0 18px 35px rgba(0, 0, 0, 0.12)
      );
    }

    /* مواقع البطاقات */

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

    /* الأسهم */

    .pf-pin::after {
      content: "";
      position: absolute;
      top: 50%;
      width: 34px;
      height: 8px;
      background: var(--pf-accent);
      opacity: 0.75;
      transform: translateY(-50%);
      pointer-events: none;
    }

    .pf-pin[data-side="left"]::after {
      right: -34px;
      clip-path: polygon(
        0 40%,
        82% 40%,
        82% 0,
        100% 50%,
        82% 100%,
        82% 60%,
        0 60%
      );
    }

    .pf-pin[data-side="right"]::after {
      left: -34px;
      clip-path: polygon(
        18% 0,
        18% 40%,
        100% 40%,
        100% 60%,
        18% 60%,
        18% 100%,
        0 50%
      );
    }

    /* البطاقة */

    .pf-card {
      position: relative;
      width: 100%;
      min-height: 100px;

      display: flex;
      flex-direction: row;
      direction: ltr;
      align-items: center;
      justify-content: center;
      gap: 12px;

      padding: 15px 17px;

      background: var(--pf-card-bg);
      border: 1px solid var(--pf-card-border);
      border-radius: 40px;

      box-shadow: 0 8px 28px rgba(20, 24, 31, 0.08);

      transition:
        transform 0.3s ease,
        box-shadow 0.3s ease;
    }

    .pf-card:hover {
      transform: translateY(-3px);
      box-shadow: 0 12px 32px rgba(20, 24, 31, 0.12);
    }

    /* صورة الميزة */

    .pf-thumb {
      width: 48px;
      height: 48px;
      flex: 0 0 48px;
      overflow: hidden;
      border-radius: 50%;
    }

    .pf-thumb img {
      display: block;
      width: 100%;
      height: 100%;
      object-fit: cover;
    }

    /* النص */

    .pf-card-content {
      flex: 1;
      min-width: 0;
      display: flex;
      flex-direction: column;
      gap: 3px;
      direction: rtl;
      text-align: center;
    }

    .pf-card-title {
      margin: 0;
      color: var(--pf-card-title);
      font-size: 16px;
      font-weight: 800;
      line-height: 1.6;
    }

    .pf-card-text {
      margin: 0;
      color: var(--pf-card-text);
      font-size: 13px;
      line-height: 1.8;
    }

    /* الجوال */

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
        width: min(75%, 300px);
        height: 320px;
        margin: 0 auto 12px;
      }

      .pf-pin,
      .pf-pin[data-side="left"],
      .pf-pin[data-side="right"] {
        position: relative;
        top: auto !important;
        left: auto;
        right: auto;
        width: 100%;
        transform: none;
      }

      .pf-pin::after {
        display: none;
      }

      .pf-card {
        min-height: 0;
        padding: 14px;
      }

      .pf-thumb {
        width: 42px;
        height: 42px;
        flex-basis: 42px;
      }

      .pf-card-title {
        font-size: 15px;
      }
    }

    @media (max-width: 420px) {
      .pf {
        padding-inline: 13px;
      }

      .pf-product-wrap {
        width: 78%;
        height: 290px;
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

    const sectionTitle = this.getText(
      config.section_title
    );

    const subtitle = this.getText(
      config.subtitle
    );

    const productImage = this.pickImage(
      config,
      "product_image"
    );

    const productImageAlt = this.getText(
      config.product_image_alt,
      sectionTitle || "صورة المنتج"
    );

    const features = this.getFeatures(config);

    return html`
      <section
        class="pf"
        style=${this.getSectionStyle(config)}
      >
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

            ${productImage &&
            !this.failedImages.has(productImage)
              ? html`
                  <div class="pf-product-wrap">
                    ${this.renderImage(
                      productImage,
                      productImageAlt,
                      "pf-product",
                      "eager"
                    )}
                  </div>
                `
              : ""}

            ${features.map(
              (feature) => html`
                <div
                  class="pf-pin"
                  data-side=${feature.side}
                  style=${`top: ${feature.top}%`}
                >
                  <article class="pf-card">

                    ${feature.side === "left"
                      ? html`
                          ${feature.title || feature.description
                            ? html`
                                <div class="pf-card-content">
                                  ${feature.title
                                    ? html`
                                        <h3 class="pf-card-title">
                                          ${feature.title}
                                        </h3>
                                      `
                                    : ""}

                                  ${feature.description
                                    ? html`
                                        <p class="pf-card-text">
                                          ${feature.description}
                                        </p>
                                      `
                                    : ""}
                                </div>
                              `
                            : ""}
                          ${feature.image &&
                          !this.failedImages.has(feature.image)
                            ? html`
                                <span class="pf-thumb">
                                  ${this.renderImage(
                                    feature.image,
                                    feature.title || "صورة الميزة",
                                    "",
                                    "lazy"
                                  )}
                                </span>
                              `
                            : ""}
                        `
                      : html`
                          ${feature.image &&
                          !this.failedImages.has(feature.image)
                            ? html`
                                <span class="pf-thumb">
                                  ${this.renderImage(
                                    feature.image,
                                    feature.title || "صورة الميزة",
                                    "",
                                    "lazy"
                                  )}
                                </span>
                              `
                            : ""}
                          ${feature.title || feature.description
                            ? html`
                                <div class="pf-card-content">
                                  ${feature.title
                                    ? html`
                                        <h3 class="pf-card-title">
                                          ${feature.title}
                                        </h3>
                                      `
                                    : ""}

                                  ${feature.description
                                    ? html`
                                        <p class="pf-card-text">
                                          ${feature.description}
                                        </p>
                                      `
                                    : ""}
                                </div>
                              `
                            : ""}
                        `}

                  </article>
                </div>
              `
            )}

          </div>
        </div>
      </section>
    `;
  }
}

import { LitElement as l, html as a, css as f } from "lit";
import { keyed as g } from "lit/directives/keyed.js";
const c = class c extends l {
  constructor() {
    super(), this.config = {}, this.data = {}, this.failedImages = /* @__PURE__ */ new Set();
  }
  // =========================================
  // CONFIG
  // =========================================
  parseObject(t) {
    if (typeof t == "string")
      try {
        t = JSON.parse(t);
      } catch {
        return {};
      }
    return t && typeof t == "object" && !Array.isArray(t) ? t : {};
  }
  isEmpty(t) {
    if (t == null) return !0;
    if (typeof t == "string")
      return !t.trim();
    if (Array.isArray(t))
      return t.length === 0 || t.every((e) => this.isEmpty(e));
    if (typeof t == "object") {
      const e = Object.values(t);
      return e.length === 0 || e.every((i) => this.isEmpty(i));
    }
    return !1;
  }
  readFields(t) {
    const e = {};
    if (!Array.isArray(t)) return e;
    for (const i of t) {
      if (!i || typeof i != "object") continue;
      const s = i;
      typeof s.id == "string" && (e[s.id] = s.value);
    }
    return e;
  }
  get settings() {
    const t = this.parseObject(this.config), e = this.parseObject(this.data), i = [
      this.readFields(e.fields),
      this.readFields(t.fields),
      e,
      this.parseObject(e.settings),
      this.parseObject(t.data),
      this.parseObject(t.config),
      this.parseObject(t.settings),
      t
    ], s = {};
    for (const p of i)
      for (const [n, r] of Object.entries(p))
        this.isEmpty(r) && !this.isEmpty(s[n]) || (s[n] = r);
    return s;
  }
  getText(t, e = "") {
    var n;
    if (typeof t == "string")
      return t.trim() || e;
    const i = this.parseObject(t), s = typeof document < "u" && ((n = document.documentElement.lang) == null ? void 0 : n.slice(0, 2)) || "ar", p = i[s] ?? i.ar ?? i.en;
    return typeof p == "string" && p.trim() || e;
  }
  // =========================================
  // IMAGE URL
  // =========================================
  looksLikeUrl(t) {
    return /^(https?:)?\/\//i.test(t) || /^(data:image\/|blob:|\/|\.\/)/i.test(t) || /\.(png|jpe?g|webp|gif|svg|avif)(\?.*)?$/i.test(t);
  }
  getImageUrl(t, e = 0) {
    if (e > 8 || t == null) return "";
    if (typeof t == "string") {
      const n = t.trim();
      if (!n) return "";
      if (/^[\[{"]/.test(n))
        try {
          const r = JSON.parse(n);
          return this.getImageUrl(r, e + 1);
        } catch {
          return "";
        }
      return this.looksLikeUrl(n) ? n : "";
    }
    if (typeof t != "object") return "";
    const i = t, s = [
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
      "file"
    ], p = Array.isArray(t) ? Object.keys(t) : [
      .../* @__PURE__ */ new Set([
        ...s,
        ...Object.keys(i)
      ])
    ];
    for (const n of p) {
      const r = t[n], d = this.getImageUrl(r, e + 1);
      if (d) return d;
    }
    return "";
  }
  pickImage(t, e) {
    const i = this.getImageUrl(t[`${e}_url`]);
    return i || this.getImageUrl(t[e]);
  }
  handleImageError(t) {
    this.failedImages = /* @__PURE__ */ new Set([
      ...this.failedImages,
      t
    ]), console.warn(
      "[Creed Features] Failed to load image:",
      t
    );
  }
  renderImage(t, e, i, s) {
    return g(
      t,
      a`
        <img
          class=${i}
          src=${t}
          alt=${e}
          loading=${s}
          decoding="async"
          @error=${() => this.handleImageError(t)}
        />
      `
    );
  }
  // =========================================
  // FEATURES
  // =========================================
  getFeatures(t) {
    const e = [8, 18, 82, 92];
    return [1, 2, 3, 4].map((i) => ({
      image: this.pickImage(
        t,
        `feature_${i}_image`
      ),
      title: this.getText(
        t[`feature_${i}_title`]
      ),
      description: this.getText(
        t[`feature_${i}_description`]
      ),
      side: i % 2 ? "left" : "right",
      top: e[i - 1]
    })).filter(
      (i) => i.title || i.description || i.image
    );
  }
  // =========================================
  // SECTION STYLE
  // =========================================
  getSectionStyle(t) {
    const e = (i, s) => this.getText(t[i], s);
    return `
      --pf-bg: ${e("background", "#f5f4f2")};
      --pf-title: ${e("title_color", "#14181f")};
      --pf-subtitle: ${e("subtitle_color", "#5b6573")};

      --pf-card-bg: ${e("card_background", "#ffffff")};
      --pf-card-border: ${e("card_border", "#f1f1f2")};
      --pf-card-title: ${e("card_title_color", "#14181f")};
      --pf-card-text: ${e("card_text_color", "#6b7280")};

      --pf-accent: ${e("accent_color", "#8d4dff")};
    `;
  }
  // =========================================
  // RENDER
  // =========================================
  render() {
    const t = this.settings, e = this.getText(
      t.section_title
    ), i = this.getText(
      t.subtitle
    ), s = this.pickImage(
      t,
      "product_image"
    ), p = this.getText(
      t.product_image_alt,
      e || "صورة المنتج"
    ), n = this.getFeatures(t);
    return a`
      <section
        class="pf"
        style=${this.getSectionStyle(t)}
      >
        <div class="pf-inner">

          ${e || i ? a`
                <header class="pf-header">
                  ${e ? a`
                        <h2 class="pf-title">
                          ${e}
                        </h2>
                      ` : ""}

                  ${i ? a`
                        <p class="pf-subtitle">
                          ${i}
                        </p>
                      ` : ""}
                </header>
              ` : ""}

          <div class="pf-stage">

            ${s && !this.failedImages.has(s) ? a`
                  <div class="pf-product-wrap">
                    ${this.renderImage(
      s,
      p,
      "pf-product",
      "eager"
    )}
                  </div>
                ` : ""}

            ${n.map(
      (r) => a`
                <div
                  class="pf-pin"
                  data-side=${r.side}
                  style=${`top: ${r.top}%`}
                >
                  <article class="pf-card">

                    ${r.side === "left" ? a`
                          ${r.title || r.description ? a`
                                <div class="pf-card-content">
                                  ${r.title ? a`
                                        <h3 class="pf-card-title">
                                          ${r.title}
                                        </h3>
                                      ` : ""}

                                  ${r.description ? a`
                                        <p class="pf-card-text">
                                          ${r.description}
                                        </p>
                                      ` : ""}
                                </div>
                              ` : ""}
                          ${r.image && !this.failedImages.has(r.image) ? a`
                                <span class="pf-thumb">
                                  ${this.renderImage(
        r.image,
        r.title || "صورة الميزة",
        "",
        "lazy"
      )}
                                </span>
                              ` : ""}
                        ` : a`
                          ${r.image && !this.failedImages.has(r.image) ? a`
                                <span class="pf-thumb">
                                  ${this.renderImage(
        r.image,
        r.title || "صورة الميزة",
        "",
        "lazy"
      )}
                                </span>
                              ` : ""}
                          ${r.title || r.description ? a`
                                <div class="pf-card-content">
                                  ${r.title ? a`
                                        <h3 class="pf-card-title">
                                          ${r.title}
                                        </h3>
                                      ` : ""}

                                  ${r.description ? a`
                                        <p class="pf-card-text">
                                          ${r.description}
                                        </p>
                                      ` : ""}
                                </div>
                              ` : ""}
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
};
c.properties = {
  config: { type: Object },
  data: { type: Object },
  failedImages: { state: !0 }
}, c.styles = f`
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
let o = c;
typeof o < "u" && o.registerSallaComponent("salla-creed-features");
export {
  o as default
};

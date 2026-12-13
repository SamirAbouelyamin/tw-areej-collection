import { LitElement as s, css as n, html as i } from "lit";
const a = class a extends s {
  constructor() {
    super(), this.handleScroll = () => {
      const r = this.carousel;
      if (!r) return;
      const o = r.scrollWidth - r.clientWidth;
      if (o <= 0) {
        this.progress = 100;
        return;
      }
      const l = Math.min(1, Math.abs(r.scrollLeft) / o);
      this.progress = 25 + l * 75;
    }, this.next = () => {
      const r = this.carousel;
      r && r.scrollBy({
        left: -r.clientWidth * 0.8,
        behavior: "smooth"
      });
    }, this.previous = () => {
      const r = this.carousel;
      r && r.scrollBy({
        left: r.clientWidth * 0.8,
        behavior: "smooth"
      });
    }, this.progress = 25;
  }
  get settings() {
    if (this.config && typeof this.config == "object")
      return this.config;
    if (typeof this.config == "string")
      try {
        const r = JSON.parse(this.config);
        return r && typeof r == "object" ? r : {};
      } catch {
        return console.error("[CreedGallery] Invalid config:", this.config), {};
      }
    return {};
  }
  get carousel() {
    return this.renderRoot.querySelector(".gallery-carousel");
  }
  render() {
    const r = this.settings, o = [1, 2, 3, 4].map((e) => ({
      image: r[`image_${e}`] || "https://iili.io/onOomRR.png",
      alt: r[`image_${e}_alt`] || "زجاجة كريد أفينتوس",
      label: r[`image_${e}_label`] || "",
      zoom: ["", "zoom-top", "zoom-mid", "zoom-angle"][e - 1]
    })), l = `
      --gallery-bg: ${r.bg_color || "#0D071A"};
      --gallery-title-color: ${r.title_color || "#FFFFFF"};
      --gallery-desc-color: ${r.desc_color || "#C4B5FD"};
      --gallery-accent: ${r.accent_color || "#8D4DFF"};
      --gallery-accent-light: ${r.accent_light || "#C8A4FF"};
      --gallery-card-bg: ${r.card_bg || "#1C0D35"};
      --gallery-tag-bg: ${r.tag_bg || "rgba(13,7,26,.85)"};
      --gallery-tag-color: ${r.tag_color || "#FFFFFF"};
      --gallery-border: ${r.border_color || "rgba(200,164,255,.25)"};
      --gallery-control-bg: ${r.control_bg || "rgba(22,11,42,.82)"};
      --gallery-control-color: ${r.control_color || "#FFFFFF"};
      --gallery-progress-bg: ${r.progress_bg || "rgba(200,164,255,.15)"};
      --gallery-glow: ${r.glow_color || "rgba(141,77,255,.3)"};
    `;
    return i`
      <section class="section" id="gallery" style=${l}>
        <div class="container">
          <div class="stitle reveal in">
            <h2>${r.heading || "صور العطر"}</h2>
            <p>
              ${r.subtitle || "استعرض تفاصيل زجاجة كريد أفينتوس الفاخرة من زوايا متعددة"}
            </p>
          </div>
        </div>

        <div
          class="gallery-carousel reveal in"
          @scroll=${this.handleScroll}
        >
          ${o.map(
      (e) => i`
              <div class="card ${e.zoom}">
                <img
                  src=${e.image}
                  alt=${e.alt}
                  loading="lazy"
                  draggable="false"
                />
                <div class="card-tag">${e.label}</div>
              </div>
            `
    )}
        </div>

        <div class="controls">
          <button
            class="arrow"
            type="button"
            aria-label="السابق"
            @click=${this.previous}
          >
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="2.4"
              stroke-linecap="round"
              stroke-linejoin="round"
            >
              <path d="m9 18 6-6-6-6"></path>
            </svg>
          </button>

          <div class="progress">
            <i style="width:${this.progress}%"></i>
          </div>

          <button
            class="arrow"
            type="button"
            aria-label="التالي"
            @click=${this.next}
          >
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="2.4"
              stroke-linecap="round"
              stroke-linejoin="round"
            >
              <path d="m15 18-6-6 6-6"></path>
            </svg>
          </button>
        </div>
      </section>
    `;
  }
};
a.properties = {
  config: { type: Object },
  progress: { state: !0 }
}, a.styles = n`
    :host {
      display: block;
      direction: rtl;
      color: var(--gallery-title-color);
    }

    * {
      box-sizing: border-box;
    }

    .section {
      position: relative;
      padding-block: clamp(72px, 11vh, 128px);
      overflow: hidden;
      background: var(--gallery-bg);
    }

    .container {
      width: 100%;
      max-width: 1240px;
      margin-inline: auto;
      padding-inline: clamp(16px, 4vw, 48px);
    }

    .stitle {
      margin-bottom: clamp(28px, 4vw, 48px);
    }

    .stitle h2 {
      display: flex;
      align-items: center;
      gap: 16px;
      margin: 0;
      font-weight: 900;
      font-size: clamp(34px, 4.4vw, 56px);
      line-height: 1.25;
      color: var(--gallery-title-color);
    }

    .stitle h2::before {
      content: "";
      flex: none;
      width: 8px;
      height: 0.72em;
      border-radius: 4px;
      background: linear-gradient(
        var(--gallery-accent-light),
        var(--gallery-accent)
      );
    }

    .stitle p {
      margin: 10px 24px 0 0;
      color: var(--gallery-desc-color);
      font-size: clamp(16px, 1.6vw, 23px);
      line-height: 1.8;
    }

    .reveal {
      opacity: 1;
      transform: none;
    }

    .gallery-carousel {
      --card-h: clamp(300px, 42vw, 520px);

      display: flex;
      gap: clamp(16px, 2.4vw, 34px);
      overflow-x: auto;
      overscroll-behavior-x: contain;
      scroll-snap-type: x mandatory;
      scroll-padding-inline: clamp(16px, 4vw, 48px);
      padding: 10px clamp(16px, 4vw, 48px) 34px;
      scrollbar-width: none;
      cursor: grab;
      -webkit-mask-image: linear-gradient(
        90deg,
        transparent,
        #000 5%,
        #000 95%,
        transparent
      );
      mask-image: linear-gradient(
        90deg,
        transparent,
        #000 5%,
        #000 95%,
        transparent
      );
    }

    .gallery-carousel::-webkit-scrollbar {
      display: none;
    }

    .card {
      position: relative;
      flex: none;
      height: var(--card-h);
      aspect-ratio: 4 / 5;
      border-radius: 20px;
      overflow: hidden;
      scroll-snap-align: start;
      background: var(--gallery-card-bg);
      box-shadow:
        0 22px 40px rgba(0, 0, 0, 0.55),
        0 0 0 1px var(--gallery-border);
      transition:
        transform 0.45s cubic-bezier(.16, 1, .3, 1),
        box-shadow 0.45s;
      display: grid;
      place-items: center;
      padding: 24px;
    }

    .card:hover {
      transform: translateY(-8px);
      box-shadow:
        0 30px 50px rgba(0, 0, 0, 0.6),
        0 0 0 1px var(--gallery-accent-light),
        0 0 40px var(--gallery-glow);
    }

    .card img {
      width: 100%;
      height: 100%;
      object-fit: contain;
      filter: drop-shadow(0 18px 28px rgba(0, 0, 0, 0.6));
      user-select: none;
      -webkit-user-drag: none;
      transition: transform 0.5s cubic-bezier(.16, 1, .3, 1);
    }

    .card.zoom-top img {
      transform: scale(1.45) translateY(14%);
    }

    .card.zoom-mid img {
      transform: scale(1.6) translateY(-10%);
    }

    .card.zoom-angle img {
      transform: scale(1.12) rotate(-5deg);
    }

    .card-tag {
      position: absolute;
      bottom: 16px;
      right: 16px;
      left: 16px;
      padding: 10px 16px;
      border-radius: 14px;
      background: var(--gallery-tag-bg);
      backdrop-filter: blur(8px);
      -webkit-backdrop-filter: blur(8px);
      border: 1px solid var(--gallery-border);
      text-align: center;
      font-weight: 700;
      font-size: 16px;
      line-height: 1.6;
      color: var(--gallery-tag-color);
    }

    .controls {
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 20px;
      margin-top: 28px;
      padding-inline: 16px;
    }

    .arrow {
      flex: none;
      width: 48px;
      height: 48px;
      border-radius: 50%;
      display: grid;
      place-items: center;
      color: var(--gallery-control-color);
      background: var(--gallery-control-bg);
      border: 1px solid var(--gallery-border);
      transition:
        background 0.25s,
        opacity 0.25s,
        transform 0.25s;
      cursor: pointer;
    }

    .arrow:hover {
      background: var(--gallery-accent);
      transform: scale(1.06);
    }

    .progress {
      position: relative;
      width: min(400px, 50vw);
      height: 6px;
      border-radius: 3px;
      background: var(--gallery-progress-bg);
      overflow: hidden;
    }

    .progress i {
      position: absolute;
      inset-block: 0;
      right: 0;
      width: 25%;
      border-radius: 3px;
      background: var(--gallery-accent);
      transition: width 0.2s linear;
    }

    @media (max-width: 720px) {
      .gallery-carousel {
        --card-h: clamp(290px, 84vw, 420px);
      }

      .card {
        padding: 20px;
      }

      .card-tag {
        font-size: 14px;
      }

      .controls {
        gap: 14px;
      }

      .arrow {
        width: 44px;
        height: 44px;
      }
    }

    @media (prefers-reduced-motion: reduce) {
      *,
      *::before,
      *::after {
        transition: none !important;
        animation: none !important;
      }
    }
  `;
let t = a;
typeof t < "u" && t.registerSallaComponent("salla-creed-gallery");
export {
  t as default
};

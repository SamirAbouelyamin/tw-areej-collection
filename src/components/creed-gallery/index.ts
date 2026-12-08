
import { css, html, LitElement } from "lit";

export default class CreedGallery extends LitElement {
  static properties = {
    config: { type: Object },
    progress: { state: true }
  };

  declare config: Record<string, any> | string | undefined;
  declare progress: number;

  constructor() {
    super();
    this.progress = 25;
  }

  private get settings(): Record<string, any> {
    if (this.config && typeof this.config === "object") {
      return this.config;
    }

    if (typeof this.config === "string") {
      try {
        const parsed = JSON.parse(this.config);
        return parsed && typeof parsed === "object" ? parsed : {};
      } catch {
        console.error("[CreedGallery] Invalid config:", this.config);
        return {};
      }
    }

    return {};
  }

  private get carousel(): HTMLElement | null {
    return this.renderRoot.querySelector(".gallery-carousel");
  }

  private handleScroll = () => {
    const carousel = this.carousel;
    if (!carousel) return;

    const maxScroll = carousel.scrollWidth - carousel.clientWidth;

    if (maxScroll <= 0) {
      this.progress = 100;
      return;
    }

    const ratio = Math.min(1, Math.abs(carousel.scrollLeft) / maxScroll);
    this.progress = 25 + ratio * 75;
  };

  private next = () => {
    const carousel = this.carousel;
    if (!carousel) return;

    carousel.scrollBy({
      left: -carousel.clientWidth * 0.8,
      behavior: "smooth"
    });
  };

  private previous = () => {
    const carousel = this.carousel;
    if (!carousel) return;

    carousel.scrollBy({
      left: carousel.clientWidth * 0.8,
      behavior: "smooth"
    });
  };

  static styles = css`
    :host {
      display: block;
      direction: rtl;
      font-family: "Cairo", sans-serif;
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

  render() {
    const config = this.settings;

    const images = [1, 2, 3, 4].map((i) => ({
      image: config[`image_${i}`] || "https://iili.io/onOomRR.png",
      alt: config[`image_${i}_alt`] || "زجاجة كريد أفينتوس",
      label: config[`image_${i}_label`] || "",
      zoom: ["", "zoom-top", "zoom-mid", "zoom-angle"][i - 1]
    }));

    const style = `
      --gallery-bg: ${config.bg_color || "#0D071A"};
      --gallery-title-color: ${config.title_color || "#FFFFFF"};
      --gallery-desc-color: ${config.desc_color || "#C4B5FD"};
      --gallery-accent: ${config.accent_color || "#8D4DFF"};
      --gallery-accent-light: ${config.accent_light || "#C8A4FF"};
      --gallery-card-bg: ${config.card_bg || "#1C0D35"};
      --gallery-tag-bg: ${config.tag_bg || "rgba(13,7,26,.85)"};
      --gallery-tag-color: ${config.tag_color || "#FFFFFF"};
      --gallery-border: ${config.border_color || "rgba(200,164,255,.25)"};
      --gallery-control-bg: ${config.control_bg || "rgba(22,11,42,.82)"};
      --gallery-control-color: ${config.control_color || "#FFFFFF"};
      --gallery-progress-bg: ${config.progress_bg || "rgba(200,164,255,.15)"};
      --gallery-glow: ${config.glow_color || "rgba(141,77,255,.3)"};
    `;

    return html`
      <section class="section" id="gallery" style=${style}>
        <div class="container">
          <div class="stitle reveal in">
            <h2>${config.heading || "صور العطر"}</h2>
            <p>
              ${config.subtitle ||
              "استعرض تفاصيل زجاجة كريد أفينتوس الفاخرة من زوايا متعددة"}
            </p>
          </div>
        </div>

        <div
          class="gallery-carousel reveal in"
          @scroll=${this.handleScroll}
        >
          ${images.map(
            (item) => html`
              <div class="card ${item.zoom}">
                <img
                  src=${item.image}
                  alt=${item.alt}
                  loading="lazy"
                  draggable="false"
                />
                <div class="card-tag">${item.label}</div>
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
}

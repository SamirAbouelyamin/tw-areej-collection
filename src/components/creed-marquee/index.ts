
import { css, html, LitElement } from "lit";

const defaultTopItems = [
  ["ثبات عالي", "أكثر من 24 ساعة"],
  ["السعر الحصري", "100 ريال فقط"],
  ["أناناس وبرغموت", "افتتاحية منعشة"],
  ["خشب البتولا", "طابع دخاني فاخر"],
  ["مسك وعنبر", "قاعدة ملكية دافئة"],
  ["حجم 100 مل", "أو دو بارفيوم"],
];

const defaultBottomItems = [
  ["توصيل سريع", "لجميع المدن"],
  ["دفع آمن", "عند الاستلام"],
  ["فوحان قوي", "حضور لا يُنسى"],
  ["مناسب للإهداء", "تصميم فاخر"],
  ["لكل الفصول", "صباحاً ومساءً"],
  ["كمية محدودة", "100 ريال فقط"],
];

type MarqueeConfig = Record<string, any>;

export default class CreedMarquee extends LitElement {
  static properties = {
    config: { type: Object },
  };

  declare config: MarqueeConfig | string | undefined;

  constructor() {
    super();
    this.config = {};
  }

  private get settings(): MarqueeConfig {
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

    return value !== undefined && value !== null && value !== ""
      ? String(value)
      : fallback;
  }

  private getNumber(key: string, fallback: number): number {
    const value = Number(this.settings[key]);

    return Number.isFinite(value) && value > 0
      ? value
      : fallback;
  }

  private getItems(
    prefix: "top" | "bottom",
    defaults: string[][]
  ): string[][] {
    return defaults.map(([defaultTitle, defaultSubtitle], index) => {
      const number = index + 1;

      return [
        this.getValue(
          `${prefix}_title_${number}`,
          defaultTitle
        ),
        this.getValue(
          `${prefix}_subtitle_${number}`,
          defaultSubtitle
        ),
      ];
    });
  }

  static styles = css`
    :host {
      display: block;
      width: 100%;
      color: var(--text-color, #f6f2ff);
      font-family: var(--font-body, "Cairo", sans-serif);
    }

    * {
      box-sizing: border-box;
    }

    .section {
      position: relative;
      width: 100%;
      padding-block: clamp(32px, 5vh, 64px);
      overflow: hidden;
      background: var(--section-bg, #0d071a);
    }

    .marquee {
      --tw: clamp(140px, 16vw, 224px);
      --gap: 22px;
      --dur: 30s;

      direction: ltr;
      width: 100%;
      overflow: hidden;
      margin-bottom: 26px;

      -webkit-mask-image: linear-gradient(
        90deg,
        transparent,
        #000 12%,
        #000 88%,
        transparent
      );

      mask-image: linear-gradient(
        90deg,
        transparent,
        #000 12%,
        #000 88%,
        transparent
      );
    }

    .marquee:last-child {
      margin-bottom: 0;
    }

    .marquee-track {
      display: flex;
      align-items: center;
      gap: var(--gap);
      width: max-content;
      animation: marquee var(--dur) linear infinite;
      will-change: transform;
    }

    .marquee.rev .marquee-track {
      animation-direction: reverse;
    }

    .marquee:hover .marquee-track {
      animation-play-state: paused;
    }

    @keyframes marquee {
      to {
        transform: translateX(calc(-50% - var(--gap) / 2));
      }
    }

    .logo-tile {
      flex: none;
      width: var(--tw);
      height: calc(var(--tw) * .625);

      display: grid;
      place-items: center;

      text-align: center;
      padding: 12px;

      border-radius: 18px;

      background: var(
        --tile-background,
        linear-gradient(145deg, #ffffff12, #ffffff05)
      );

      border: 1px solid var(
        --tile-border,
        rgba(200, 164, 255, .18)
      );

      transition:
        border-color .3s,
        background .3s;

      direction: rtl;
    }

    .logo-tile:hover {
      border-color: var(--tile-hover-border, #c8a4ff80);
    }

    .logo-tile strong {
      display: block;
      font-size: clamp(14px, 1.4vw, 18px);
      font-weight: 900;
      color: var(--text-color, #f6f2ff);
      line-height: 1.5;
    }

    .logo-tile span {
      display: block;
      font-size: clamp(11px, 1vw, 13px);
      color: var(--subtitle-color, #c8a4ff);
      margin-top: 4px;
      line-height: 1.5;
    }

    @media (max-width: 720px) {
      .marquee {
        --tw: clamp(140px, 40vw, 190px);
        --gap: 14px;
        margin-bottom: 18px;
      }

      .logo-tile {
        border-radius: 14px;
        padding: 10px;
      }
    }

    @media (prefers-reduced-motion: reduce) {
      .marquee-track {
        animation: none !important;
        transform: none !important;
      }

      .marquee {
        overflow-x: auto;
        scrollbar-width: none;
      }

      .marquee::-webkit-scrollbar {
        display: none;
      }
    }
  `;

  private renderItems(items: string[][], duplicate = false) {
    return items.map(
      ([title, subtitle]) => html`
        <div
          class="logo-tile"
          aria-hidden=${duplicate ? "true" : "false"}
        >
          <div>
            <strong>${title}</strong>
            <span>${subtitle}</span>
          </div>
        </div>
      `
    );
  }

  private renderMarquee(
    items: string[][],
    duration: number,
    reverse = false
  ) {
    return html`
      <div
        class="marquee ${reverse ? "rev" : ""}"
        style="--dur: ${duration}s"
      >
        <div class="marquee-track">
          ${this.renderItems(items)}
          ${this.renderItems(items, true)}
        </div>
      </div>
    `;
  }

  render() {
    const topItems = this.getItems("top", defaultTopItems);
    const bottomItems = this.getItems("bottom", defaultBottomItems);

    const sectionBg = this.getValue("section_bg", "#0D071A");
    const textColor = this.getValue("text_color", "#F6F2FF");
    const subtitleColor = this.getValue("subtitle_color", "#C8A4FF");
    const tileBackground = this.getValue("tile_background", "#1C0D35");
    const tileBorder = this.getValue("tile_border", "#54229B");
    const tileHoverBorder = this.getValue("tile_hover_border", "#C8A4FF");

    const firstSpeed = this.getNumber("first_speed", 30);
    const secondSpeed = this.getNumber("second_speed", 34);

    return html`
      <section
        class="section"
        style="
          --section-bg: ${sectionBg};
          --text-color: ${textColor};
          --subtitle-color: ${subtitleColor};
          --tile-background: ${tileBackground};
          --tile-border: ${tileBorder};
          --tile-hover-border: ${tileHoverBorder};
        "
      >
        ${this.renderMarquee(topItems, firstSpeed)}
        ${this.renderMarquee(bottomItems, secondSpeed, true)}
      </section>
    `;
  }
}

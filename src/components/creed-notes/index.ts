
import { css, html, LitElement } from "lit";

type CreedNote = {
  image: string;
  imageAlt: string;
  label: string;
  title: string;
  description: string;
};

type CreedNotesData = Record<string, any>;

export default class CreedNotes extends LitElement {
static properties = {
  config: { type: Object },
  activeIndex: { state: true }
};

declare config: CreedNotesData | string | undefined;
declare activeIndex: number;

  private touchStartX = 0;
  private touchStartY = 0;

constructor() {
  super();
  this.activeIndex = 0;
}

  // =========================================
  // CONFIG
  // =========================================

  private parseConfig(
    source: CreedNotesData | string | undefined
  ): CreedNotesData {
    if (source && typeof source === "object" && !Array.isArray(source)) {
      return source;
    }

    if (typeof source === "string") {
      try {
        const parsed = JSON.parse(source);

        if (
          parsed &&
          typeof parsed === "object" &&
          !Array.isArray(parsed)
        ) {
          return parsed;
        }
      } catch {
        console.error("[CreedNotes] Invalid settings:", source);
      }
    }

    return {};
  }

private get settings(): CreedNotesData {
  return this.parseConfig(this.config);
}

  // =========================================
  // SETTINGS HELPERS
  // =========================================

  private textSetting(
    key: string,
    fallback: string
  ): string {
    const value = this.settings[key];

    if (value === undefined || value === null) {
      return fallback;
    }

    return String(value);
  }

  private numberSetting(
    key: string,
    fallback: number,
    min: number,
    max: number
  ): number {
    const rawValue = this.settings[key];

    if (
      rawValue === undefined ||
      rawValue === null ||
      rawValue === ""
    ) {
      return fallback;
    }

    const value = Number(rawValue);

    if (!Number.isFinite(value)) {
      return fallback;
    }

    return Math.min(max, Math.max(min, Math.floor(value)));
  }

  // =========================================
  // SLIDES
  // =========================================

  private get notes(): CreedNote[] {
    const defaults: CreedNote[] = [
      {
        image: "https://iili.io/onOomRR.png",
        imageAlt: "افتتاحية كريد أفينتوس",
        label: "01 / الافتتاحية",
        title: "أناناس وبرغموت",
        description:
          "نفحات مشرقة من الأناناس الاستوائي، والبرغموت الإيطالي، والتفاح الأخضر والعنب الأسود تمنحك بداية قوية."
      },
      {
        image: "https://iili.io/onOomRR.png",
        imageAlt: "قلب عطر كريد أفينتوس",
        label: "02 / قلب العطر",
        title: "خشب البتولا والباتشولي",
        description:
          "الطابع الرجولي الفريد لخشب البتولا المدخن مع الباتشولي ونعومة الياسمين المغربي والورد."
      },
      {
        image: "https://iili.io/onOomRR.png",
        imageAlt: "قاعدة كريد أفينتوس",
        label: "03 / القاعدة",
        title: "المسك والعنبر والسنديان",
        description:
          "قاعدة دافئة وغنية من المسك الفاخر وطحلب السنديان والعنبر والفانيليا."
      },
      {
        image: "https://iili.io/onOomRR.png",
        imageAlt: "عرض كريد أفينتوس",
        label: "04 / العرض الحصري",
        title: "100 مل بـ 100 ريال",
        description:
          "احصل على تجربة كريد أفينتوس الأيقونية بالحجم الكامل 100 مل بسعر استثنائي قدره 100 ريال فقط."
      },
      {
        image: "https://iili.io/onOomRR.png",
        imageAlt: "تجربة كريد أفينتوس",
        label: "05 / التجربة",
        title: "تجربة عطرية استثنائية",
        description:
          "اكتشف تفاصيل العطر وتوازن مكوناته في تجربة تجمع بين الانتعاش والفخامة والثبات."
      }
    ];

    const count = this.numberSetting(
      "notes_count",
      4,
      1,
      5
    );

    const config = this.settings;

    return defaults.slice(0, count).map((item, index) => {
      const number = index + 1;

      return {
        image: this.getImage(
          config[`note_${number}_image`]
        ) || item.image,

        imageAlt:
          this.textSetting(
            `note_${number}_image_alt`,
            item.imageAlt
          ),

        label:
          this.textSetting(
            `note_${number}_label`,
            item.label
          ),

        title:
          this.textSetting(
            `note_${number}_title`,
            item.title
          ),

        description:
          this.textSetting(
            `note_${number}_description`,
            item.description
          )
      };
    });
  }

  private getImage(value: any): string {
    if (typeof value === "string") {
      return value.trim();
    }

    if (value && typeof value === "object") {
      return (
        value.url ||
        value.src ||
        value.image ||
        ""
      );
    }

    return "";
  }

  private get total(): number {
    return this.notes.length;
  }

  private get currentIndex(): number {
    if (this.total === 0) {
      return 0;
    }

    return Math.min(
      Math.max(0, this.activeIndex),
      this.total - 1
    );
  }

  // =========================================
  // CUSTOM COLORS
  // =========================================

  private get customStyle(): string {
    const config = this.settings;

    return `
      --notes-bg: ${config.bg_color || "#0D071A"};
      --notes-title-color: ${config.title_color || "#FFFFFF"};
      --notes-desc-color: ${config.desc_color || "#C4B5FD"};

      --notes-accent: ${config.accent_color || "#8D4DFF"};
      --notes-accent-light: ${config.accent_light || "#C8A4FF"};

      --notes-card-bg: ${config.card_bg || "#1C0D35"};
      --notes-border: ${config.border_color || "rgba(200,164,255,.24)"};

      --notes-badge-bg: ${config.badge_bg || "rgba(141,77,255,.2)"};
      --notes-badge-color: ${config.badge_color || "#C8A4FF"};

      --notes-control-bg: ${config.control_bg || "rgba(22,11,42,.82)"};
      --notes-control-color: ${config.control_color || "#FFFFFF"};

      --notes-dot-bg: ${config.dot_bg || "rgba(141,77,255,.25)"};
      --notes-glow: ${config.glow_color || "rgba(141,77,255,.3)"};
    `;
  }

  // =========================================
  // NAVIGATION
  // =========================================

  private setSlide(index: number): void {
    if (this.total <= 1) {
      this.activeIndex = 0;
      return;
    }

    this.activeIndex =
      (index + this.total) % this.total;
  }

  private next = (): void => {
    this.setSlide(this.currentIndex + 1);
  };

  private previous = (): void => {
    this.setSlide(this.currentIndex - 1);
  };

  private goTo = (index: number): void => {
    this.setSlide(index);
  };

  // =========================================
  // KEYBOARD
  // =========================================

  private handleKeydown = (
    event: KeyboardEvent
  ): void => {
    if (this.total <= 1) return;

    if (event.key === "ArrowLeft") {
      event.preventDefault();
      this.next();
    }

    if (event.key === "ArrowRight") {
      event.preventDefault();
      this.previous();
    }

    if (event.key === "Home") {
      event.preventDefault();
      this.goTo(0);
    }

    if (event.key === "End") {
      event.preventDefault();
      this.goTo(this.total - 1);
    }
  };

  // =========================================
  // TOUCH
  // =========================================

  private handleTouchStart = (
    event: TouchEvent
  ): void => {
    const touch = event.touches[0];

    if (!touch) return;

    this.touchStartX = touch.clientX;
    this.touchStartY = touch.clientY;
  };

  private handleTouchEnd = (
    event: TouchEvent
  ): void => {
    if (this.total <= 1) return;

    const touch = event.changedTouches[0];

    if (!touch) return;

    const diffX = touch.clientX - this.touchStartX;
    const diffY = touch.clientY - this.touchStartY;

    if (
      Math.abs(diffX) > 45 &&
      Math.abs(diffX) > Math.abs(diffY)
    ) {
      this.setSlide(
        this.currentIndex + (diffX > 0 ? -1 : 1)
      );
    }
  };

static styles = css`
  :host {
    display: block;
    width: 100%;
    direction: rtl;
    font-family: "Cairo", sans-serif;
    color: var(--notes-title-color, #fff);
  }

  * {
    box-sizing: border-box;
  }

  button {
    font: inherit;
  }

  .section {
    position: relative;
    width: 100%;
    padding-block: clamp(72px, 11vh, 128px);
    overflow: hidden;
    background: var(--notes-bg);
    color: var(--notes-title-color);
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
    color: var(--notes-title-color);
    font-weight: 900;
    font-size: clamp(34px, 4.4vw, 56px);
    line-height: 1.25;
    overflow-wrap: anywhere;
  }

  .stitle h2::before {
    content: "";
    flex: none;
    width: 8px;
    height: .72em;
    border-radius: 4px;
    background: linear-gradient(
      var(--notes-accent-light),
      var(--notes-accent)
    );
  }

  .stitle p {
    margin: 10px 24px 0 0;
    color: var(--notes-desc-color);
    font-size: clamp(16px, 1.6vw, 23px);
    line-height: 1.8;
    overflow-wrap: anywhere;
  }

  /* =========================================
     3D SLIDER
  ========================================= */

  .slider {
    --sw: min(900px, 82vw);

    position: relative;
    width: 100%;
    height: calc(var(--sw) * .6);
    perspective: 2200px;
    touch-action: pan-y;
    user-select: none;
    outline: none;
  }

  .slider:focus-visible {
    outline: 2px solid var(--notes-accent-light);
    outline-offset: 5px;
  }

  .spread {
    position: absolute;
    top: 0;
    left: 50%;
    width: var(--sw);
    height: 100%;
    margin-left: calc(var(--sw) / -2);
    cursor: pointer;
    transition:
      transform .85s cubic-bezier(.16, 1, .3, 1),
      opacity .6s ease;
    will-change: transform, opacity;
    container-type: size;
  }

  .spread.current {
    cursor: default;
  }

  .bk-fit {
    --fit: min(92cqw, calc(90cqh * var(--r, 1.55)));

    position: absolute;
    top: 50%;
    left: 50%;
    width: var(--fit);
    height: calc(var(--fit) / var(--r, 1.55));
    translate: -50% -50%;

    display: grid;
    grid-template-columns: 1fr 1.1fr;
    align-items: center;

    overflow: hidden;
    border-radius: 26px;

    background: linear-gradient(
      155deg,
      var(--notes-card-bg, #251147),
      var(--notes-bg, #0d071a)
    );

    border: 1px solid var(--notes-border);

    box-shadow:
      0 30px 60px rgba(0, 0, 0, .65),
      0 0 30px var(--notes-glow);
  }

  /* Image */

  .bk-photo {
    height: 100%;
    min-width: 0;
    padding: 24px;

    display: grid;
    place-items: center;

    background: radial-gradient(
      circle at center,
      var(--notes-glow),
      transparent 70%
    );
  }

  .bk-photo img {
    display: block;
    width: 100%;
    height: 100%;
    max-height: 400px;

    object-fit: contain;

    filter: drop-shadow(
      0 20px 30px rgba(0, 0, 0, .65)
    );

    pointer-events: none;
    user-select: none;
    -webkit-user-drag: none;
  }

  /* Information */

  .bk-info {
    position: relative;
    z-index: 2;

    min-width: 0;
    padding: clamp(20px, 3.2vw, 44px);

    text-align: right;
  }

  .bk-info small {
    display: inline-block;
    max-width: 100%;

    padding: 6px 14px;
    border-radius: 999px;

    background: var(--notes-badge-bg);
    border: 1px solid var(--notes-border);

    color: var(--notes-badge-color);

    font-weight: 700;
    font-size: clamp(13px, 1.2vw, 16px);
    line-height: 1.7;

    overflow-wrap: anywhere;
  }

  .bk-info h3 {
    margin: 14px 0 12px;

    color: var(--notes-title-color);

    font-weight: 900;
    font-size: clamp(22px, 2.8vw, 38px);
    line-height: 1.3;

    overflow-wrap: anywhere;
  }

  .bk-info p {
    margin: 0;

    color: var(--notes-desc-color);

    font-size: clamp(14px, 1.45vw, 19px);
    line-height: 1.8;

    overflow-wrap: anywhere;
  }

  /* Shade */

  .shade {
    position: absolute;
    inset: 0;

    border-radius: 26px;

    background: radial-gradient(
      closest-side,
      rgba(13, 7, 26, .55),
      rgba(13, 7, 26, .8)
    );

    filter: blur(20px);
    pointer-events: none;

    transition: opacity .6s ease;
  }

  /* =========================================
     CONTROLS
  ========================================= */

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

    display: grid;
    place-items: center;

    padding: 0;

    border-radius: 50%;

    color: var(--notes-control-color);
    background: var(--notes-control-bg);

    border: 1px solid var(--notes-border);

    cursor: pointer;

    transition:
      background .25s,
      transform .25s,
      opacity .25s;
  }

  .arrow:hover {
    background: var(--notes-accent);
    transform: scale(1.06);
  }

  .arrow:active {
    transform: scale(.94);
  }

  .arrow:focus-visible,
  .dot:focus-visible {
    outline: 2px solid var(--notes-accent-light);
    outline-offset: 3px;
  }

  .dots {
    display: flex;
    align-items: center;
    gap: 12px;
  }

  .dot {
    width: 14px;
    height: 10px;

    padding: 0;
    border: 0;
    border-radius: 5px;

    background: var(--notes-dot-bg);

    cursor: pointer;

    transition:
      width .45s cubic-bezier(.16, 1, .3, 1),
      background .3s,
      box-shadow .3s;
  }

  .dot.active {
    width: 48px;

    background: var(--notes-accent);

    box-shadow: 0 0 14px var(--notes-glow);
  }

  /* =========================================
     RESPONSIVE
  ========================================= */

  @media (max-width: 900px) {
    .slider {
      --sw: 90vw;
    }

    .bk-fit {
      grid-template-columns: 1fr 1fr;
    }

    .bk-info {
      padding: 24px;
    }
  }

  @media (max-width: 720px) {
    .section {
      padding-block: 64px;
    }

    .stitle h2 {
      font-size: clamp(28px, 7vw, 38px);
    }

    .stitle p {
      font-size: 15px;
    }

    .slider {
      --sw: 88vw;
      height: 430px;
    }

    .bk-fit {
      width: 100%;
      height: 100%;

      grid-template-columns: 1fr;
      grid-template-rows: 190px 1fr;

      border-radius: 22px;
    }

    .bk-photo {
      min-height: 0;
      padding: 14px;
    }

    .bk-photo img {
      max-height: 160px;
    }

    .bk-info {
      padding: 18px;
      text-align: center;
    }

    .bk-info h3 {
      margin: 12px 0 9px;
      font-size: clamp(21px, 5.5vw, 27px);
    }

    .bk-info p {
      font-size: 14px;
      line-height: 1.9;
    }

    .controls {
      gap: 14px;
      margin-top: 24px;
    }

    .arrow {
      width: 42px;
      height: 42px;
    }

    .dots {
      gap: 8px;
    }

    .dot {
      width: 10px;
      height: 9px;
    }

    .dot.active {
      width: 34px;
    }
  }

  @media (max-width: 380px) {
    .slider {
      --sw: 90vw;
      height: 410px;
    }

    .bk-info {
      padding: 14px;
    }

    .bk-info p {
      font-size: 13px;
    }

    .controls {
      gap: 10px;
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

  // =========================================
  // RENDER
  // =========================================

  render() {
    const config = this.settings;
    const notes = this.notes;
    const activeIndex = this.currentIndex;
    const currentNote = notes[activeIndex];

    return html`
      <section
        class="section"
        style=${this.customStyle}
        aria-label=${config.heading || "الهرم العطري"}
      >
        <div class="container">
          <div class="stitle">
            <h2>
              ${config.heading || "الهرم العطري"}
            </h2>

            <p>
              ${config.subtitle ||
              "تركيبة متوازنة بين الانتعاش الفاكهي والفخامة الخشبية المدخنة"}
            </p>
          </div>
        </div>

        
<div
  class="slider"
  tabindex="0"
  role="region"
  aria-roledescription="عارض شرائح"
  aria-label="مراحل الهرم العطري"
  @keydown=${this.handleKeydown}
  @touchstart=${this.handleTouchStart}
  @touchend=${this.handleTouchEnd}
>
  ${notes.map((note, index) => {
    const offset = index - activeIndex;
    const abs = Math.abs(offset);

    const scale = Math.max(0.7, 1 - abs * 0.16);
    const opacity = abs > 2 ? 0 : 1 - abs * 0.22;
    const zIndex = this.total - abs;

    return html`
      <div
        class="spread ${index === activeIndex ? "current" : ""}"
        style=${`
          transform:
            translateX(${offset * -58}%)
            scale(${scale})
            rotateY(${offset * 14}deg);
          z-index: ${zIndex};
          opacity: ${opacity};
          pointer-events: ${abs <= 2 ? "auto" : "none"};
        `}
        role="group"
        aria-roledescription="شريحة"
        aria-label=${`الشريحة ${index + 1} من ${this.total}`}
        aria-hidden=${index !== activeIndex}
        @click=${() => {
          if (index !== activeIndex) {
            this.goTo(index);
          }
        }}
      >
        <div class="bk-fit" style="--r:1.55">
          <div class="bk-photo">
            <img
              src=${note.image}
              alt=${note.imageAlt}
              loading="lazy"
              draggable="false"
            />
          </div>

          <div class="bk-info">
            <small>${note.label}</small>
            <h3>${note.title}</h3>
            <p>${note.description}</p>
          </div>

          <div
            class="shade"
            style=${`opacity: ${index === activeIndex ? 0 : 0.75}`}
          ></div>
        </div>
      </div>
    `;
  })}
</div>


        ${this.total > 1
          ? html`
              <div class="controls">
                <button
                  class="arrow"
                  type="button"
                  aria-label="الشريحة السابقة"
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
                    aria-hidden="true"
                  >
                    <path d="m9 18 6-6-6-6"></path>
                  </svg>
                </button>

                <div
                  class="dots"
                  aria-label="اختيار الشريحة"
                >
                  ${notes.map(
                    (_, index) => html`
                      <button
                        type="button"
                        class="dot ${index === activeIndex ? "active" : ""}"
                        aria-label=${`الشريحة ${index + 1}`}
                        aria-pressed=${index === activeIndex}
                        @click=${() => this.goTo(index)}
                      ></button>
                    `
                  )}
                </div>

                <button
                  class="arrow"
                  type="button"
                  aria-label="الشريحة التالية"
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
                    aria-hidden="true"
                  >
                    <path d="m15 18-6-6 6-6"></path>
                  </svg>
                </button>
              </div>
            `
          : ""}
      </section>
    `;
  }
}
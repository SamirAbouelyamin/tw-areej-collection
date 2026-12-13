import { LitElement as u, css as p, html as l } from "lit";
const f = [
  ["ثبات عالي", "أكثر من 24 ساعة"],
  ["السعر الحصري", "100 ريال فقط"],
  ["أناناس وبرغموت", "افتتاحية منعشة"],
  ["خشب البتولا", "طابع دخاني فاخر"],
  ["مسك وعنبر", "قاعدة ملكية دافئة"],
  ["حجم 100 مل", "أو دو بارفيوم"]
], h = [
  ["توصيل سريع", "لجميع المدن"],
  ["دفع آمن", "عند الاستلام"],
  ["فوحان قوي", "حضور لا يُنسى"],
  ["مناسب للإهداء", "تصميم فاخر"],
  ["لكل الفصول", "صباحاً ومساءً"],
  ["كمية محدودة", "100 ريال فقط"]
], s = class s extends u {
  constructor() {
    super(), this.config = {};
  }
  get settings() {
    if (typeof this.config == "string")
      try {
        return JSON.parse(this.config);
      } catch {
        return {};
      }
    return this.config ?? {};
  }
  getValue(t, r) {
    const e = this.settings[t];
    return e != null && e !== "" ? String(e) : r;
  }
  getNumber(t, r) {
    const e = Number(this.settings[t]);
    return Number.isFinite(e) && e > 0 ? e : r;
  }
  getItems(t, r) {
    return r.map(([e, o], n) => {
      const i = n + 1;
      return [
        this.getValue(
          `${t}_title_${i}`,
          e
        ),
        this.getValue(
          `${t}_subtitle_${i}`,
          o
        )
      ];
    });
  }
  renderItems(t, r = !1) {
    return t.map(
      ([e, o]) => l`
        <div
          class="logo-tile"
          aria-hidden=${r ? "true" : "false"}
        >
          <div>
            <strong>${e}</strong>
            <span>${o}</span>
          </div>
        </div>
      `
    );
  }
  renderMarquee(t, r, e = !1) {
    return l`
      <div
        class="marquee ${e ? "rev" : ""}"
        style="--dur: ${r}s"
      >
        <div class="marquee-track">
          ${this.renderItems(t)}
          ${this.renderItems(t, !0)}
        </div>
      </div>
    `;
  }
  render() {
    const t = this.getItems("top", f), r = this.getItems("bottom", h), e = this.getValue("section_bg", "#0D071A"), o = this.getValue("text_color", "#F6F2FF"), n = this.getValue("subtitle_color", "#C8A4FF"), i = this.getValue("tile_background", "#1C0D35"), c = this.getValue("tile_border", "#54229B"), d = this.getValue("tile_hover_border", "#C8A4FF"), g = this.getNumber("first_speed", 30), m = this.getNumber("second_speed", 34);
    return l`
      <section
        class="section"
        style="
          --section-bg: ${e};
          --text-color: ${o};
          --subtitle-color: ${n};
          --tile-background: ${i};
          --tile-border: ${c};
          --tile-hover-border: ${d};
        "
      >
        ${this.renderMarquee(t, g)}
        ${this.renderMarquee(r, m, !0)}
      </section>
    `;
  }
};
s.properties = {
  config: { type: Object }
}, s.styles = p`
    :host {
      display: block;
      width: 100%;
      color: var(--text-color, #f6f2ff);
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
let a = s;
typeof a < "u" && a.registerSallaComponent("salla-creed-marquee");
export {
  a as default
};

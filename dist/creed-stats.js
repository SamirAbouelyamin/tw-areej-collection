import { LitElement as f, css as h, html as i } from "lit";
const m = [
  {
    target: 24,
    suffix: "+",
    label: "ساعة ثبات وفوحان"
  },
  {
    target: 100,
    suffix: " ﷼",
    label: "السعر الحصري"
  },
  {
    target: 99,
    suffix: "%",
    label: "نسبة رضا العملاء"
  }
], o = class o extends f {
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
  getValue(a, e) {
    const t = this.settings[a];
    return t == null || t === "" ? e : String(t);
  }
  getNumber(a, e) {
    const t = Number(this.settings[a]);
    return Number.isFinite(t) && t >= 0 ? t : e;
  }
  get stats() {
    return m.map((a, e) => {
      const t = e + 1;
      return {
        target: this.getNumber(`stat_${t}_target`, a.target),
        suffix: this.getValue(`stat_${t}_suffix`, a.suffix),
        label: this.getValue(`stat_${t}_label`, a.label)
      };
    });
  }
  get cssVariables() {
    return {
      "--stats-section-bg": this.getValue("section_background", "#120d1c"),
      "--stats-card-bg": this.getValue(
        "card_background",
        "linear-gradient(170deg, #8d4dff2e, #1c0d358c)"
      ),
      "--stats-card-border": this.getValue(
        "card_border",
        "rgba(200, 164, 255, 0.22)"
      ),
      "--stats-icon-start": this.getValue("icon_gradient_start", "#9d63ff"),
      "--stats-icon-end": this.getValue("icon_gradient_end", "#54229b"),
      "--stats-icon-glow": this.getValue("icon_glow", "#8d4dff8c"),
      "--stats-number-color": this.getValue("number_color", "#f6f2ff"),
      "--stats-label-color": this.getValue("label_color", "#c8a4ff")
    };
  }
  firstUpdated() {
    this.setupObserver();
  }
  disconnectedCallback() {
    var a;
    super.disconnectedCallback(), (a = this.observer) == null || a.disconnect();
  }
  setupObserver() {
    const a = this.renderRoot.querySelectorAll(".stat");
    if (!("IntersectionObserver" in window)) {
      a.forEach((e) => {
        e.classList.add("visible"), this.animateNumber(e);
      });
      return;
    }
    this.observer = new IntersectionObserver(
      (e) => {
        e.forEach((t) => {
          var r;
          if (!t.isIntersecting) return;
          const s = t.target;
          s.classList.add("visible"), this.animateNumber(s), (r = this.observer) == null || r.unobserve(s);
        });
      },
      {
        threshold: 0.3
      }
    ), a.forEach((e) => {
      var t;
      return (t = this.observer) == null ? void 0 : t.observe(e);
    });
  }
  animateNumber(a) {
    if (a.dataset.animated === "true") return;
    a.dataset.animated = "true";
    const e = a.querySelector(".stat-num");
    if (!e) return;
    const t = Number(e.dataset.target), s = e.dataset.suffix ?? "";
    if (!Number.isFinite(t)) return;
    const r = 1100, d = performance.now(), c = (p) => {
      const l = Math.min((p - d) / r, 1), u = 1 - Math.pow(1 - l, 3), g = Math.round(u * t);
      e.textContent = `${g}${s}`, l < 1 ? requestAnimationFrame(c) : e.textContent = `${t}${s}`;
    };
    requestAnimationFrame(c);
  }
  renderIcon(a) {
    switch (a) {
      case 0:
        return i`
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <circle cx="12" cy="12" r="10"></circle>
            <polyline points="12 6 12 12 16 14"></polyline>
          </svg>
        `;
      case 1:
        return i`
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M20 12V8H6a2 2 0 0 1-2-2c0-1.1.9-2 2-2h12v4"></path>
            <path d="M4 6v12c0 1.1.9 2 2 2h14v-4"></path>
            <path d="M18 12a2 2 0 0 0-2 2c0 1.1.9 2 2 2h4v-4h-4z"></path>
          </svg>
        `;
      default:
        return i`
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path
              d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"
            ></path>
          </svg>
        `;
    }
  }
  render() {
    const a = this.stats;
    return i`
      <section
        class="section"
        id="stats"
        style=${Object.entries(this.cssVariables).map(([e, t]) => `${e}:${t}`).join(";")}
      >
        <div class="container stats">
          ${a.map(
      (e, t) => i`
              <div class="stat" style="--delay:${t * 0.1}s">
                <div class="stat-icon">${this.renderIcon(t)}</div>

                <div
                  class="stat-num"
                  data-target=${e.target}
                  data-suffix=${e.suffix}
                >
                  ${e.target}${e.suffix}
                </div>

                <div class="stat-label">${e.label}</div>
              </div>
            `
    )}
        </div>
      </section>
    `;
  }
};
o.properties = {
  config: { type: Object }
}, o.styles = h`
    :host {
      display: block;
      width: 100%;
      direction: rtl;
      color: #f6f2ff;
    }

    * {
      box-sizing: border-box;
    }

    .section {
      position: relative;
      display: block;
      width: 100%;
      padding-block: clamp(72px, 11vh, 128px);
      overflow: hidden;
      background-color: var(--stats-section-bg, #120d1c);
      background-image: none;
    }

    .container {
      width: 100%;
      max-width: 1120px;
      margin-inline: auto;
      padding-inline: clamp(16px, 4vw, 48px);
    }

    .stats {
      display: grid;
      grid-template-columns: repeat(3, minmax(0, 1fr));
      gap: clamp(16px, 3vw, 40px);
      width: 100%;
      margin-inline: auto;
    }

    .stat {
      display: flex;
      min-width: 0;
      flex-direction: column;
      align-items: center;
      text-align: center;
      padding: clamp(32px, 4.5vw, 64px) 16px;
      border-radius: 30px;
      background: var(--stats-card-bg);
      opacity: 0;
      transform: translateY(40px);
      transition:
        opacity 0.9s cubic-bezier(0.16, 1, 0.3, 1),
        transform 0.9s cubic-bezier(0.16, 1, 0.3, 1);
      transition-delay: var(--delay, 0s);
    }

    .stat.visible {
      opacity: 1;
      transform: none;
    }

    .stat-icon {
      display: grid;
      place-items: center;
      width: clamp(84px, 9vw, 120px);
      aspect-ratio: 1;
      flex: none;
      border-radius: 50%;
      background: linear-gradient(
        140deg,
        var(--stats-icon-start),
        var(--stats-icon-end)
      );
      box-shadow:
        0 0 40px var(--stats-icon-glow),
        inset 0 2px #ffffff40;
    }

    .stat-icon svg {
      display: block;
      width: 44px;
      height: 44px;
      stroke: #fff;
      fill: none;
      stroke-width: 2;
      stroke-linecap: round;
      stroke-linejoin: round;
    }

    .stat-num {
      direction: ltr;
      margin-top: clamp(18px, 2.4vw, 34px);
      color: var(--stats-number-color);
      font-weight: 900;
      font-size: clamp(52px, 6vw, 104px);
      line-height: 1.2;
      font-variant-numeric: tabular-nums;
      text-shadow: 0 0 30px rgba(141, 77, 255, 0.5);
      white-space: nowrap;
    }

    .stat-label {
      color: var(--stats-label-color);
      font-weight: 700;
      font-size: clamp(22px, 2.4vw, 36px);
      line-height: 1.5;
    }

    @media (max-width: 900px) {
      .stats {
        grid-template-columns: repeat(3, minmax(0, 1fr));
        gap: 12px;
      }

      .stat {
        padding-inline: 8px;
        border-radius: 22px;
      }
    }

    @media (max-width: 720px) {
      .section {
        padding-block: 40px;
      }
      .container,
      .stats {
        background: transparent;
      }
      .container {
        padding-inline: 0;
      }

      .stats {
        grid-template-columns: repeat(3, minmax(0, 1fr));
        gap: 0;
        max-width: none;
        width: 100%;
      }

      .stat {
      width: 80%;
        min-width: 0px;
        padding: 20px 0px;
        border-radius: 8px;
        margin: 5%;
        border-inline: 0px;
      }

      .stat-icon {
        width: clamp(38px, 12vw, 58px);
      }

      .stat-icon svg {
        width: 22px;
        height: 22px;
      }

      .stat-num {
        margin-top: 12px;
        font-size: clamp(24px, 6vw, 38px);
        line-height: 1.3;
      }

      .stat-label {
        font-size: clamp(10px, 3vw, 14px);
        line-height: 1.6;
        overflow-wrap: anywhere;
      }
    }

    @media (max-width: 360px) {
      .stat {
        padding-inline: 2px;
      }

      .stat-num {
        font-size: 23px;
      }

      .stat-label {
        font-size: 10px;
      }
    }

    @media (prefers-reduced-motion: reduce) {
      .stat {
        opacity: 1;
        transform: none;
        transition: none;
      }
    }
  `;
let n = o;
typeof n < "u" && n.registerSallaComponent("salla-creed-stats");
export {
  n as default
};

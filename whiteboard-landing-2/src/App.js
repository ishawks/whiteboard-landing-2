import { useEffect, useRef } from "react";

const styles = `
  * {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
  }

  // Replace ONLY this CSS block in your styles string.
// The rest of your component can remain exactly the same.

/* ───────────────── GLOBAL LAYOUT (DYNAMIC, NO SCROLL) ───────────────── */
html,
body,
#root {
  width: 100%;
  height: 100dvh; /* Dynamic viewport height (better on mobile and desktop) */
  margin: 0;
  padding: 0;
  overflow: hidden; /* Remove all scrolling */
  background: #050918;
  font-family: 'Helvetica Neue', HelveticaNeue, Helvetica, Arial, sans-serif;
}

#root {
  display: flex;
  flex-direction: column;
  width: 100%;
}

.page-wrapper {
  width: 100%;
  height: 100dvh; /* Fill the visible viewport exactly */
  overflow: hidden;
  background: #050918;
}

.card {
  width: 100%;
  height: 100%;
  display: flex;
  flex-direction: column;
  background: #ffffff;
  overflow: hidden;
}

/* ───────────────── HERO SECTION ───────────────── */
/* This automatically takes all remaining space between the
   top section and the ticker, so the ticker always stays
   at the bottom of the screen with no extra black space. */
.hero-section {
  position: relative;
  flex: 1;
  min-height: 395px; /* Preserve your original design minimum */
  width: 100%;
  display: flex;
  align-items: flex-end;
}

/* ───────────────── FOOTER TICKER ───────────────── */
.ticker-bar {
  background: #050918;
  height: 22px;
  min-height: 22px;
  max-height: 22px;
  padding: 0;
  margin: 0;
  overflow: hidden;
  white-space: nowrap;
  display: flex;
  align-items: center;
  flex-shrink: 0;
}
  /* ───────────────── TOP SECTION ───────────────── */
  .top-section {
    background: #f7f7f8;
    padding-top: 8px;
    overflow: hidden;
  }

  .title-wrapper {
    width: 100%;
    overflow: hidden;
    padding: 0;
  }

  .brand-title {
    display: block;
    width: 100%;
    margin: 0;
    padding: 0;

    font-family: 'Helvetica Neue', HelveticaNeue, Helvetica, Arial, sans-serif;
    font-weight: 400;
    line-height: 1;
    letter-spacing: -0.1em;
    color: #0b0d18;
    white-space: nowrap;
  }

  .nav-row {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 16px 72px 28px 72px;
  }

  .nav-item {
    font-family: 'Helvetica Neue', HelveticaNeue, Helvetica, Arial, sans-serif;
    font-size: 18px;
    font-weight: 400;
    color: #0b0d18;
    line-height: 1;
    letter-spacing: -0.04em;
    cursor: pointer;
  }

  /* ───────────────── HERO SECTION ───────────────── */
  /* This section grows to fill the remaining viewport height so the ticker
     always sits at the bottom of the screen with no extra black space. */
  .hero-section {
    position: relative;
    width: 100%;
    height: calc(100vh - 22px - 420px);
    min-height: 395px;
    display: flex;
    align-items: flex-end;
  }

  .hero-canvas {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    display: block;
  }

  .hero-content {
    position: relative;
    z-index: 2;
    display: flex;
    justify-content: space-between;
    align-items: flex-end;
    width: 100%;
    padding: 0 48px 48px 48px;
    gap: 60px;
  }

  .hero-left {
    max-width: 420px;
  }

  .hero-headline {
    font-family: 'Helvetica Neue', HelveticaNeue, Helvetica, Arial, sans-serif;
    font-size: 21px;
    font-weight: 400;
    color: #0b0d18;
    line-height: 0.92;
    letter-spacing: -0.04em;
    white-space: pre-line;
  }

  .hero-right {
    max-width: 320px;
    display: flex;
    flex-direction: column;
    gap: 2px;
  }

  .hero-sub {
    font-family: 'Helvetica Neue', HelveticaNeue, Helvetica, Arial, sans-serif;
    font-size: 14px;
    font-weight: 400;
    color: rgba(255, 255, 255, 0.95);
    line-height: 0.9;
    letter-spacing: -0.04em;
    white-space: pre-line;
  }

  .cta-link {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    width: fit-content;
    margin-top: 12px;
    padding-bottom: 1px;

    font-family: 'Helvetica Neue', HelveticaNeue, Helvetica, Arial, sans-serif;
    font-size: 14px;
    font-weight: 400;
    line-height: 1;
    letter-spacing: -0.03em;
    color: #ffffff;

    text-decoration: none;
    text-transform: uppercase;
    border-bottom: 1px solid rgba(255, 255, 255, 0.75);
    cursor: pointer;
  }

  .cta-arrow {
    display: inline-block;
    font-size: 11px;
    line-height: 1;
    transform: translateY(-1px);
    letter-spacing: 0;
  }

  /* ───────────────── FOOTER TICKER ───────────────── */
  .ticker-bar {
    background: #050918;
    height: 22px;
    min-height: 22px;
    max-height: 22px;
    padding: 0;
    margin: 0;
    overflow: hidden;
    white-space: nowrap;
    display: flex;
    align-items: center;
    flex-shrink: 0;
  }

  .ticker-track {
    display: inline-flex;
    align-items: center;
    height: 100%;
    animation: ticker 30s linear infinite;
  }

  .ticker-item {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    padding-right: 20px;

    font-family: 'Helvetica Neue', HelveticaNeue, Helvetica, Arial, sans-serif;
    font-size: 8px;
    font-weight: 400;
    line-height: 1;
    letter-spacing: 0;
    color: #ffffff;
  }

  .ticker-star {
    font-size: 8px;
    line-height: 1;
    opacity: 0.9;
  }

  @keyframes ticker {
    0% {
      transform: translateX(0);
    }
    100% {
      transform: translateX(-50%);
    }
  }
`;

function GrainCanvas() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const draw = () => {
      const W = canvas.offsetWidth;
      const H = canvas.offsetHeight;
      if (!W || !H) return;

      canvas.width = W;
      canvas.height = H;

      const ctx = canvas.getContext("2d");
      if (!ctx) return;

      const imageData = ctx.createImageData(W, H);
      const d = imageData.data;

      for (let y = 0; y < H; y++) {
        for (let x = 0; x < W; x++) {
          const tx = x / W;
          const ty = y / H;

          const t = tx * 0.55 + ty * 0.45;
          const r = Math.round(225 - t * 177);
          const g = Math.round(230 - t * 172);
          const b = Math.round(236 - t * 164);

          const bx = x - W * 0.04;
          const by = y - H * 0.04;
          const dist = Math.sqrt(bx * bx + by * by) / (W * 0.52);
          const bloom = Math.max(0, 1 - dist) * 0.42;

          const noise = (Math.random() - 0.5) * 14;

          const idx = (y * W + x) * 4;
          d[idx] = Math.min(255, Math.max(0, r + bloom * (255 - r) + noise));
          d[idx + 1] = Math.min(
            255,
            Math.max(0, g + bloom * (255 - g) + noise)
          );
          d[idx + 2] = Math.min(
            255,
            Math.max(0, b + bloom * (255 - b) + noise)
          );
          d[idx + 3] = 255;
        }
      }

      ctx.putImageData(imageData, 0, 0);
    };

    draw();

    const resizeObserver = new ResizeObserver(draw);
    resizeObserver.observe(canvas);

    return () => resizeObserver.disconnect();
  }, []);

  return <canvas ref={canvasRef} className="hero-canvas" />;
}

const TICKER_TEXT = "No retainers. No noise. Just execution.";
const TICKER_ITEMS = Array(12).fill(TICKER_TEXT);

export default function WhiteboardLanding() {
  const titleRef = useRef(null);

  useEffect(() => {
    const fitText = () => {
      const el = titleRef.current;
      if (!el) return;

      const container = el.parentElement;
      if (!container) return;

      const availableWidth = container.clientWidth;
      if (!availableWidth) return;

      const probe = document.createElement("span");
      probe.textContent = "Whiteboard";
      probe.style.position = "fixed";
      probe.style.top = "-9999px";
      probe.style.left = "-9999px";
      probe.style.visibility = "hidden";
      probe.style.whiteSpace = "nowrap";
      probe.style.margin = "0";
      probe.style.padding = "0";
      probe.style.fontFamily =
        "'Helvetica Neue', HelveticaNeue, Helvetica, Arial, sans-serif";
      probe.style.fontWeight = "400";
      probe.style.fontSize = "100px";
      probe.style.lineHeight = "1";
      probe.style.letterSpacing = "-0.1em";

      document.body.appendChild(probe);
      const measuredWidth = probe.getBoundingClientRect().width;
      document.body.removeChild(probe);

      if (!measuredWidth) return;

      const fontSize = (availableWidth / measuredWidth) * 100 * 0.94;
      el.style.fontSize = `${fontSize}px`;
    };

    const run = () => {
      fitText();
      requestAnimationFrame(fitText);
    };

    if (document.fonts?.ready) {
      document.fonts.ready.then(run);
    } else {
      run();
    }

    const resizeObserver = new ResizeObserver(fitText);
    const container = titleRef.current?.parentElement;

    if (container) {
      resizeObserver.observe(container);
    }

    window.addEventListener("resize", fitText);

    return () => {
      resizeObserver.disconnect();
      window.removeEventListener("resize", fitText);
    };
  }, []);

  return (
    <>
      <style>{styles}</style>

      <div className="page-wrapper">
        <div className="card">
          <div className="top-section">
            <div className="title-wrapper">
              <h1 className="brand-title" ref={titleRef}>
                Whiteboard
              </h1>
            </div>

            <nav className="nav-row">
              <span className="nav-item">Pricing</span>
              <span className="nav-item">Our clients</span>
              <span className="nav-item">One References Away</span>
            </nav>
          </div>

          <div className="hero-section">
            <GrainCanvas />

            <div className="hero-content">
              <div className="hero-left">
                <p className="hero-headline">
                  Access to the people who{"\n"}
                  build, design, market, and scale companies.
                </p>
              </div>

              <div className="hero-right">
                <p className="hero-sub">
                  No searching. No agencies.{"\n"}
                  Just the right people when you need them.
                </p>

                <span className="cta-link">
                  ONE REFERENCES AWAY
                  <span className="cta-arrow">↗</span>
                </span>
              </div>
            </div>
          </div>

          <div className="ticker-bar">
            <div className="ticker-track">
              {[...TICKER_ITEMS, ...TICKER_ITEMS].map((text, i) => (
                <span className="ticker-item" key={i}>
                  <span className="ticker-star">✱</span>
                  {text}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
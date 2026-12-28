import { ArrowDown } from "lucide-react";
import { QuestionDial } from "./QuestionDial";

export function HeroSection() {
  return (
    <section id="top" className="hero relative isolate overflow-hidden" aria-labelledby="hero-title">
      <div className="hero-inner">
        <div className="hero-copy">
          <p className="hero-label inline-flex items-center">
            <svg
              className="lunar-mark"
              width="42"
              height="20"
              viewBox="0 0 42 20"
              aria-hidden="true"
              fill="currentColor"
            >
              <path d="M6.5 5a5 5 0 1 0 0 10 6.6 6.6 0 0 1 0-10M35.5 5a5 5 0 1 1 0 10 6.6 6.6 0 0 0 0-10" />
              <circle cx="21" cy="10" r="7" fill="none" stroke="currentColor" />
              <path d="M21 4.8Q21 10 26.2 10 21 10 21 15.2 21 10 15.8 10 21 10 21 4.8" />
            </svg>
            东方命理 × AI
          </p>
          <h1 id="hero-title">
            有些问题，
            <br />
            还没说出口，
            <br />
            <span>知之先看见。</span>
          </h1>
          <p className="hero-lead">
            说说近况，就能读到工作与关系里的日常建议。
            <br className="wide-break" />
            无需生日。补充出生资料后，还能结合八字看。
          </p>
          <div className="hero-actions flex items-center">
            <a className="pill primary" href="#waitlist">
              <svg viewBox="0 0 24 24" fill="currentColor" width="21" height="21" aria-hidden="true">
                <path d="M17.1 12.54c.03 3.34 2.93 4.45 2.96 4.47-.03.08-.46 1.6-1.53 3.16-.92 1.35-1.88 2.7-3.39 2.73-1.48.03-1.96-.88-3.66-.88-1.69 0-2.22.85-3.62.91-1.46.05-2.56-1.46-3.5-2.8C2.45 17.35 1 12.28 2.96 8.86c.97-1.7 2.7-2.78 4.59-2.8 1.43-.03 2.79.97 3.66.97.88 0 2.52-1.2 4.26-1.02.73.03 2.76.3 4.06 2.2-.1.07-2.48 1.46-2.43 4.33ZM14.38 4.2c.78-.94 1.31-2.26 1.17-3.56-1.12.04-2.49.75-3.3 1.7-.73.84-1.36 2.17-1.19 3.45 1.26.1 2.54-.63 3.32-1.59Z" />
              </svg>
              申请 iOS 内测
            </a>
            <a className="explore-link inline-flex items-center gap-2" href="#journey">
              预览 App <ArrowDown size={17} />
            </a>
          </div>
        </div>
        <QuestionDial />
      </div>
    </section>
  );
}

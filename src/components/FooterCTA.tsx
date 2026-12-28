import { ArrowUp } from "lucide-react";
import { WaitlistForm } from "./WaitlistForm";

export function FooterCTA() {
  return (
    <footer className="footer" id="waitlist">
      <div className="shell">
        <div className="invitation">
          <p className="eyebrow">知之 · iOS 内测</p>
          <h2 className="section-title">流年无声，知之有迹。</h2>
          <p>留下常用邮箱，我们会分批发送内测邀请。</p>
          <WaitlistForm />
        </div>
        <div className="footer-bottom flex items-center justify-between gap-6 flex-wrap">
          <span>© 2026 知之 ZHIZHI</span>
          <nav aria-label="页脚导航" className="flex flex-wrap items-center gap-5 md:gap-8">
            <a href="/support">帮助与支持</a>
            <a href="/privacy">隐私政策</a>
            <a href="https://www.apple.com/legal/internet-services/itunes/dev/stdeula/">使用条款</a>
            <a href="https://x.com/zhizhiapp" target="_blank" rel="noopener noreferrer">
              X
            </a>
            <a href="#main-content" aria-label="回到顶部" className="round-action">
              <ArrowUp size={16} />
            </a>
          </nav>
        </div>
      </div>
    </footer>
  );
}

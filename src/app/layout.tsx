import type { Metadata } from "next";
import { SiteNav } from "@/components/SiteNav";
import { FooterCTA } from "@/components/FooterCTA";
import "./globals.css";

const title = "知之 ZHIZHI | 有些问题，还没说出口，知之先看见。";
const description =
  "知之从你的生活近况出发，提供今日行动和个人洞察。无需生日即可开始。补充出生资料后，可结合八字查看个人节奏、每月指南和双人关系解读。";

export const metadata: Metadata = {
  metadataBase: new URL("https://zhizhi.one"),
  title: { default: title, template: "%s | 知之 ZHIZHI" },
  description,
  openGraph: { title, description, siteName: "知之 ZHIZHI", locale: "zh_CN", type: "website" },
  twitter: { card: "summary_large_image" },
  alternates: { types: { "application/rss+xml": "/feed.xml" } },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="zh-CN" data-scroll-behavior="smooth">
      <body className="antialiased">
        <a className="skip-link" href="#main-content">
          跳到主要内容
        </a>
        <SiteNav />
        {children}
        <FooterCTA />
      </body>
    </html>
  );
}

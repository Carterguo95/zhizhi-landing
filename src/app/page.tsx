import { HeroSection } from "@/components/HeroSection";
import { ProductJourney } from "@/components/ProductJourney";
import { ReadingMemory } from "@/components/ReadingMemory";
import { Journal } from "@/components/Journal";
import { FAQSection } from "@/components/FAQSection";

export const metadata = { alternates: { canonical: "/", types: { "application/rss+xml": "/feed.xml" } } };

const app = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: "知之 ZHIZHI",
  applicationCategory: "LifestyleApplication",
  operatingSystem: "iOS",
  url: "https://zhizhi.one",
  description: "无需生日即可根据近况阅读今日行动和洞察，在足迹中回看与收藏。补充出生资料后可查看个人命盘，双人关系解读需双方资料。",
};

export default function Home() {
  return (
    <main id="main-content">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(app) }} />
      <HeroSection />
      <ProductJourney />
      <ReadingMemory />
      <Journal />
      <FAQSection />
    </main>
  );
}

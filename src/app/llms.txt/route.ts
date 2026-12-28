import { journal } from "@/data/journal";

export const dynamic = "force-static";

export function GET() {
  const content = `# 知之 ZHIZHI

> 知之根据用户选择的人生阶段、职业或学业及关系状态提供日常建议。免费阅读和开通会员均无需生日。补充本人出生资料后可结合八字、紫微和已核对的过往经历阅读个人分析。命理解读供参考。

- [官网](https://zhizhi.one/) 提供五组虚构情境的解读与追问示例，未根据访客个人信息排盘。
- [App 预览](https://zhizhi.one/#journey) 包括主动洞察、今日节奏、每月指南、双人关系和足迹。双人解读需双方的出生资料。
- [为什么是知之](https://zhizhi.one/#method) 通过虚构的工作邀约演示，了解知之如何核对过去的关键年份，在相似的时机主动提出不同的追问。
- [常见问题](https://zhizhi.one/#faq)
- [申请 iOS 内测](https://zhizhi.one/#waitlist) 邮件邀请分批发送。
- [隐私政策](https://zhizhi.one/privacy)
- [帮助与支持](https://zhizhi.one/support)

## 知之手记

${journal.map((post) => `- [${post.title}](https://zhizhi.one/journal/${post.slug})`).join("\n")}
- [RSS 订阅](https://zhizhi.one/feed.xml)
`;
  return new Response(content, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}

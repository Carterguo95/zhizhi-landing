import { journal } from "@/data/journal";

export const dynamic = "force-static";

export function GET() {
  const feed = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>知之 ZHIZHI | 知之手记与内测动态</title>
    <link>https://zhizhi.one</link>
    <description>从具体的人生问题出发，聊聊八字、时机和我们为什么做知之。</description>
    <language>zh-cn</language>
    <atom:link href="https://zhizhi.one/feed.xml" rel="self" type="application/rss+xml" />
    ${journal
      .map(
        (post) => `<item>
      <title><![CDATA[${post.title}]]></title>
      <link>https://zhizhi.one/journal/${post.slug}</link>
      <description><![CDATA[${post.summary}]]></description>
      <guid>https://zhizhi.one/journal/${post.slug}</guid>
    </item>`,
      )
      .join("\n    ")}
    <item>
      <title>知之内测申请开放</title>
      <link>https://zhizhi.one/#waitlist</link>
      <description>知之分批开放 iOS 内测。留下常用邮箱，轮到你时会收到邮件邀请。</description>
      <guid>https://zhizhi.one/#waitlist</guid>
    </item>
  </channel>
</rss>`;
  return new Response(feed, { headers: { "Content-Type": "application/rss+xml; charset=utf-8" } });
}

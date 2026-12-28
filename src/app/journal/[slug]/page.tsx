import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { journal } from "@/data/journal";
import { JournalArt } from "@/components/Journal";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return journal.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const story = journal.find((post) => post.slug === slug);
  if (!story) notFound();
  return {
    title: story.title,
    description: story.summary,
    alternates: { canonical: "/journal/" + slug },
    openGraph: { type: "article", title: story.title, description: story.summary, locale: "zh_CN" },
  };
}

export default async function Story({ params }: Props) {
  const { slug } = await params;
  const index = journal.findIndex((post) => post.slug === slug);
  if (index < 0) notFound();
  const story = journal[index];
  const next = journal[(index + 1) % journal.length];
  return (
    <main id="main-content" className="article-page">
      <article className="mx-auto max-w-[710px]">
        <Link href="/#journal" className="inline-flex items-center gap-2 text-sm text-slate-300">
          <ArrowLeft size={16} />
          知之手记
        </Link>
        <header>
          <JournalArt index={index} />
          <p className="eyebrow">{story.category}</p>
          <h1 className="section-title">{story.title}</h1>
        </header>
        <div className="article-body">
          {story.paragraphs.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </div>
        <Link
          className="article-next flex items-center justify-between gap-5"
          href={"/journal/" + next.slug}
        >
          <div>
            <p className="eyebrow">下一篇</p>
            {next.title}
          </div>
          <ArrowRight />
        </Link>
      </article>
    </main>
  );
}

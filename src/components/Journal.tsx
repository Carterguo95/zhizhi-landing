import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { journal } from "@/data/journal";

export function JournalArt({ index }: { index: number }) {
  return (
    <svg
      className="journal-art"
      viewBox="-64 -64 128 128"
      aria-hidden="true"
      fill="none"
      stroke={["#94c8ff", "#f2b6cc", "#99e2d5"][index]}
      strokeWidth=".85"
      opacity=".9"
    >
      {Array.from({ length: 32 }, (_, n) => {
        const turn = n * 5.625;
        if (index === 0)
          return (
            <rect
              key={n}
              x="-40"
              y="-40"
              width="80"
              height="80"
              rx="14"
              transform={`rotate(${turn}) scale(${1 - n * 0.022})`}
            />
          );
        if (index === 1) return <ellipse key={n} rx="51" ry="22" transform={`rotate(${turn})`} />;
        return <circle key={n} r={10 + n} transform={`rotate(${turn * 2}) translate(18)`} />;
      })}
    </svg>
  );
}

export function Journal() {
  return (
    <section className="section-pad shell journal" id="journal" aria-labelledby="journal-heading">
      <div>
        <h2 id="journal-heading" className="eyebrow">
          知之手记
        </h2>
        <p className="belief">
          每个人都值得拥有一次
          <br />
          足够深入、足够贴近
          <br />
          自己人生的命理解读。
        </p>
      </div>
      <div className="journal-list">
        {journal.map((post, index) => (
          <Link className="story-link" href={"/journal/" + post.slug} key={post.slug}>
            <JournalArt index={index} />
            <div>
              <p>{post.category}</p>
              <h3>{post.title}</h3>
            </div>
            <ArrowUpRight size={22} />
          </Link>
        ))}
      </div>
    </section>
  );
}

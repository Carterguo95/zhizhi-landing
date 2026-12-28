"use client";

import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, BriefcaseBusiness, ChevronDown, Heart, MapPin, Waves } from "lucide-react";
import "./reading-memory.css";

const experiences = [
  {
    label: "为了工作，开始异地恋",
    icon: Heart,
    question: "除了入职的日子，\n你们谈过哪天结束异地吗？",
    reading:
      "六年前，工作让你们分隔两地。这次谈入职条件时，除了薪水，也问清能否远程办公、最早什么时候可以调回。",
  },
  {
    label: "换了座城，工作没变",
    icon: MapPin,
    question: "如果这份工作就在本地，\n你还会心动吗？",
    reading: "那年换了城市，做的还是老本行。这次，打动你的是岗位本身，还是换个地方重新开始的机会？",
  },
  {
    label: "升了职，第一次带团队",
    icon: BriefcaseBusiness,
    question: "这次多给你的，\n是责任，还是决定权？",
    reading:
      "那年你第一次带人。这次除了问团队有多大，也问清楚招谁、预算怎么花、什么事先做，哪些能由你拍板。",
  },
  {
    label: "生活没什么变化",
    icon: Waves,
    question: "如果不换城市，\n你想要的改变也能发生吗？",
    reading:
      "那年命盘里也有「冲」，你的生活却很平稳。这一次，先想想新工作最吸引你的部分，在原来的团队能不能争取到。",
  },
];

// The four paths follow the rows of the past check, meeting at the next reading.
function MemoryThreads({ selected }: { selected: number }) {
  const reduce = useReducedMotion();
  const line = (row: number, spread = 0) => {
    const y = ((row + 0.5) * 280) / experiences.length;
    return `M0 ${y} C100 ${y + spread * 5} 142 ${140 - spread * 6} 260 140`;
  };
  const transition = { duration: reduce ? 0 : 0.54, ease: [0.2, 0.75, 0.25, 1] as const };
  return (
    <svg className="memory-threads" aria-hidden="true" viewBox="0 0 260 280" preserveAspectRatio="none">
      <defs>
        <linearGradient id="memory-light">
          <stop stopColor="#e7c48c" />
          <stop offset=".52" stopColor="#f5f3ee" />
          <stop offset="1" stopColor="#79caff" />
        </linearGradient>
      </defs>
      {experiences.map(({ label }, i) => (
        <path key={label} d={line(i)} className="thread-track" />
      ))}
      <g stroke="url(#memory-light)" className="thread-ribbon">
        {Array.from({ length: 21 }, (_, i) => (
          <motion.path
            key={i}
            initial={false}
            transition={transition}
            animate={{ d: line(selected, i - 10) }}
          />
        ))}
        <motion.path
          className="thread-pulse"
          pathLength="100"
          initial={false}
          transition={transition}
          animate={{ d: line(selected) }}
        />
      </g>
    </svg>
  );
}

export function ReadingMemory() {
  const [selected, setSelected] = useState(0);
  const experience = experiences[selected];
  return (
    <section id="method" className="memory" aria-labelledby="memory-title">
      <div className="shell">
        <header className="memory-heading">
          <p className="eyebrow">为什么是知之</p>
          <h2 className="section-title" id="memory-title">
            你的八字不会变。<span>知之对你的理解会。</span>
          </h2>
          <p>
            知之会从过去十年里选出三个关键年份，和你核对。
            <span>再遇到相似的时机，它会记得你当年经历了什么。</span>
          </p>
        </header>
        <div className="memory-demo">
          <div className="past-heading">
            <p className="memory-period">
              2020 年 <span>庚子年</span> <small>选一段经历试试</small>
            </p>
            <h3 id="past-question">那一年，发生了什么？</h3>
          </div>
          <div className="past-options" role="group" aria-labelledby="past-question">
            {experiences.map(({ label, icon: Icon }, index) => (
              <button
                key={label}
                type="button"
                aria-pressed={selected === index}
                onClick={() => setSelected(index)}
              >
                <Icon size={19} aria-hidden="true" />
                {label}
              </button>
            ))}
          </div>
          <div className="memory-bridge" aria-hidden="true">
            <MemoryThreads selected={selected} />
          </div>
          <div className="present-heading">
            <p className="memory-period">
              2026 年 12 月 <span>庚子月</span>
            </p>
            <h3>要不要为这份工作换座城？</h3>
          </div>
          <div className="next-reading" aria-live="polite" aria-atomic="true">
            <p className="next-label">知之替你多问一句</p>
            <div key={experience.label}>
              <h4>{experience.question}</h4>
              <p>{experience.reading}</p>
            </div>
          </div>
        </div>
        <div className="memory-actions">
          <details>
            <summary>
              为什么是这两个时间？ <ChevronDown size={15} />
            </summary>
            <p>
              这张示例命盘的日柱是壬午。2020 年是庚子年，2026
              年大雪到次年小寒之间是庚子月。两个「子」都和日支「午」相冲。
            </p>
            <p>命盘能指出相似的时机。那一年究竟是换了工作、搬了家，还是一切照旧，需要你来告诉知之。</p>
          </details>
          <p>情境示例，网页不保存你的选择。</p>
          <a href="#waitlist">
            申请内测，看看我的关键年份 <ArrowUpRight size={17} />
          </a>
        </div>
      </div>
    </section>
  );
}

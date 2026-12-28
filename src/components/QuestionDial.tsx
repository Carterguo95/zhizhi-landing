"use client";

import { useRef, useState, type CSSProperties } from "react";
import { ArrowLeft, ArrowRight, ArrowUpRight, X } from "lucide-react";
import { motion, useReducedMotion, useSpring } from "framer-motion";
import { questions } from "@/data/questions";
import { HourRing, useLocalBranch } from "./HourRing";
import { AstrolabeCanvas } from "./AstrolabeCanvas";

const count = questions.length;
const step = 360 / count;
const dragDegrees = 260;

export function QuestionDial() {
  const [turn, setTurn] = useState(0);
  const [reading, setReading] = useState(false);
  const index = ((turn % count) + count) % count;
  const current = questions[index];
  const angle = useSpring(0, { stiffness: 118, damping: 21 });
  const reduced = useReducedMotion();
  const branch = useLocalBranch();
  const drag = useRef<{ x: number; start: number; moved: boolean } | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);

  function select(next: number) {
    setTurn(next);
    if (reduced) angle.jump(next * step);
    else angle.set(next * step);
  }

  function openReading() {
    dialog.current?.showModal();
    dialog.current?.scrollTo(0, 0);
    setReading(true);
  }

  return (
    <div className="dial-area" style={{ "--tint": current.color } as CSSProperties}>
      <div
        className="dial"
        role="group"
        aria-label="选择话题查看解读示例"
        onKeyDown={(event) => {
          if (event.key === "ArrowRight" || event.key === "ArrowLeft") {
            event.preventDefault();
            select(turn + (event.key === "ArrowRight" ? 1 : -1));
          }
        }}
        onPointerDown={(event) => {
          if (!event.isPrimary || event.button !== 0) return;
          drag.current = { x: event.clientX, start: turn, moved: false };
        }}
        onPointerMove={(event) => {
          const gesture = drag.current;
          if (!gesture || !event.isPrimary || !event.buttons) return;
          const dx = gesture.x - event.clientX;
          if (!gesture.moved && Math.abs(dx) < 7) return;
          gesture.moved = true;
          event.currentTarget.setPointerCapture(event.pointerId);
          if (!reduced)
            angle.jump(gesture.start * step + (dx / event.currentTarget.clientWidth) * dragDegrees);
        }}
        onPointerUp={(event) => {
          const gesture = drag.current;
          if (!gesture || !event.isPrimary) return;
          drag.current = null;
          if (!gesture.moved) return;
          const dx = gesture.x - event.clientX;
          const shift =
            Math.abs(dx) < 22
              ? 0
              : Math.sign(dx) *
                Math.max(
                  1,
                  Math.round((Math.abs(dx) * dragDegrees) / step / event.currentTarget.clientWidth),
                );
          select(gesture.start + shift);
        }}
        onPointerCancel={() => {
          drag.current = null;
          select(turn);
        }}
      >
        <AstrolabeCanvas angle={angle} paused={reading} />
        <HourRing current={branch} />
        <div className="dial-track" aria-hidden="true" />
        <motion.div className="dial-indicator" style={{ rotate: angle }} aria-hidden="true" />
        {questions.map(({ topic }, i) => {
          const delta = (i - index + count) % count;
          return (
            <button
              type="button"
              key={topic}
              className="dial-node"
              aria-pressed={index === i}
              style={{ "--azimuth": i * step + "deg" } as CSSProperties}
              onClick={() => select(turn + (delta > count / 2 ? delta - count : delta))}
            >
              <span>{topic}</span>
              <i aria-hidden="true" />
            </button>
          );
        })}
        <button className="dial-center" type="button" onClick={openReading} aria-haspopup="dialog">
          <span aria-live="polite" aria-atomic="true">
            <span key={index} className="dial-question">
              {current.title}
            </span>
          </span>
          <span className="sample-link inline-flex items-center gap-1">
            看解读示例 <ArrowUpRight size={15} />
          </span>
        </button>
      </div>
      <div className="dial-controls flex items-center justify-center gap-4">
        <button aria-label="上一个话题" onClick={() => select(turn - 1)}>
          <ArrowLeft size={17} />
        </button>
        <span className="dial-guide">
          滑动切换话题
          {branch && (
            <span className="now-hour" title="按设备当地时间显示">
              此刻 · {branch}时
            </span>
          )}
        </span>
        <button aria-label="下一个话题" onClick={() => select(turn + 1)}>
          <ArrowRight size={17} />
        </button>
      </div>
      <dialog
        className="reading"
        ref={dialog}
        aria-labelledby="reading-title"
        onClose={() => setReading(false)}
        onClick={(e) => {
          if (e.target === e.currentTarget) e.currentTarget.close();
        }}
      >
        <div className="reading-inner">
          <div className="flex items-center justify-between">
            <p className="text-sm text-(--tint)">{current.topic} · 解读示例</p>
            <button
              className="round-action"
              type="button"
              aria-label="关闭解读"
              onClick={() => dialog.current?.close()}
            >
              <X size={20} />
            </button>
          </div>
          <h2 id="reading-title">{current.title.replace("\n", "")}</h2>
          <p className="context">{current.context}</p>
          <h3 className="reading-focus">{current.focus}</h3>
          <p>{current.reading}</p>
          <p>{current.perspective}</p>
          {reading && (
            <details
              className="followup"
              onToggle={(event) => {
                if (event.currentTarget.open) event.currentTarget.scrollIntoView({ block: "nearest" });
              }}
            >
              <summary>
                <span>继续追问</span>
                {current.followUp}
                <ArrowRight size={18} />
              </summary>
              <p>{current.answer}</p>
            </details>
          )}
          <div className="reading-bottom">
            <p className="reading-note">情境为虚构示例。个人解读需在 App 内建立命盘。</p>
            <a
              className="inline-flex items-center gap-1.5"
              href="#waitlist"
              onClick={() => dialog.current?.close()}
            >
              申请 iOS 内测 <ArrowUpRight size={16} />
            </a>
          </div>
        </div>
      </dialog>
    </div>
  );
}

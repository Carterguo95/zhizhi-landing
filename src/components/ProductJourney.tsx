"use client";

import Image from "next/image";
import "./product-journey.css";
import { useRef, useState, type CSSProperties, type KeyboardEvent } from "react";
import { AnimatePresence, motion, useInView, useReducedMotion } from "framer-motion";
import {
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  Maximize2,
  X,
  CirclePause,
  CirclePlay,
  Orbit,
} from "lucide-react";
import { tours } from "@/data/preview";

function PhoneStatus() {
  return (
    <span className="status-bar" aria-hidden="true">
      <b>9:41</b>
      <i />
      <svg viewBox="0 0 70 14" fill="currentColor">
        <path d="M1 12V9h3v3zm5 0V7h3v5zm5 0V4h3v8zm5 0V1h3v11zm9-8q8-7 16 0l-2 2q-6-5-12 0zm3.2 3q4.8-4 9.6 0l-2 2q-2.8-2.5-5.6 0zm3 3q1.8-1.6 3.6 0L33 12z" />
        <rect x="46" y="1" width="21" height="11" rx="3" fill="none" stroke="currentColor" opacity=".6" />
        <rect x="47.5" y="2.5" width="18" height="8" rx="1.8" />
        <path d="M68 4v5q3-2.5 0-5" />
      </svg>
    </span>
  );
}

export function ProductJourney() {
  const [chapter, setChapter] = useState(0);
  const [step, setStep] = useState(0);
  const [paused, setPaused] = useState(false);
  const viewer = useRef<HTMLDialogElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const inView = useInView(stage, { amount: 0.55 });
  const reduce = useReducedMotion();
  const tour = tours[chapter];
  const current = tour.steps[step];
  const playing = inView && !paused && !reduce;

  function chooseChapter(index: number) {
    setChapter(index);
    setStep(0);
  }

  function move(direction: number, manual: boolean) {
    if (manual) setPaused(true);
    const next = step + direction;
    if (next >= tour.steps.length) chooseChapter((chapter + 1) % tours.length);
    else if (next < 0) {
      const prev = (chapter + tours.length - 1) % tours.length;
      setChapter(prev);
      setStep(tours[prev].steps.length - 1);
    } else setStep(next);
  }

  function handleKeys(event: KeyboardEvent) {
    if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
      event.preventDefault();
      move(event.key === "ArrowRight" ? 1 : -1, true);
    }
  }

  return (
    <section
      id="journey"
      className="journey"
      aria-labelledby="journey-title"
      style={{ "--tone": tour.tone } as CSSProperties}
    >
      <div className="preview-heading">
        <p>
          <Orbit size={17} /> App 预览
        </p>
        <h2 id="journey-title" key={chapter}>
          {tour.question}
        </h2>
      </div>

      <div className="preview-stage" ref={stage} data-count={tour.steps.length} onKeyDown={handleKeys}>
        <div className="preview-steps" role="group" aria-label={tour.label + "演示步骤"}>
          {tour.steps.map(({ image, name, icon: Icon, text }, i) => (
            <button
              type="button"
              key={name}
              aria-label={name}
              aria-describedby={"hint-" + image}
              aria-pressed={i === step}
              className="preview-hint"
              onClick={() => {
                setStep(i);
                setPaused(true);
              }}
            >
              <span className="hint-name">
                <Icon size={18} />
                {name}
              </span>
              <span className="hint-copy" id={"hint-" + image}>
                {text}
              </span>
            </button>
          ))}
        </div>
        <motion.div
          className="preview-device"
          onPanEnd={(_, { offset }) => {
            if (Math.abs(offset.x) > 42 && Math.abs(offset.x) > Math.abs(offset.y))
              move(offset.x < 0 ? 1 : -1, true);
          }}
        >
          <div className="preview-orbit" data-playing={playing} aria-hidden="true" />
          <button
            className="phone"
            type="button"
            aria-label="预览下一步"
            aria-describedby={"hint-" + current.image}
            onClick={() => move(1, true)}
          >
            <span className="screen" data-image={current.image}>
              <AnimatePresence initial={false}>
                <motion.span
                  className="preview-image"
                  key={current.image}
                  initial={{ opacity: 0, y: reduce ? 0 : "6%" }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: reduce ? 0 : "-6%" }}
                  transition={{ duration: reduce ? 0 : 0.52, ease: [0.22, 0.8, 0.24, 1] }}
                >
                  <Image
                    draggable={false}
                    loading="eager"
                    src={"/product/" + current.image + ".webp"}
                    alt=""
                    width={900}
                    height={1955}
                    unoptimized
                  />
                </motion.span>
              </AnimatePresence>
              <PhoneStatus />
            </span>
          </button>
        </motion.div>
        <p className="preview-caption" key={current.name}>
          {current.text}
        </p>
      </div>

      <div className="preview-navigation">
        <button
          className="expand-preview"
          type="button"
          aria-label="放大预览"
          title="放大预览"
          aria-haspopup="dialog"
          onClick={() => {
            setPaused(true);
            viewer.current?.showModal();
          }}
        >
          <Maximize2 size={16} />
        </button>
        <div className="preview-chapters" role="group" aria-label="预览主题">
          {tours.map(({ label }, i) => (
            <button type="button" key={label} aria-pressed={chapter === i} onClick={() => chooseChapter(i)}>
              {chapter === i && (
                <motion.span
                  layoutId="preview-selection"
                  transition={{ duration: reduce ? 0 : 0.38, ease: [0.22, 0.8, 0.24, 1] }}
                />
              )}
              {label}
            </button>
          ))}
        </div>
        <button
          type="button"
          className="preview-play"
          aria-label={paused ? "继续播放" : "暂停播放"}
          onClick={() => setPaused((p) => !p)}
        >
          {paused ? <CirclePlay /> : <CirclePause />}
          <svg key={current.image} viewBox="0 0 36 36" className="play-progress" aria-hidden="true">
            <circle
              cx="18"
              cy="18"
              r="16"
              pathLength="100"
              style={{ animationPlayState: playing ? "running" : "paused" }}
              onAnimationEnd={() => {
                if (playing) move(1, false);
              }}
            />
          </svg>
        </button>
      </div>
      <div className="preview-note">
        App 界面演示，人物与情境均为虚构。
        <a href="#method">
          为什么是知之 <ArrowDown size={13} />
        </a>
      </div>
      <dialog
        className="screen-viewer"
        ref={viewer}
        aria-label="放大预览"
        onKeyDown={handleKeys}
        onClick={(e) => {
          if (e.target === e.currentTarget) viewer.current?.close();
        }}
      >
        <div className="viewer-tools">
          <button type="button" aria-label="上一张" onClick={() => move(-1, true)}>
            <ArrowLeft size={19} />
          </button>
          <button type="button" aria-label="下一张" onClick={() => move(1, true)}>
            <ArrowRight size={19} />
          </button>
          <span aria-live="polite">{current.name}</span>
          <button type="button" aria-label="关闭大图" onClick={() => viewer.current?.close()}>
            <X size={20} />
          </button>
        </div>
        <div className="viewer-content" key={current.image}>
          <Image
            src={"/product/" + current.image + ".webp"}
            alt={current.name + "，" + current.text}
            width={900}
            height={1955}
            unoptimized
          />
        </div>
      </dialog>
    </section>
  );
}

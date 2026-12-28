"use client";

import { ArrowRight, Check } from "lucide-react";
import { useState, type FormEvent } from "react";
import { submitWaitlistEmail } from "@/app/actions";

export function WaitlistForm() {
  const [state, setState] = useState<"idle" | "sending" | "success" | "registered">("idle");
  const [error, setError] = useState("");

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (state !== "idle") return;
    const input = event.currentTarget.elements.namedItem("email") as HTMLInputElement;
    const email = input.value.trim();
    if (!input.validity.valid || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError(email ? "请检查邮箱地址是否完整。" : "请先填写邮箱地址。");
      input.focus();
      return;
    }
    setState("sending");
    try {
      const result = await submitWaitlistEmail(email);
      if (result.success) return setState("success");
      if (result.error === "already_registered") return setState("registered");
      setError(
        result.error === "invalid_email" ? "请检查邮箱地址是否完整。" : "暂时无法提交，请稍后再试。",
      );
    } catch {
      setError("提交失败，请检查网络后重试。");
    }
    setState("idle");
  }

  return (
    <div className="waitlist" aria-live="polite">
      {state === "success" || state === "registered" ? (
        <div className="success flex justify-center items-center gap-2">
          <Check size={20} />
          {state === "success"
            ? "已加入内测名单。邀请发出时，我们会邮件通知你。"
            : "这个邮箱已在内测名单中，无需重复申请。"}
        </div>
      ) : (
        <form noValidate onSubmit={submit}>
          <div className="input-row flex items-center">
            <label className="sr-only" htmlFor="email">
              常用邮箱
            </label>
            <input
              type="email"
              name="email"
              id="email"
              autoComplete="email"
              required
              placeholder="输入常用邮箱"
              onChange={() => setError("")}
              aria-invalid={!!error}
              aria-describedby="form-hint"
              disabled={state === "sending"}
            />
            <button className="pill primary" disabled={state === "sending"} aria-busy={state === "sending"}>
              {state === "sending" ? (
                "提交中…"
              ) : (
                <>
                  申请内测 <ArrowRight size={17} />
                </>
              )}
            </button>
          </div>
          <p id="form-hint" className={error ? "error" : ""}>
            {error || "申请无需出生资料。邮箱仅用于内测通知。"}
          </p>
        </form>
      )}
    </div>
  );
}

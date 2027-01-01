"use client";

import { useState, type SubmitEvent } from "react";

const API =
  process.env.NODE_ENV === "production" ? "https://api.deckd.novacaneapp.com" : "http://localhost:5173";

export function WaitlistForm() {
  const [status, setStatus] = useState<"idle" | "sending" | "joined">("idle");
  const [problem, setProblem] = useState("");

  async function join(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    const email = new FormData(event.currentTarget).get("email");
    setStatus("sending");
    setProblem("");
    try {
      const response = await fetch(`${API}/v1/waitlist`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      if (response.ok) return setStatus("joined");
      const { error } = await response.json();
      setProblem(error.fields?.email ?? error.message);
    } catch {
      setProblem("We can’t reach Deckd right now. Try again in a moment.");
    }
    setStatus("idle");
  }

  return (
    <div aria-live="polite" className="flex w-full max-w-[480px] flex-col gap-2.5 text-center">
      {status === "joined" ? (
        <p className="flex min-h-[68px] items-center justify-center rounded-[34px] bg-leaf px-[26px] py-3 text-[17px] leading-6 font-semibold">
          You’re on the list. We’ll email you when Deckd is ready.
        </p>
      ) : (
        <form
          onSubmit={join}
          className="flex h-[68px] items-center rounded-[34px] border-[1.5px] border-ink bg-white pr-1.5 pl-[26px]"
        >
          <input
            name="email"
            type="email"
            required
            maxLength={254}
            autoComplete="email"
            aria-label="Your email"
            placeholder="Your email"
            className="min-w-0 flex-1 bg-transparent text-[17px] leading-6 text-ink outline-none placeholder:text-quiet"
          />
          <button
            type="submit"
            disabled={status === "sending"}
            className="flex h-14 shrink-0 cursor-pointer items-center justify-center rounded-[28px] bg-ink px-7 text-[17px] leading-[22px] font-semibold text-white disabled:opacity-60"
          >
            Join the waitlist
          </button>
        </form>
      )}
      {problem && <p className="text-[15px] leading-[22px] font-medium">{problem}</p>}
    </div>
  );
}

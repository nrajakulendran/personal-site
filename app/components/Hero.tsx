"use client";

import { useEffect } from "react";
import Link from "next/link";
import { SHELL_SVG } from "./shell-drawing";
import { SEEN_KEY } from "./intro-key";
import "./hero.css";

// The intro finishes arriving at about 24 s; after that, count the visit as seen.
const INTRO_DONE_MS = 24000;

function rememberSeen() {
  try {
    localStorage.setItem(SEEN_KEY, "1");
  } catch {
    // Private browsing can block storage; the animation simply plays again next time.
  }
}

export default function Hero() {
  useEffect(() => {
    const timer = window.setTimeout(rememberSeen, INTRO_DONE_MS);
    return () => window.clearTimeout(timer);
  }, []);

  function skip() {
    document.documentElement.classList.add("intro-seen");
    rememberSeen();
  }

  return (
    <section className="hero relative mx-auto grid min-h-svh w-full max-w-[1280px] items-center gap-12 px-6 pt-16 pb-24 md:grid-cols-2 md:gap-8 md:px-10">
      <div className="intro order-2 md:order-1">
        <p className="font-mono text-xs uppercase tracking-wider text-muted">
          Toronto · 43.65° N, 79.38° W
        </p>
        <h1 className="mt-7 text-[clamp(56px,7.4vw,108px)] leading-[0.98] font-light tracking-[-0.045em]">
          Hi there.
        </h1>
        <p className="mt-7 max-w-[470px] text-2xl leading-snug">
          I’m Nirusan, and this is where I{" "}
          <span className="font-serif italic">share what’s on my mind.</span>
        </p>
        <p className="mt-5 max-w-[470px] text-[17px] leading-relaxed text-muted">
          Half-baked ideas, things I’m teaching myself to make, and the odd opinion I might
          regret. If something here gets you thinking, or you think I’ve got it backwards, say
          hello.
        </p>
        <p className="mt-10 flex items-center gap-2.5 font-mono text-xs uppercase tracking-wider text-muted">
          <span className="live inline-block size-[7px] rounded-full bg-accent" />
          Now planting: Mind Garden
        </p>
        {/* Temporary until the nav ticket: keep the rest of the site reachable */}
        <nav className="mt-8 flex flex-wrap gap-x-6 gap-y-2 font-mono text-xs uppercase tracking-wider">
          <Link href="/writing" className="hover:text-accent">
            Writing
          </Link>
          <a href="mailto:rajakulendran.nirusan@gmail.com" className="hover:text-accent">
            Email
          </a>
          <a
            href="https://www.linkedin.com/in/nirusan-rajakulendran-a4a07226/"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-accent"
          >
            LinkedIn
          </a>
          <a
            href="https://github.com/nrajakulendran"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-accent"
          >
            GitHub
          </a>
        </nav>
      </div>

      <div className="move order-1 flex justify-center md:order-2">
        <div
          className="w-full max-w-[360px] md:max-w-[560px]"
          dangerouslySetInnerHTML={{ __html: SHELL_SVG }}
        />
      </div>

      <button
        type="button"
        onClick={skip}
        className="skipbtn absolute bottom-6 left-1/2 min-h-11 -translate-x-1/2 cursor-pointer font-mono text-xs uppercase tracking-wider text-muted hover:text-ink"
      >
        Skip intro →
      </button>
    </section>
  );
}

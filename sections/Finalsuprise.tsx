
"use client";

import { useLayoutEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function FinalSurprise() {
  const sectionRef = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: "top 65%",
          once: true,
        },
      });

      tl.from(".final-eyebrow", {
        opacity: 0,
        y: 20,
        duration: 1,
        ease: "power3.out",
      })
        .from(
          ".final-portrait",
          {
            opacity: 0,
            y: 80,
            scale: 0.88,
            duration: 1.8,
            ease: "power3.out",
          },
          "-=0.4"
        )
        .from(
          ".final-portrait-image",
          {
            scale: 1.3,
            duration: 2.5,
            ease: "power2.out",
          },
          "<"
        )
        .from(
          ".final-date",
          {
            opacity: 0,
            y: 15,
            letterSpacing: "0.8em",
            duration: 1.2,
          },
          "-=0.8"
        )
        .from(
          ".final-title-line",
          {
            opacity: 0,
            y: 80,
            rotateX: -25,
            stagger: 0.3,
            duration: 1.3,
            ease: "power4.out",
          },
          "-=0.5"
        )
        .from(
          ".final-divider",
          {
            scaleX: 0,
            duration: 1,
            ease: "power3.inOut",
          },
          "-=0.5"
        )
        .from(
          ".final-message",
          {
            opacity: 0,
            y: 30,
            duration: 1.2,
            ease: "power3.out",
          },
          "-=0.4"
        )
        .from(
          ".final-signature",
          {
            opacity: 0,
            y: 15,
            duration: 1,
          },
          "-=0.5"
        )
        .from(
          ".final-goodbye",
          {
            opacity: 0,
            y: 30,
            filter: "blur(10px)",
            duration: 1.6,
            ease: "power3.out",
          },
          "-=0.3"
        )
        .from(
          ".final-replay",
          {
            opacity: 0,
            y: 20,
            duration: 1,
          },
          "-=0.5"
        );

      // Atmospheric background animation
      gsap.to(".final-glow", {
        scale: 1.25,
        opacity: 0.2,
        duration: 6,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
      });

      // Slow floating particles
      gsap.to(".final-particle", {
        y: -45,
        opacity: 0.8,
        duration: "random(3, 6)",
        repeat: -1,
        yoyo: true,
        stagger: {
          each: 0.15,
          from: "random",
        },
        ease: "sine.inOut",
      });

      // Gentle portrait movement
      gsap.to(".final-portrait-image", {
        scale: 1.06,
        duration: 12,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
      });
    }, section);

    return () => ctx.revert();
  }, []);

  const replay = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <section
      ref={sectionRef}
      className="relative isolate flex min-h-screen flex-col items-center justify-center overflow-hidden bg-[#050505] px-6 py-32 text-center"
    >
      {/* Background atmosphere */}
      <div className="final-glow pointer-events-none absolute left-1/2 top-1/2 -z-10 h-[700px] w-[700px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#c6a46a]/10 opacity-10 blur-[150px]" />

      <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_center,rgba(198,164,106,0.08),transparent_65%)]" />

      {/* Cinematic vignette */}
      <div className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-b from-black/50 via-transparent to-black/70" />

      {/* Large background initial */}
      <div className="pointer-events-none absolute left-1/2 top-1/2 -z-10 -translate-x-1/2 -translate-y-1/2 select-none font-serif text-[75vw] leading-none text-white/[0.018]">
        K
      </div>

      {/* Floating golden particles */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        {Array.from({ length: 45 }).map((_, i) => (
          <span
            key={i}
            className="final-particle absolute h-[2px] w-[2px] rounded-full bg-[#d6ad62]"
            style={{
              left: `${(i * 37) % 100}%`,
              top: `${(i * 53) % 100}%`,
              opacity: 0.2 + (i % 4) * 0.12,
            }}
          />
        ))}
      </div>

      {/* Decorative frame */}
      <div className="pointer-events-none absolute inset-5 border border-[#c6a46a]/10 md:inset-10" />

      <div className="pointer-events-none absolute left-5 top-5 h-10 w-10 border-l border-t border-[#c6a46a]/40 md:left-10 md:top-10" />

      <div className="pointer-events-none absolute right-5 top-5 h-10 w-10 border-r border-t border-[#c6a46a]/40 md:right-10 md:top-10" />

      <div className="pointer-events-none absolute bottom-5 left-5 h-10 w-10 border-b border-l border-[#c6a46a]/40 md:bottom-10 md:left-10" />

      <div className="pointer-events-none absolute bottom-5 right-5 h-10 w-10 border-b border-r border-[#c6a46a]/40 md:bottom-10 md:right-10" />

      {/* Top introduction */}
      <div className="final-eyebrow relative z-10 mb-16 flex items-center gap-5">
        <span className="h-px w-10 bg-[#c6a46a]/50" />

        <p className="text-[9px] tracking-[0.55em] text-[#c6a46a]">
          AND THIS IS FOR YOU
        </p>

        <span className="h-px w-10 bg-[#c6a46a]/50" />
      </div>

      {/* Portrait */}
      <div className="final-portrait relative z-10 mb-16">
        {/* Outer frame */}
        <div className="absolute -inset-5 border border-[#c6a46a]/15" />

        {/* Inner gold frame */}
        <div className="absolute -inset-2 border border-[#c6a46a]/50" />

        {/* Image */}
        <div className="relative h-[350px] w-[260px] overflow-hidden border border-white/10 md:h-[470px] md:w-[350px]">
          <Image
            src="/images/hero/kritisha1.jpeg"
            alt="Kritisha - A beautiful memory"
            fill
            priority
            sizes="(max-width: 768px) 260px, 350px"
            className="final-portrait-image object-cover"
          />

          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/10" />

          <div className="absolute bottom-6 left-6 text-left">
            <p className="text-[8px] tracking-[0.4em] text-white/70">
              FOREVER BEAUTIFUL
            </p>

            <div className="mt-2 h-px w-8 bg-[#c6a46a]" />
          </div>
        </div>

        {/* Corner details */}
        <span className="absolute -left-8 -top-8 h-12 w-12 border-l border-t border-[#c6a46a]/70" />
        <span className="absolute -right-8 -top-8 h-12 w-12 border-r border-t border-[#c6a46a]/70" />
        <span className="absolute -bottom-8 -left-8 h-12 w-12 border-b border-l border-[#c6a46a]/70" />
        <span className="absolute -bottom-8 -right-8 h-12 w-12 border-b border-r border-[#c6a46a]/70" />
      </div>

      {/* Birthday typography */}
      <div className="relative z-10">
        <p className="final-date mb-8 text-[9px] tracking-[0.45em] text-[#c6a46a] md:text-[10px]">
          DECEMBER 19 · A DAY TO CELEBRATE YOU
        </p>

        <h2 className="overflow-hidden font-serif text-5xl leading-[1.2] text-[#ede3d5] md:text-8xl">
          <span className="final-title-line block">
            Happy Birthday,
          </span>

          <span className="final-title-line mt-2 block italic text-[#c6a46a]">
            DD.
          </span>
        </h2>

        {/* Decorative divider */}
        <div className="final-divider mx-auto my-10 flex origin-center items-center justify-center gap-4">
          <span className="h-px w-16 bg-[#c6a46a]/40" />

          <span className="h-2 w-2 rotate-45 border border-[#c6a46a]" />

          <span className="h-px w-16 bg-[#c6a46a]/40" />
        </div>

        <p className="final-message mx-auto max-w-xl font-serif text-xl leading-relaxed text-white/60 md:text-2xl">
          No matter how many miles separate us,
          <br className="hidden md:block" />
          you will always be close to our hearts.
        </p>

        <p className="final-signature mt-8 text-[9px] tracking-[0.4em] text-[#c6a46a]">
          FOREVER OUR LITTLE STAR ♡
        </p>
      </div>

      {/* Emotional goodbye */}
      <div className="final-goodbye relative z-10 mt-24">
        <div className="mx-auto mb-8 h-16 w-px bg-gradient-to-b from-transparent via-[#c6a46a]/60 to-transparent" />

        <p className="mb-5 text-[8px] tracking-[0.5em] text-white/35">
          UNTIL OUR NEXT HUG
        </p>

        <h3 className="font-serif text-3xl italic text-[#e8d7bd] md:text-5xl">
          Until we meet again,
          <br />
          <span className="mt-3 inline-block text-[#c6a46a]">
            Didi. ❤️
          </span>
        </h3>

        <p className="mt-7 font-serif text-base italic text-white/40">
          Sending you all my love, across every mile.
        </p>
      </div>

      {/* Replay button */}
      <button
        onClick={replay}
        className="final-replay group relative z-10 mt-20 overflow-hidden border border-[#c6a46a]/40 px-12 py-5 transition-all duration-700 hover:border-[#c6a46a] hover:bg-[#c6a46a]"
      >
        <span className="relative z-10 text-[9px] tracking-[0.4em] text-[#e5c58d] transition-colors duration-500 group-hover:text-black">
          ↺ &nbsp; RELIVE THE MEMORIES
        </span>
      </button>

      {/* Footer */}
      <div className="relative z-10 mt-24">
        <p className="text-[8px] tracking-[0.45em] text-white/25">
          MADE WITH LOVE · FROM HOME
        </p>

        <p className="mt-3 font-serif text-sm italic text-[#c6a46a]/40">
          Always your brother. ❤️
        </p>
      </div>
    </section>
  );
}

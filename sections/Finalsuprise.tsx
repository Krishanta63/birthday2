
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
      })
        .from(
          ".final-portrait",
          {
            opacity: 0,
            y: 70,
            scale: 0.9,
            duration: 1.6,
            ease: "power3.out",
          },
          "-=0.5"
        )
        .from(
          ".final-portrait img",
          {
            scale: 1.25,
            duration: 2,
            ease: "power2.out",
          },
          "<"
        )
        .from(
          ".final-date",
          {
            opacity: 0,
            letterSpacing: "0.8em",
            duration: 1,
          },
          "-=0.7"
        )
        .from(
          ".final-title-line",
          {
            opacity: 0,
            y: 70,
            rotateX: -30,
            stagger: 0.25,
            duration: 1.2,
            ease: "power3.out",
          },
          "-=0.5"
        )
        .from(
          ".final-message",
          {
            opacity: 0,
            y: 30,
            duration: 1.2,
          },
          "-=0.4"
        )
        .from(
          ".final-signature",
          {
            opacity: 0,
            scale: 0.8,
            duration: 1,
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
          "-=0.3"
        );

      // Slow atmospheric background movement
      gsap.to(".final-glow", {
        scale: 1.2,
        opacity: 0.18,
        duration: 5,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
      });

      // Subtle floating particles
      gsap.to(".final-particle", {
        y: -35,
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
      className="relative isolate flex min-h-screen flex-col items-center justify-center overflow-hidden bg-[#050505] px-6 py-28 text-center"
    >
      {/* Background atmosphere */}
      <div className="final-glow pointer-events-none absolute left-1/2 top-1/2 -z-10 h-[650px] w-[650px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#c6a46a]/10 opacity-10 blur-[140px]" />

      <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_center,rgba(198,164,106,0.07),transparent_65%)]" />

      {/* Decorative watermark */}
      <div className="pointer-events-none absolute left-1/2 top-1/2 -z-10 -translate-x-1/2 -translate-y-1/2 select-none font-serif text-[70vw] leading-none text-white/[0.015]">
        K
      </div>

      {/* Floating golden particles */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        {Array.from({ length: 35 }).map((_, i) => (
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

      {/* Decorative top label */}
      <div className="final-eyebrow relative z-10 mb-14 flex items-center gap-5">
        <span className="h-px w-10 bg-[#c6a46a]/50" />

        <p className="text-[9px] tracking-[0.55em] text-[#c6a46a]">
          THE END OF THIS CHAPTER
        </p>

        <span className="h-px w-10 bg-[#c6a46a]/50" />
      </div>

      {/* Portrait frame */}
      <div className="final-portrait relative z-10 mb-14">
        <div className="absolute -inset-3 border border-[#c6a46a]/20" />

        <div className="absolute -inset-6 border border-white/[0.06]" />

        <div className="relative h-[340px] w-[250px] overflow-hidden border border-[#c6a46a]/50 p-1 md:h-[480px] md:w-[360px]">
          <div className="relative h-full w-full overflow-hidden">
            <Image
              src="/images/hero/kritisha.jpeg"
              alt="A beautiful portrait of Kritisha"
              fill
              priority
              sizes="(max-width: 768px) 250px, 360px"
              className="object-cover"
            />

            <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-black/10" />

            <div className="absolute bottom-5 left-5 text-left">
              <p className="text-[8px] tracking-[0.4em] text-white/70">
                A BEAUTIFUL SOUL
              </p>
            </div>
          </div>
        </div>

        {/* Corner decorations */}
        <span className="absolute -left-5 -top-5 h-8 w-8 border-l border-t border-[#c6a46a]" />
        <span className="absolute -right-5 -top-5 h-8 w-8 border-r border-t border-[#c6a46a]" />
        <span className="absolute -bottom-5 -left-5 h-8 w-8 border-b border-l border-[#c6a46a]" />
        <span className="absolute -bottom-5 -right-5 h-8 w-8 border-b border-r border-[#c6a46a]" />
      </div>

      {/* Birthday message */}
      <div className="relative z-10">
        <p className="final-date mb-7 text-[10px] tracking-[0.5em] text-[#c6a46a]">
          DECEMBER 19 · A DAY TO CELEBRATE YOU
        </p>

        <h2 className="overflow-hidden font-serif text-5xl leading-[1.15] text-[#ede3d5] md:text-8xl">
          <span className="final-title-line block">
            Happy Birthday,
          </span>

          <span className="final-title-line mt-2 block italic text-[#c6a46a]">
            DD.
          </span>
        </h2>

        <div className="mx-auto my-9 flex items-center justify-center gap-4">
          <span className="h-px w-12 bg-[#c6a46a]/40" />
          <span className="h-1 w-1 rotate-45 bg-[#c6a46a]" />
          <span className="h-px w-12 bg-[#c6a46a]/40" />
        </div>

        <p className="final-message mx-auto max-w-xl font-serif text-xl leading-relaxed text-white/60 md:text-2xl">
          No matter how many miles separate us,
          <br className="hidden md:block" />
          you will always be close to our hearts.
        </p>

        <p className="final-signature mt-8 text-[10px] tracking-[0.35em] text-[#c6a46a]">
          FOREVER OUR LITTLE STAR ♡
        </p>
      </div>

      {/* Replay */}
      <button
        onClick={replay}
        className="final-replay group relative z-10 mt-16 overflow-hidden border border-[#c6a46a]/40 px-10 py-5 transition-all duration-500 hover:border-[#c6a46a] hover:bg-[#c6a46a] hover:text-black"
      >
        <span className="relative z-10 text-[9px] tracking-[0.4em] text-[#e5c58d] transition-colors duration-500 group-hover:text-black">
          ↺ &nbsp; RELIVE THE MEMORIES
        </span>
      </button>

      <p className="absolute bottom-8 text-[8px] tracking-[0.4em] text-white/25">
        MADE WITH LOVE · FROM HOME
      </p>
    </section>
  );
}


"use client";

import { useLayoutEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function Opening() {
  const sectionRef = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      // Initial entrance animation
      const intro = gsap.timeline({
        defaults: { ease: "power3.out" },
      });

      intro
        .from(".hero-label", {
          opacity: 0,
          y: 20,
          duration: 1,
        })
        .from(
          ".hero-title span",
          {
            opacity: 0,
            y: 80,
            stagger: 0.2,
            duration: 1.2,
          },
          "-=0.5"
        )
        .from(
          ".hero-description",
          {
            opacity: 0,
            y: 20,
            duration: 1,
          },
          "-=0.5"
        )
        .from(
          ".hero-button",
          {
            opacity: 0,
            y: 20,
            duration: 1,
          },
          "-=0.5"
        )
        .from(
          ".hero-image",
          {
            opacity: 0,
            scale: 1.15,
            duration: 2,
          },
          0
        );

      // Cinematic exit transition
      const exit = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: "bottom top",
          scrub: 1.2,
        },
      });

      exit
        .to(
          ".hero-content",
          {
            opacity: 0,
            y: -70,
            ease: "none",
          },
          0
        )
        .to(
          ".hero-image",
          {
            scale: 1.1,
            opacity: 0.55,
            ease: "none",
          },
          0
        )
        .to(
          ".hero-overlay",
          {
            opacity: 0.85,
            ease: "none",
          },
          0
        )
        .to(
          ".hero-footer",
          {
            opacity: 0,
            ease: "none",
          },
          0
        );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative min-h-screen overflow-hidden bg-[#09090B] text-[#EDE3D5]"
    >
      {/* Hero image */}
      <div className="hero-image absolute inset-y-0 right-0 w-full overflow-hidden md:w-[55%]">
        <Image
          src="/images/hero/kritisha.jpeg"
          alt="Kritisha"
          fill
          priority
          sizes="(max-width: 768px) 100vw, 55vw"
          className="object-cover object-center"
        />

        <div className="absolute inset-0 bg-gradient-to-r from-[#09090B] via-[#09090B]/60 to-transparent" />

        <div className="absolute inset-0 bg-black/20" />
      </div>

      {/* Cinematic dark transition overlay */}
      <div className="hero-overlay pointer-events-none absolute inset-0 z-[5] bg-[#09090B] opacity-0" />

      {/* Content */}
      <div className="hero-content relative z-10 flex min-h-screen items-center px-7 py-24 md:px-20">
        <div className="max-w-2xl">
          <p className="hero-label mb-8 font-sans text-[10px] tracking-[0.4em] text-[#C6A46A]">
            A LITTLE SURPRISE FOR YOU
          </p>

          <h1 className="hero-title font-[family-name:var(--font-cormorant)] text-6xl leading-[1.05] md:text-8xl">
            <span className="block">Some stories</span>
            <span className="block italic text-[#C6A46A]">
              are written
            </span>
            <span className="block">with love.</span>
          </h1>

          <p className="hero-description mt-8 max-w-md font-sans text-sm leading-7 text-white/60 md:text-base">
            This little surprise is made especially
            for you, DD. A journey through
            memories, love, and everything that
            makes you special.
          </p>

          <button
            onClick={() => {
              document
                .getElementById("birthday")
                ?.scrollIntoView({ behavior: "smooth" });
            }}
            className="hero-button mt-10 border border-[#C6A46A]/60 px-8 py-4 font-sans text-[10px] tracking-[0.25em] text-[#EDE3D5] transition-all duration-500 hover:bg-[#C6A46A] hover:text-black"
          >
            OPEN YOUR SURPRISE ↗
          </button>
        </div>
      </div>

      {/* Bottom labels */}
      <div className="hero-footer absolute bottom-8 left-7 z-10 font-sans text-[9px] tracking-[0.3em] text-white/40 md:left-20">
        MADE WITH LOVE · FROM HOME
      </div>

      <div className="hero-footer absolute bottom-8 right-8 z-10 hidden font-sans text-[9px] tracking-[0.3em] text-white/40 md:block">
        DECEMBER 19, 2026
      </div>
    </section>
  );
}

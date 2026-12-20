
"use client";

import { useLayoutEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Cake3D from "@/component/Cake3D";

gsap.registerPlugin(ScrollTrigger);

export default function BirthdayReveal() {
  const sectionRef = useRef<HTMLElement>(null);
  const [wished, setWished] = useState(false);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      // Entrance animation
      const intro = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 70%",
          toggleActions: "play none none reverse",
        },
      });

      intro
        .from(".birthday-label", {
          opacity: 0,
          y: 20,
          duration: 0.8,
        })
        .from(
          ".birthday-title",
          {
            opacity: 0,
            y: 50,
            duration: 1.2,
          },
          "-=0.3"
        )
        .from(
          ".birthday-subtitle",
          {
            opacity: 0,
            y: 20,
            duration: 0.8,
          },
          "-=0.5"
        )
        .from(
          ".birthday-cake",
          {
            opacity: 0,
            scale: 0.8,
            duration: 1.3,
          },
          "-=0.5"
        );

      // Cinematic exit as the next section approaches
      const exit = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "center center",
          end: "bottom top",
          scrub: 1.2,
        },
      });

      exit
        .to(
          ".birthday-content",
          {
            opacity: 0,
            y: -60,
            ease: "none",
          },
          0
        )
        .to(
          ".birthday-background-glow",
          {
            opacity: 0,
            scale: 1.5,
            ease: "none",
          },
          0
        );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const makeWish = () => {
    if (wished) return;

    setWished(true);

    gsap.fromTo(
      ".birthday-title",
      { scale: 0.96 },
      {
        scale: 1.04,
        duration: 0.6,
        yoyo: true,
        repeat: 1,
        ease: "power2.inOut",
      }
    );

    gsap.fromTo(
      ".wish-message",
      { opacity: 0, y: 20 },
      {
        opacity: 1,
        y: 0,
        duration: 1.2,
        delay: 1.2,
        ease: "power3.out",
      }
    );

    gsap.fromTo(
      ".celebration-glow",
      { opacity: 0 },
      {
        opacity: 1,
        duration: 0.5,
        yoyo: true,
        repeat: 1,
      }
    );
  };

  return (
    <section
      id="birthday"
      ref={sectionRef}
      className="relative min-h-screen overflow-hidden bg-[#09090B] px-6 py-24 text-center text-[#EDE3D5] md:px-16"
    >
      {/* Background glow */}
      <div className="birthday-background-glow pointer-events-none absolute left-1/2 top-1/2 h-[500px] w-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#C6A46A]/[0.05] blur-[130px]" />

      <div className="celebration-glow pointer-events-none absolute left-1/2 top-1/2 h-[500px] w-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#C6A46A]/20 blur-[130px] opacity-0" />

      <div className="birthday-content relative z-10 mx-auto max-w-5xl">
        <p className="birthday-label font-sans text-[10px] tracking-[0.5em] text-[#C6A46A]">
          19 · 12 · 2026
        </p>

        <h2 className="birthday-title mt-6 font-[family-name:var(--font-cormorant)] text-5xl font-medium md:text-8xl">
          Happy Birthday,
          <span className="mt-2 block italic text-[#C6A46A]">
            Kritisha.
          </span>
        </h2>

        <p className="birthday-subtitle mt-5 font-sans text-sm tracking-wide text-white/50 md:text-base">
          Today is all about celebrating you.
        </p>

        {/* 3D Cake */}
        <div className="birthday-cake mx-auto mt-5 max-w-2xl">
          <Cake3D extinguished={wished} />
        </div>

        {/* Make a wish */}
        <button
          onClick={makeWish}
          disabled={wished}
          className="relative z-10 mt-3 border border-[#C6A46A]/60 px-9 py-4 font-sans text-[10px] tracking-[0.3em] text-[#EDE3D5] transition-all duration-500 hover:bg-[#C6A46A] hover:text-black disabled:cursor-default disabled:border-[#C6A46A] disabled:bg-[#C6A46A] disabled:text-black"
        >
          {wished ? "WISH MADE ✨" : "MAKE A WISH ✨"}
        </button>

        {/* Personal wish */}
        <p
          className="wish-message mt-8 font-[family-name:var(--font-cormorant)] text-2xl italic text-[#C6A46A] md:text-3xl"
          style={{ opacity: 0 }}
        >
          {wished
            ? "May every dream you carry in your heart come true. ❤️"
            : ""}
        </p>
      </div>
    </section>
  );
}

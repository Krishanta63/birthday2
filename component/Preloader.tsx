
"use client";

import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";

export default function Preloader() {
  const containerRef = useRef<HTMLDivElement>(null);
  const initialRef = useRef<HTMLDivElement>(null);
  const nameRef = useRef<HTMLHeadingElement>(null);
  const subtitleRef = useRef<HTMLParagraphElement>(null);
  const progressRef = useRef<HTMLSpanElement>(null);
  const progressLineRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<SVGCircleElement>(null);
  const bottomRef = useRef<HTMLParagraphElement>(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const counter = { value: 0 };

      const timeline = gsap.timeline();

      gsap.set(initialRef.current, {
        opacity: 0,
        scale: 0.5,
      });

      gsap.set(nameRef.current, {
        opacity: 0,
        y: 35,
        filter: "blur(12px)",
      });

      gsap.set(subtitleRef.current, {
        opacity: 0,
        y: 15,
      });

      gsap.set(bottomRef.current, {
        opacity: 0,
      });

      timeline
        .to(initialRef.current, {
          opacity: 1,
          scale: 1,
          duration: 1.2,
          ease: "power3.out",
        })
        .to(
          ringRef.current,
          {
            strokeDashoffset: 0,
            duration: 1.8,
            ease: "power2.inOut",
          },
          "-=0.8"
        )
        .to(
          nameRef.current,
          {
            opacity: 1,
            y: 0,
            filter: "blur(0px)",
            duration: 1.2,
            ease: "power3.out",
          },
          "-=0.6"
        )
        .to(
          subtitleRef.current,
          {
            opacity: 1,
            y: 0,
            duration: 0.8,
          },
          "-=0.5"
        )
        .to(
          bottomRef.current,
          {
            opacity: 1,
            duration: 0.6,
          },
          "-=0.4"
        )
        .to(
          counter,
          {
            value: 100,
            duration: 2,
            ease: "power1.inOut",
            onUpdate: () => {
              if (progressRef.current) {
                progressRef.current.textContent = `${Math.round(
                  counter.value
                )
                  .toString()
                  .padStart(2, "0")}%`;
              }

              if (progressLineRef.current) {
                gsap.set(progressLineRef.current, {
                  scaleX: counter.value / 100,
                });
              }
            },
          },
          "-=0.3"
        )
        .to(containerRef.current, {
          yPercent: -100,
          duration: 1.3,
          ease: "power4.inOut",
          delay: 0.5,
        });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  const particles = [
    { left: "15%", top: "20%", delay: "0s" },
    { left: "80%", top: "18%", delay: "1s" },
    { left: "25%", top: "75%", delay: "2s" },
    { left: "75%", top: "80%", delay: "1.5s" },
    { left: "50%", top: "12%", delay: "0.5s" },
    { left: "90%", top: "50%", delay: "2.5s" },
  ];

  return (
    <div
      ref={containerRef}
      className="fixed inset-0 z-[9999] flex h-screen w-full flex-col items-center justify-center overflow-hidden bg-[#09090B]"
    >
      {/* Atmospheric glow */}
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-[500px] w-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#C6A46A]/[0.06] blur-[120px]" />

      {/* Floating particles */}
      {particles.map((particle, index) => (
        <span
          key={index}
          className="absolute h-[3px] w-[3px] animate-pulse rounded-full bg-[#C6A46A]/70"
          style={{
            left: particle.left,
            top: particle.top,
            animationDelay: particle.delay,
          }}
        />
      ))}

      {/* Main identity */}
      <div className="relative z-10 flex flex-col items-center">
        <div
          ref={initialRef}
          className="relative flex h-32 w-32 items-center justify-center md:h-40 md:w-40"
        >
          <svg
            className="absolute inset-0 h-full w-full -rotate-90"
            viewBox="0 0 160 160"
          >
            <circle
              cx="80"
              cy="80"
              r="74"
              fill="none"
              stroke="#C6A46A"
              strokeOpacity="0.15"
              strokeWidth="0.6"
            />
            <circle
              ref={ringRef}
              cx="80"
              cy="80"
              r="74"
              fill="none"
              stroke="#C6A46A"
              strokeWidth="1"
              strokeDasharray="465"
              strokeDashoffset="465"
              strokeLinecap="round"
            />
          </svg>

          <span className="font-serif text-7xl italic text-[#C6A46A] md:text-8xl">
            K
          </span>
        </div>

        <h1
          ref={nameRef}
          className="mt-8 font-serif text-4xl tracking-[0.15em] text-[#EDE3D5] md:text-6xl"
        >
          Kritisha
        </h1>

        <p
          ref={subtitleRef}
          className="mt-4 text-[9px] tracking-[0.5em] text-[#81766E] md:text-[10px]"
        >
          A STORY WRITTEN WITH LOVE
        </p>
      </div>

      {/* Loading footer */}
      <div className="absolute bottom-12 left-8 right-8 z-10 md:bottom-16 md:left-20 md:right-20">
        <div className="mb-3 flex items-center justify-between">
          <p
            ref={bottomRef}
            className="text-[9px] tracking-[0.3em] text-[#81766E]"
          >
            PREPARING SOMETHING SPECIAL
          </p>

          <span
            ref={progressRef}
            className="font-serif text-sm text-[#C6A46A]"
          >
            00%
          </span>
        </div>

        <div className="h-px w-full overflow-hidden bg-white/10">
          <div
            ref={progressLineRef}
            className="h-full origin-left scale-x-0 bg-[#C6A46A]"
          />
        </div>

        <p className="mt-5 text-center text-[8px] tracking-[0.4em] text-[#81766E]">
          MADE WITH LOVE · FROM HOME
        </p>
      </div>

      {/* Decorative side lines */}
      <div className="absolute left-8 top-1/2 h-20 w-px -translate-y-1/2 bg-gradient-to-b from-transparent via-[#C6A46A]/30 to-transparent md:left-16" />

      <div className="absolute right-8 top-1/2 h-20 w-px -translate-y-1/2 bg-gradient-to-b from-transparent via-[#C6A46A]/30 to-transparent md:right-16" />
    </div>
  );
}


"use client";

import { useLayoutEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Reveal from "@/component/Reveal";

gsap.registerPlugin(ScrollTrigger);

export default function Distance() {
  const sectionRef = useRef<HTMLElement>(null);
  const lineRef = useRef<SVGPathElement>(null);

  useLayoutEffect(() => {
    const section = sectionRef.current;
    const line = lineRef.current;

    if (!section) return;

    const ctx = gsap.context(() => {
      // Animate the Nepal and Mississippi cards
      gsap.fromTo(
        ".location-card",
        {
          opacity: 0,
          y: 60,
        },
        {
          opacity: 1,
          y: 0,
          duration: 1.2,
          stagger: 0.3,
          ease: "power3.out",
          scrollTrigger: {
            trigger: section,
            start: "top 75%",
            once: true,
          },
        }
      );

      // Animate the golden connection line
      if (line) {
        const length = line.getTotalLength();

        gsap.set(line, {
          strokeDasharray: length,
          strokeDashoffset: length,
        });

        gsap.to(line, {
          strokeDashoffset: 0,
          ease: "none",
          scrollTrigger: {
            trigger: section,
            start: "top 65%",
            end: "center 45%",
            scrub: 1.2,
          },
        });
      }

      // Reveal the emotional message
      gsap.fromTo(
        ".distance-message",
        {
          opacity: 0,
          y: 50,
        },
        {
          opacity: 1,
          y: 0,
          duration: 1.2,
          ease: "power3.out",
          scrollTrigger: {
            trigger: ".distance-message",
            start: "top 85%",
            once: true,
          },
        }
      );
    }, section);

    ScrollTrigger.refresh();

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="distance"
      className="relative overflow-hidden bg-[#09090b] px-6 py-28 md:min-h-screen md:px-16 md:py-32"
    >
      {/* Background glow */}
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-[500px] w-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#c6a46a]/[0.05] blur-[120px]" />

      {/* Heading */}
      <div className="relative z-10 mx-auto mb-20 max-w-3xl text-center">
        <p className="mb-5 text-[10px] tracking-[0.5em] text-[#c6a46a]">
          NO DISTANCE CAN CHANGE THIS
        </p>

        <Reveal>
          <h2 className="font-serif text-5xl leading-tight text-[#ede3d5] md:text-7xl">
            Different places.
            <br />
            <span className="italic text-[#c6a46a]">
              One heart. One home.
            </span>
          </h2>
        </Reveal>

        <p className="mt-6 text-sm leading-7 text-white/40">
          Thousands of miles between us, but never far
          from each other&apos;s hearts.
        </p>
      </div>

      {/* Location cards */}
      <div className="relative mx-auto grid max-w-6xl gap-12 md:grid-cols-2 md:gap-20">

        {/* Nepal */}
        <div className="location-card relative">
          <div className="relative h-[350px] overflow-hidden border border-white/10 md:h-[440px]">
            <Image
              src="/images/family/family1.jpeg"
              alt="Family memories in Nepal"
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover transition-transform duration-1000 hover:scale-105"
            />

            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/10 to-black/20" />

            <div className="absolute bottom-8 left-8">
              <p className="mb-3 text-[10px] tracking-[0.4em] text-[#c6a46a]">
                WHERE IT ALL BEGAN
              </p>

              <h3 className="font-serif text-5xl text-white">
                Nepal
              </h3>

              <p className="mt-2 text-xs tracking-widest text-white/60">
                HOME & MEMORIES
              </p>
            </div>
          </div>
        </div>

        {/* Mississippi */}
        <div className="location-card relative">
          <div className="relative h-[350px] overflow-hidden border border-white/10 md:h-[440px]">
            <Image
              src="/images/usa/usa.jpeg"
              alt="Kritisha's memories in the USA"
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover transition-transform duration-1000 hover:scale-105"
            />

            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/10 to-black/20" />

            <div className="absolute bottom-8 left-8">
              <p className="mb-3 text-[10px] tracking-[0.4em] text-[#c6a46a]">
                WHERE NEW DREAMS BEGIN
              </p>

              <h3 className="font-serif text-5xl text-white">
                Mississippi
              </h3>

              <p className="mt-2 text-xs tracking-widest text-white/60">
                USA · A NEW CHAPTER
              </p>
            </div>
          </div>
        </div>

        {/* Golden connection line - desktop */}
        <div className="pointer-events-none absolute left-1/2 top-[42%] z-20 hidden w-[75%] -translate-x-1/2 -translate-y-1/2 md:block">
          <svg
            viewBox="0 0 600 100"
            className="w-full overflow-visible"
            fill="none"
          >
            <path
              ref={lineRef}
              d="M 0 50 C 150 50, 150 10, 300 50 S 450 90, 600 50"
              stroke="#d6ad62"
              strokeWidth="2"
              strokeLinecap="round"
            />

            <circle cx="0" cy="50" r="5" fill="#f2d69b" />
            <circle cx="600" cy="50" r="5" fill="#f2d69b" />
          </svg>
        </div>
      </div>

      {/* Emotional message */}
      <div className="distance-message relative z-10 mx-auto mt-20 max-w-2xl text-center">
        <span className="font-serif text-4xl text-[#c6a46a]">
          ∞
        </span>

        <p className="mt-5 font-serif text-2xl leading-relaxed text-[#ede3d5] md:text-4xl">
          No matter how far life takes you,
          <br className="hidden md:block" />
          you will always have a home here.
        </p>

        <p className="mt-8 text-[10px] tracking-[0.4em] text-white/40">
          WITH LOVE, FROM YOUR FAMILY
        </p>
      </div>
    </section>
  );
}

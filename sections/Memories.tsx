
"use client";

import { useLayoutEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { memories } from "@/data/memories";

gsap.registerPlugin(ScrollTrigger);

export default function Memories() {
    const sectionRef = useRef<HTMLElement>(null);
    const trackRef = useRef<HTMLDivElement>(null);

    useLayoutEffect(() => {
        const section = sectionRef.current;
        const track = trackRef.current;

        if (!section || !track) return;

        const ctx = gsap.context(() => {
            const mm = gsap.matchMedia();

            mm.add("(min-width: 768px)", () => {
                const getDistance = () =>
                    Math.max(0, track.scrollWidth - window.innerWidth);

                gsap.to(track, {
                    x: () => -getDistance(),
                    ease: "none",
                    scrollTrigger: {
                        trigger: section,
                        start: "top top",
                        end: () => `+=${getDistance()}`,
                        pin: true,
                        scrub: 1,
                        invalidateOnRefresh: true,
                    },
                });
            });

            mm.add("(max-width: 767px)", () => {
                gsap.from(".memory-card", {
                    opacity: 0,
                    y: 35,
                    stagger: 0.15,
                    duration: 0.8,
                    scrollTrigger: {
                        trigger: section,
                        start: "top 75%",
                    },
                });
            });
        }, section);

        return () => ctx.revert();
    }, []);

    return (
        <section
            ref={sectionRef}
            id="memories"
            className="relative min-h-screen overflow-hidden bg-[#09090b] py-20 md:h-[900px] md:py-0"
        >
            {/* Section heading */}
           <div className="relative z-10 px-6 pb-8 text-center md:absolute md:left-0 md:top-10 md:w-full md:pb-0">
                <p className="mb-4 text-[10px] tracking-[0.5em] text-[#c6a46a]">
                    A COLLECTION OF BEAUTIFUL MOMENTS
                </p>

                <h2 className="font-serif text-5xl text-[#ede3d5] md:text-6xl">
                    Every picture holds
                    <br />
                    <span className="italic text-[#c6a46a]">
                        a piece of you.
                    </span>
                </h2>

                <p className="mt-4 text-sm text-white/40">
                    A journey through the memories that made you.
                </p>
            </div>

            {/* Horizontal gallery */}
            <div
                ref={trackRef}
                className="flex w-max gap-6 px-6 pt-4 md:absolute md:left-0 md:top-[58%] md:-translate-y-1/2 md:gap-10 md:px-[12vw]"
            >
                {memories.map((memory, index) => (
                    <article
                        key={memory.category}
                        className="memory-card group relative w-[82vw] shrink-0 md:w-[430px]"
                    >
                        {/* Image */}
                        <div className="relative h-[430px] overflow-hidden bg-[#171719] md:h-[480px]">
                            <Image
                                src={memory.image}
                                alt={memory.title}
                                fill
                                sizes="(max-width: 767px) 82vw, 430px"
                                className="object-cover transition-transform duration-1000 group-hover:scale-105"
                            />

                            <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-black/10" />

                            <span className="absolute left-5 top-5 text-[10px] tracking-[0.3em] text-white/80">
                                {memory.category}
                            </span>

                            <span className="absolute bottom-5 right-5 font-serif text-5xl text-white/30">
                                0{index + 1}
                            </span>
                        </div>

                        {/* Caption */}
                        <div className="mt-6">
                            <p className="mb-2 text-[10px] tracking-[0.3em] text-[#c6a46a]">
                                {memory.year}
                            </p>

                            <h3 className="font-serif text-3xl text-[#ede3d5]">
                                {memory.title}
                            </h3>

                            <p className="mt-2 text-sm text-white/40">
                                {memory.subtitle}
                            </p>
                        </div>
                    </article>
                ))}
            </div>

            {/* Scroll indicator */}
            <div className="absolute bottom-8 left-0 hidden w-full items-center justify-center gap-4 md:flex">
                <span className="text-[9px] tracking-[0.35em] text-white/40">
                    SCROLL TO EXPLORE
                </span>
                <div className="h-px w-16 bg-[#c6a46a]/50" />
                <span className="text-[9px] text-[#c6a46a]">
                    01 — 04
                </span>
            </div>
        </section>
    );
}


"use client";

import { useRef, useState } from "react";
import gsap from "gsap";

export default function BirthdayLetter() {
  const [opened, setOpened] = useState(false);

  const flapRef = useRef<HTMLDivElement>(null);
  const letterRef = useRef<HTMLDivElement>(null);
  const messageRef = useRef<HTMLDivElement>(null);
  const sealRef = useRef<HTMLDivElement>(null);

  const openLetter = () => {
    if (opened) return;

    setOpened(true);

    const timeline = gsap.timeline();

    timeline
      .to(sealRef.current, {
        scale: 0,
        opacity: 0,
        duration: 0.35,
        ease: "power2.in",
      })
      .to(
        flapRef.current,
        {
          rotateX: 180,
          duration: 0.8,
          ease: "power2.inOut",
        },
        "-=0.1"
      )
      .to(
        letterRef.current,
        {
          y: -125,
          duration: 1,
          ease: "power3.out",
        },
        "-=0.2"
      )
      .to(
        messageRef.current,
        {
          opacity: 1,
          y: 0,
          duration: 1,
          ease: "power3.out",
        },
        "-=0.3"
      );
  };

  return (
    <section
      id="letter"
      className="relative overflow-hidden bg-[#09090b] px-6 py-32"
    >
      {/* Background glow */}
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-[500px] w-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#c6a46a]/[0.06] blur-[120px]" />

      {/* Heading */}
      <div className="relative z-10 mx-auto mb-24 max-w-2xl text-center">
        <p className="mb-5 text-[10px] tracking-[0.5em] text-[#c6a46a]">
          SOMETHING FROM THE HEART
        </p>

        <h2 className="font-serif text-5xl leading-tight text-[#ede3d5] md:text-7xl">
          A letter for
          <br />
          <span className="italic text-[#c6a46a]">
            my dearest sister.
          </span>
        </h2>

        <p className="mt-6 text-sm text-white/40">
          Some feelings deserve more than words.
        </p>
      </div>

      {/* Envelope */}
      <div className="relative z-10 mx-auto flex min-h-[280px] max-w-xl justify-center">
        <div className="relative mt-12 h-[210px] w-[320px] [perspective:1000px] md:w-[420px]">

          {/* Letter inside envelope */}
          <div
            ref={letterRef}
            className="absolute left-[5%] top-3 z-10 h-[220px] w-[90%] bg-[#f1e6d3] p-5 shadow-2xl md:p-8"
          >
            <p className="font-serif text-center text-xl italic text-[#755b43]">
              To my dearest Kritisha,
            </p>

            <div className="mt-5 space-y-2">
              <div className="h-px w-full bg-[#c6a46a]/40" />
              <div className="h-px w-[90%] bg-[#c6a46a]/40" />
              <div className="h-px w-[75%] bg-[#c6a46a]/40" />
            </div>

            <p className="mt-5 text-center font-serif text-sm text-[#8b755f]">
              With love, always.
            </p>
          </div>

          {/* Envelope body */}
          <div className="absolute inset-0 z-20 overflow-hidden bg-[#d6c2a3] shadow-[0_20px_80px_rgba(0,0,0,0.5)]">
            <div className="absolute inset-0 bg-gradient-to-br from-[#e7d7bd] to-[#b99c75]" />

            {/* Envelope folds */}
            <div
              className="absolute bottom-0 left-0 h-full w-1/2 bg-[#d0b797]"
              style={{
                clipPath: "polygon(0 0, 100% 50%, 0 100%)",
              }}
            />

            <div
              className="absolute bottom-0 right-0 h-full w-1/2 bg-[#c3a783]"
              style={{
                clipPath: "polygon(100% 0, 100% 100%, 0 50%)",
              }}
            />

            <div
              className="absolute bottom-0 left-0 h-[70%] w-full bg-[#ddc8a8]"
              style={{
                clipPath: "polygon(0 100%, 50% 0, 100% 100%)",
              }}
            />
          </div>

          {/* Envelope flap */}
          <div
            ref={flapRef}
            className="absolute left-0 top-0 z-30 h-[110px] w-full origin-top bg-[#c5a781] [backface-visibility:hidden]"
            style={{
              clipPath: "polygon(0 0, 100% 0, 50% 100%)",
            }}
          />

          {/* Wax seal */}
          <div
            ref={sealRef}
            className="absolute left-1/2 top-[85px] z-40 flex h-14 w-14 -translate-x-1/2 items-center justify-center rounded-full border border-[#e6c27e] bg-[#8c3029] shadow-lg"
          >
            <span className="font-serif text-2xl text-[#f3d9a1]">
              K
            </span>
          </div>
        </div>
      </div>

      {/* Open button */}
      <div className="relative z-50 mt-12 text-center">
        <button
          onClick={openLetter}
          disabled={opened}
          className="border border-[#c6a46a]/60 px-10 py-4 text-[10px] tracking-[0.35em] text-[#e5c58d] transition-all duration-500 hover:bg-[#c6a46a] hover:text-black disabled:cursor-default disabled:opacity-50"
        >
          {opened ? "LETTER OPENED ✨" : "OPEN YOUR LETTER"}
        </button>
      </div>

      {/* Personal message */}
      
<div
  ref={messageRef}
  className="relative z-10 mx-auto mt-24 max-w-2xl translate-y-10 text-center opacity-0"
>
  <p className="mb-8 text-[10px] tracking-[0.4em] text-[#c6a46a]">
    A MESSAGE FROM YOUR BROTHER
  </p>

  <div className="border border-[#c6a46a]/20 bg-[#151310] px-7 py-10 text-left md:px-14 md:py-14">

    <h3 className="mb-10 font-serif text-3xl italic text-[#e8d7bd]">
      My dearest Didi,
    </h3>

    <div className="space-y-6 font-serif text-lg leading-9 text-[#c5b9a8]">

      <p>
        Happy Birthday to my forever strength, my biggest
        supporter, and my beautiful sister! ❤️❤️
      </p>

      <p>
        {`Some people are so important in our lives that words
        are never enough to describe what they mean to us.
        You're one of those people for me.`}
      </p>

      <p>
       {`You've been with me through my ups and downs, stood
        beside me when things were difficult, and supported
        me in ways I'll never forget. Tapai le mero difficult
        time ma garnu bhayeko support ra maya mero lagi dherai
        special thiyo. I might not express it every time, but
        I'm genuinely grateful to have you as my sister.`} 
      </p>

      <p>
        {`I know distance and life have kept us a little busy
        lately, and we don't talk as much as we used to.
        But no matter how far away you are, you'll always
        remain one of the closest people to my heart.`}
      </p>

      <p>
        {`I hope all your dreams come true, your hard work
        pays off, and you get all the happiness you deserve.
        I hope you achieve everything you've been working for.`}
      </p>

      <p>
       {`You're not just my sister; you're one of the strongest
        pillars of my life. And I'll always be proud of you.`} 
      </p>

      <p>
        Missing you a little extra today. Love you endlessly,
        Didi. ❤️🫂
      </p>

      <p className="pt-4 font-serif text-2xl italic text-[#c6a46a]">
        Happiest Birthday D! 🎂❤️
      </p>

    </div>

    <div className="mt-12 border-t border-[#c6a46a]/20 pt-8">
      <p className="font-serif text-2xl italic text-[#c6a46a]">
        With endless love,
      </p>

      <p className="mt-3 text-xs tracking-[0.3em] text-white/50">
        YOUR BROTHER ❤️
      </p>
    </div>

  </div>
</div>

    </section>
  );
}

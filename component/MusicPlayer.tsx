
"use client";

import { useRef, useState } from "react";
import { Music2, Pause, Play } from "lucide-react";

export default function MusicPlayer() {
  const audioRef = useRef<HTMLAudioElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);

  const toggleMusic = async () => {
    const audio = audioRef.current;
    if (!audio) return;

    if (isPlaying) {
      audio.pause();
      setIsPlaying(false);
    } else {
      try {
        audio.currentTime = 15; // Reset to the beginning
        audio.volume = 0.5;
        await audio.play();
        setIsPlaying(true);
      } catch (error) {
        console.error("Unable to play music:", error);
      }
    }
  };

  return (
    <>
      <audio
        ref={audioRef}
        src="/audio/Photograph.mp3"
        loop
        preload="none"
      />

      <button
        onClick={toggleMusic}
        aria-label={isPlaying ? "Pause music" : "Play music"}
        className="fixed bottom-6 right-6 z-50 flex items-center gap-3 rounded-full border border-[#C6A46A]/40 bg-[#171719]/90 px-4 py-3 text-[#EDE3D5] shadow-lg backdrop-blur-md transition-all duration-300 hover:border-[#C6A46A] hover:bg-[#252326]"
      >
        <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#C6A46A]/15 text-[#C6A46A]">
          {isPlaying ? (
            <Pause size={16} />
          ) : (
            <Play size={16} />
          )}
        </span>

        <span className="text-xs tracking-[0.2em]">
          {isPlaying ? "PAUSE MUSIC" : "PLAY MUSIC"}
        </span>

        {isPlaying && (
          <span className="flex h-5 items-center gap-[3px]">
            {[1, 2, 3, 4].map((bar) => (
              <span
                key={bar}
                className="w-[2px] animate-pulse rounded-full bg-[#C6A46A]"
                style={{
                  height: `${8 + bar * 3}px`,
                  animationDelay: `${bar * 0.12}s`,
                }}
              />
            ))}
          </span>
        )}
      </button>
    </>
  );
}

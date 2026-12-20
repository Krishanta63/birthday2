
import Opening from "@/sections/Opening";
import BirthdayReveal from "@/sections/BirthdayReveal";
import Memories from "@/sections/Memories";
import Distance from "@/sections/Distance";
import BirthdayLetter from "@/sections/BirthdayLetter";
import FinalSurprise from "@/sections/Finalsuprise";
import MusicPlayer from "@/component/MusicPlayer";
import Preloader from "@/component/Preloader";
export default function Home() {
  return (
    <main>

      <Preloader />

      <MusicPlayer />
      <Opening />
       <BirthdayReveal />
       <Memories/> 
       <Distance/> 
       <BirthdayLetter />
       <FinalSurprise />

      <section
        id="birthday"
        className="flex min-h-screen items-center justify-center bg-[#111114] text-center"
      >
        <h2 className="font-[family-name:var(--font-cormorant)] text-5xl text-[#C6A46A] md:text-7xl">
          Something beautiful awaits...
        </h2>
      </section>
    </main>
  );
}

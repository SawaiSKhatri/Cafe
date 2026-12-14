import Hero from "@/components/Hero";
import Intro from "@/components/Intro";
import FeaturedMenu from "@/components/FeaturedMenu";
import OriginCraft from "@/components/OriginCraft";
import DailyRituals from "@/components/DailyRituals";

export default function Home() {
  return (
    <main>
      <Hero />
      <Intro />
      <FeaturedMenu />
      <OriginCraft />
      <DailyRituals />
    </main>
  );
}

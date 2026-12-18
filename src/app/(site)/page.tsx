import { CtaBand } from "@/components/sections/cta-band";
import { HomeAbout } from "@/components/sections/home/about";
import { HomeAreas } from "@/components/sections/home/areas";
import { HomeCorporate } from "@/components/sections/home/corporate";
import { HomeFeaturedCourses } from "@/components/sections/home/featured-courses";
import { HomeHero } from "@/components/sections/home/hero";
import { HomeLifeCast } from "@/components/sections/home/lifecast";
import { HomePrinciples } from "@/components/sections/home/principles";

export default function HomePage() {
  return (
    <>
      <HomeHero />
      <HomeAbout />
      <HomeAreas />
      <HomeFeaturedCourses />
      <HomeCorporate />
      <HomeLifeCast />
      <HomePrinciples />
      <CtaBand />
    </>
  );
}

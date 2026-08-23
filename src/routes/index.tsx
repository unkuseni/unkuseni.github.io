import { createFileRoute } from "@tanstack/react-router";
import { Drawer, VerticalDrawer } from "@/components/drawer/drawer";
import Hero from "@/components/hero/hero";
import Navbar from "@/components/nav/nav";
import Connect from "@/components/sections/connect";
import How from "@/components/sections/how";
import What from "@/components/sections/what";
import Who from "@/components/sections/who";
import Why from "@/components/sections/why";
import { useHorizontalScroll } from "@/hooks/useHorizontalScroll";

export const Route = createFileRoute("/")({
  component: HomeComponent,
});

function HomeComponent() {
  const scrollRef = useHorizontalScroll();

  return (
    <div className="bg-hero-pattern bg-center bg-no-repeat md:h-full md:flex md:flex-col">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded-full focus:bg-white focus:px-6 focus:py-3 focus:text-black focus:font-bold focus:uppercase focus:text-sm"
      >
        Skip to content
      </a>
      <Navbar title="unkuseni's portfolio" />
      <main
        ref={scrollRef}
        id="main-content"
        className="md:flex-1 md:flex relative md:overflow-x-auto md:overflow-y-hidden md:border-t border-t-white scroll-smooth"
      >
        <Hero />
        <Drawer className="md:hidden" />
        <VerticalDrawer className="md:flex hidden" />
        <Why />
        <Who />
        <What />
        <How />
        <Connect />
      </main>
    </div>
  );
}
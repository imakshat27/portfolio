import Bar from "@/components/Bar";
import Contact from "@/components/Contact";
import Hero from "@/components/Hero";
import { IconSprite } from "@/components/Icon";
import Projects from "@/components/Projects";
import Story from "@/components/Story";
import Tools from "@/components/Tools";
import Work from "@/components/Work";
import Year from "@/components/Year";
import { githubYear } from "@/lib/github";

export default async function Home() {
  const year = await githubYear();
  return (
    <>
      <a className="skip" href="#jobs">
        Skip to my work
      </a>
      <canvas id="cv" aria-hidden="true" />
      <Bar />
      <IconSprite />
      <main>
        <Hero total={year.total} recent={year.days.slice(-60)} />
        <Work />
        <Projects />
        <Year year={year} />
        <Tools />
        <Contact />
      </main>
      <Story from={year.from} days={year.days} />
    </>
  );
}

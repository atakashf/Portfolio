import Hero from "@/components/sections/Hero";
import About from "@/components/sections/About";
import Skills from "@/components/sections/Skill";
import Contact from "@/components/sections/contact";

import Education from "@/components/sections/Education";
import Experience from "@/components/sections/experience";
import Project from "@/components/sections/Project";

export default function Home() {
  return (
    <main className="overflow-x-hidden">
      {/* HERO */}

      <Hero />

      {/* ABOUT */}

      <About />

      {/* EDUCATION / TIMELINE */}

      <Education />

      {/* EXPERIENCE */}

      <Experience />
      
      {/* SKILLS */}

      <Skills />

      {/* PROJECT SHOWCASE */}

      <Project />

      {/* CONTACT */}

      <Contact />
    </main>
  );
}

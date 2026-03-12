"use client";

import { useState } from "react";
import ExperienceModal from "./ExperienceModal";
import Image from "next/image";

type Experience = {
  company: string;
  position: string;
  year: string;
  logo: string;
  details: string[];
};

export default function Experience() {
  const [selected, setSelected] = useState<Experience | null>(null);

  const experience: Experience[] = [
    {
      company: "Doxadigital",
      position: "Account Executive Intern",
      year: "Aug 2025 – Feb 2026",
      logo: "/company/doxadigital.png",
      details: [
        "Managed 2 key client accounts and maintained strong client relationships resulting in 100% client retention.",
        "Led coordination for the TikTok Next event including outreach, participant selection, and curation of 235 participants.",
        "Conducted weekly discovery meetings with potential clients and successfully converted 2 prospects into signed clients.",
        "Supervised project execution and cross-team coordination across Google Ads, Meta Ads, and website development projects.",
      ],
    },
  ];

  return (
    <section className="section-wrapper">
      <div className="denim-section">
        <h2 className="section-title">Working Experience</h2>

        <div className="experience-grid">
          {experience.map((exp) => (
            <div
              key={exp.company}
              className="experience-card"
              onClick={() => setSelected(exp)}
            >
              <Image
                src={exp.logo}
                alt={exp.company}
                width={60}
                height={60}
                className="experience-logo"
              />

              <h3 className="experience-company">{exp.company}</h3>

              <p className="experience-position">{exp.position}</p>

              <p className="experience-year">{exp.year}</p>
            </div>
          ))}
        </div>

        <ExperienceModal
          experience={selected}
          onClose={() => setSelected(null)}
        />
      </div>
    </section>
  );
}

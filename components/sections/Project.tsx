"use client";

import { useState } from "react";
import ProjectModal from "./ProjectModal";

type Project = {
  title: string;
  category: string;
  type: string;
  stack: string[];
  summary: string;
  details?: string;
  overview?: string;
  quickActions?: Array<{
    label: string;
    url: string;
  }>;
  features?: string[];
  role?: string[];
};

export default function Projects() {
  const [selected, setSelected] = useState<Project | null>(null);
  const [filter, setFilter] = useState("Full-Stack");

  const projects: Project[] = [
    {
      title: "STUDICA",
      category: "Frontend Project",
      type: "Group Project",
      stack: ["HTML", "CSS", "JavaScript"],
      summary:
        "Studica is a learning platform interface developed to improve accessibility and engagement for online learners. The project focused on building a responsive and scalable frontend interface using modern component architecture, ensuring clean UI structure and consistent user experience across devices.",
      details: "See More..",
    },

    {
      title: "RevoFun",
      category: "Frontend Project",
      type: "Individual Project",
      stack: ["HTML", "CSS", "JavaScript"],
      summary:
        "RevoFun is a mini web-based gaming platform that combines multiple casual games into one interface, built to demonstrate interactive web development.",
      details: "See More..",
    },

    {
      title: "RevoShop",
      category: "Frontend Project",
      type: "Individual Project",
      stack: ["NextJs", "TypeScript", "Tailwind"],
      summary:
        "RevoShop is a responsive e-commerce interface designed to simplify product discovery and browsing. The project focused on building modular UI components and improving the shopping experience through clear navigation and clean interface design.",
      details: "See More..",
    },

    {
      title: "RevoBank",
      category: "Backend Project",
      type: "Individual Project",
      stack: ["NestJS", "PostgreSQL", "Prisma"],
      summary:
        "RevoBank is a backend API project designed to simulate a banking service architecture. The system was developed using NestJS with modular backend structure and relational database design to handle account transactions and data management securely.",
      details: "See More..",
    },

    {
      title: "KUM Management",
      category: "Full Stack Project",
      type: "Individual Project",

      stack: [
        "Next.js",
        "TypeScript",
        "React",
        "NestJS",
        "PostgreSQL",
        "Prisma ORM",
      ],

      summary:
        "KUM Management is an end-to-end villa management system built to solve operational problems such as double booking, financial tracking, and lack of centralized visibility.",

      overview:
        "KUM Management is a full-stack villa management system developed to address real operational challenges faced by small hospitality businesses. The platform centralizes booking management, financial monitoring, and operational visibility into a single dashboard. By integrating frontend and backend services, the system helps prevent double booking across platforms, simplifies financial tracking, and provides a clearer overview of villa availability and transactions. The project demonstrates end-to-end system development including system analysis, database architecture, API development, and user interface implementation.",

      quickActions: [
        {
          label: "Visit Live Site",
          url: "https://kummanagement.netlify.app/",
        },

        {
          label: "Back-End Repository",
          url: "https://github.com/Revou-FSSE-Jun25/crack-be-atakashf",
        },

        {
          label: "Front-End Repository",
          url: "https://github.com/Revou-FSSE-Jun25/crack-fe-atakashf",
        },

        {
          label: "View Documentation",
          url: "https://drive.google.com/drive/folders/1eQb8HQUX-Eg9k7KvDX0jJNGVrFHRYrKK?usp=sharing",
        },
      ],

      features: [
        "- Centralized booking management system to prevent double booking across multiple platforms",

        "- Real-time villa availability tracking and booking schedule overview",

        "- Integrated financial tracking for operational transparency and easier revenue monitoring",

        "- Admin dashboard providing centralized visibility of bookings, financial data, and villa status",

        "- RESTful backend API architecture enabling structured data management and scalable system integration",

        "- Structured relational database design for managing villas, bookings, users, and financial records",
      ],

      role: [
        "1. Led the system design documentation as Project Manager, including study case analysis, use case diagrams, use case descriptions, and database design documentation.",

        "2. Designed the product interface and user experience using Figma to ensure clear navigation and intuitive dashboard structure.",

        "3. Developed the frontend application using Next.js and React to create a responsive and modular user interface.",

        "4. Built the backend API using NestJS with PostgreSQL and Prisma ORM to manage booking transactions, villa data, and operational records.",
      ],
    },

    {
      title: "EzVe Information System",
      category: "System Analysis and Design",
      type: "Group Project",
      stack: ["Visual Pardigm", "Microsoft Word"],
      summary:
        "EzVe Information System is a system analysis project focusing on understanding business workflows and translating them into structured system documentation. The project emphasized process mapping, use case development, and system modeling to improve clarity and planning for the EzVe business operations.",
      details: "See More..",
    },

    {
      title: "Sabana Information System",
      category: "System Analysis and Design",
      type: "Group Project",
      stack: ["Visual Pardigm", "Microsoft Word"],
      summary:
        "Sabana Information System is a business system analysis project that focuses on identifying operational processes and transforming them into structured system models and workflow documentation to improve system clarity and planning.",
      details: "See More..",
    },

    {
      title: "Artha.Co",
      category: "Backend Project",
      type: "Group Project",
      stack: ["Miro", "Visual Paradigm", "Microsoft Word"],
      summary:
        "Artha.Co is a database documentation project focused on designing relational database structures and documenting entity relationships. The project emphasized structured schema design and database normalization for scalable data systems.",
      details: "See More..",
    },

    {
      title: "Maxim",
      category: "Quality Assurance",
      type: "Group Project",
      stack: ["Testing", "Documentation"],
      summary:
        "The Maxim project focused on quality assurance and system validation by conducting structured testing scenarios, documenting test cases, and evaluating system performance to ensure application reliability and functionality.",
      details: "See More..",
    },

    {
      title: "Fashion Portfolio",
      category: "Creative Portfolio",
      type: "Individual Project",
      stack: ["CAD"],
      summary:
        "Fashion Portfolio is a creative design project showcasing a collection of fashion concepts and runway-ready designs. The project highlights visual storytelling through fashion sketches, CAD design tools, and concept development inspired by runway aesthetics.",
      details: "See More..",
    },
  ];

  /* CATEGORY FILTER */

  const filteredProjects =
    filter === "All"
      ? projects
      : projects.filter((project) => {
          if (filter === "Full-Stack")
            return project.category.includes("Full Stack");
          if (filter === "Frontend")
            return project.category.includes("Frontend");
          if (filter === "Backend") return project.category.includes("Backend");
          if (filter === "QA") return project.category.includes("Quality");
          if (filter === "System Analyst")
            return project.category.includes("System");
          if (filter === "Fashion")
            return project.category.includes("Creative");
          return true;
        });

  return (
    <section id="projects" className="section-wrapper">
      <div className="denim-section">
        <h2 className="section-title">Projects</h2>

        {/* FILTER BUTTON */}

        <div className="project-filter">
          {[
            "Full-Stack",
            "Frontend",
            "Backend",
            "QA",
            "System Analyst",
            "Fashion",
          ].map((cat) => (
            <button
              key={cat}
              className={`project-filter-btn ${filter === cat ? "active" : ""}`}
              onClick={() => setFilter(cat)}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* PROJECT GRID */}

        <div className="project-grid-modern">
          {filteredProjects.map((project) => (
            <div key={project.title} className="project-card-modern">
              <h3 className="project-title">{project.title}</h3>

              <p className="project-meta">
                {project.category} • {project.type}
              </p>

              <p className="project-paragraph">{project.summary}</p>

              <div className="project-stack">
                {project.stack.map((tech) => (
                  <span key={tech} className="tech-patch">
                    {tech}
                  </span>
                ))}
              </div>

              <div className="project-action">
                <button
                  className="btn-primary project-button"
                  onClick={() => setSelected(project)}
                >
                  View Details
                </button>
              </div>
            </div>
          ))}
        </div>

        <ProjectModal project={selected} onClose={() => setSelected(null)} />
      </div>
    </section>
  );
}

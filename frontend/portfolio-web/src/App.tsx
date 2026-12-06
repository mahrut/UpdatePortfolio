
import { useState, type FormEvent } from "react";
import type { LucideIcon } from "lucide-react";
import {
  ArrowRight,
  BrainCircuit,
  CalendarDays,
  CheckCircle2,
  Code2,
  Database,
  GraduationCap,
  Mail,
  MapPin,
  Menu,
  MessageSquare,
  Send,
  Server,
  Smartphone,
  User,
  Wrench,
  X,
} from "lucide-react";

const emailAddress = "mahidertesfalem3@gmail.com";

const navigation = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Contact", href: "#contact" },
];

function GithubIcon({ size = 20 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M12 .9a11.1 11.1 0 0 0-3.51 21.63c.56.1.76-.24.76-.54v-2.1c-3.1.68-3.75-1.32-3.75-1.32-.5-1.3-1.24-1.65-1.24-1.65-1.02-.7.08-.69.08-.69 1.13.08 1.72 1.16 1.72 1.16 1 1.72 2.62 1.22 3.26.93.1-.73.4-1.22.71-1.5-2.48-.28-5.09-1.24-5.09-5.52 0-1.22.44-2.22 1.16-3-.12-.29-.5-1.43.11-2.97 0 0 .95-.3 3.05 1.15a10.6 10.6 0 0 1 5.55 0c2.1-1.45 3.05-1.15 3.05-1.15.61 1.54.23 2.68.11 2.97.72.78 1.16 1.78 1.16 3 0 4.3-2.62 5.24-5.11 5.51.4.35.76 1.03.76 2.08v3.1c0 .3.2.65.77.54A11.1 11.1 0 0 0 12 .9Z" />
    </svg>
  );
}

function LinkedinIcon({ size = 20 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M20.45 2H3.55C2.69 2 2 2.68 2 3.52v16.96c0 .84.69 1.52 1.55 1.52h16.9c.86 0 1.55-.68 1.55-1.52V3.52c0-.84-.69-1.52-1.55-1.52ZM7.93 18.45H4.96V9h2.97v9.45ZM6.45 7.71a1.72 1.72 0 1 1 .02-3.44 1.72 1.72 0 0 1-.02 3.44Zm12 10.74h-2.96v-4.6c0-1.1-.02-2.51-1.53-2.51-1.54 0-1.78 1.2-1.78 2.43v4.68H9.22V9h2.84v1.29h.04c.4-.74 1.36-1.53 2.8-1.53 2.99 0 3.55 1.97 3.55 4.53v5.16Z" />
    </svg>
  );
}

function SectionHeading({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: string;
  description?: string;
}) {
  return (
    <div className="mb-12 max-w-2xl">
      <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-blue-400">
        {eyebrow}
      </p>
      <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
        {title}
      </h2>
      {description && (
        <p className="mt-4 leading-7 text-slate-400">{description}</p>
      )}
    </div>
  );
}

type SkillCategory = {
  title: string;
  icon: LucideIcon;
  skills: string[];
};

const skillCategories: SkillCategory[] = [
  {
    title: "Frontend Development",
    icon: Code2,
    skills: ["React.js", "Next.js", "JavaScript", "TypeScript", "HTML5", "CSS3", "Bootstrap", "Tailwind CSS"],
  },
  {
    title: "Backend Development",
    icon: Server,
    skills: ["Node.js", "Express.js", "Hono", "ASP.NET Core", "FastAPI", "REST APIs"],
  },
  {
    title: "Database & ORM",
    icon: Database,
    skills: ["MongoDB", "PostgreSQL", "SQL Server", "SQL", "Drizzle ORM"],
  },
  {
    title: "Mobile Development",
    icon: Smartphone,
    skills: ["Flutter", "Dart", "Responsive UI", "Mobile Application Development"],
  },
  {
    title: "AI & Document Processing",
    icon: BrainCircuit,
    skills: ["Google Gemini API", "FAISS", "Sentence Transformers", "PyMuPDF", "Document Q&A"],
  },
  {
    title: "Tools & Development",
    icon: Wrench,
    skills: ["Git", "GitHub", "Postman", "Swagger UI", "VS Code", "Debugging", "Testing"],
  },
];

const experiences = [
  {
    role: "Full Stack Developer",
    company: "Ethix",
    period: "Current",
    type: "Remote",
    description:
      "Contributing to full-stack software development and digital solution tasks, working across application features and implementation.",
  },
  {
    role: "Python Development Intern",
    company: "Codveda Technologies",
    period: "November 7, 2026 – December 7, 2026",
    type: "Remote",
    description:
      "Developing practical Python programming skills through software implementation tasks, problem-solving exercises, and project work.",
  },
  {
    role: "Software Developer Intern",
    company: "Yod Business Solutions",
    period: "March 2025 – December 2025",
    type: "On-site",
    description:
      "Developed reusable React.js interface components and integrated frontend features with REST APIs. Contributed to a License Generation Application and an HR Employee Management System, supported debugging, testing, and collaborative development.",
  },
  {
    role: "Web & Mobile Developer",
    company: "Atlas Company",
    period: "April 2025 – July 2025",
    type: "Remote",
    description:
      "Developed responsive web application features using React.js and mobile application functionality using Flutter. Collaborated remotely with teammates to resolve implementation issues and contribute to project milestones.",
  },
];

const projects = [
  {
    title: "Position Hierarchy Web Application",
    category: "Full Stack Web Application",
    description:
      "A web-based position hierarchy solution developed as a Perago Systems screening project, focusing on organizational structure and position management.",
    image: "/images/position-hierarchy.png",
    technologies: ["Next.js", "Node.js", "Hono", "Drizzle ORM"],
  },
  {
    title: "DocuMind AI",
    category: "AI-Powered Application",
    description:
      "An AI-powered research document assistant that allows users to upload documents and ask questions using document retrieval and language model capabilities.",
    image: "/images/documind-ai.png",
    technologies: ["Python", "FastAPI", "FAISS", "Gemini API", "Streamlit"],
  },
  {
    title: "HR Management System",
    category: "Business Management System",
    description:
      "A database-driven employee management application designed to support HR operations and employee information management.",
    image: "/images/hr-management.png",
    technologies: ["React.js", "ASP.NET Core", "SQL Server"],
  },
  {
    title: "License Generation Application",
    category: "Business Application",
    description:
      "A web application developed to support license generation workflows, with a React frontend and ASP.NET Core backend.",
    image: "/images/license-generation.png",
    technologies: ["React.js", "ASP.NET Core", "PostgreSQL"],
  },
  {
    title: "University Digital Election Platform",
    category: "E-Voting System",
    description:
      "A digital election management platform for university leadership elections, supporting election administration, voter management, candidate processes, and voting.",
    image: "/images/university-election.png",
    technologies: ["React.js", "Node.js", "PostgreSQL"],
  },
  {
    title: "Ride-Sharing Web Application",
    category: "Full Stack Web Application",
    description:
      "A ride-sharing platform developed with a modern web interface and backend services for managing application data and user interactions.",
    image: "/images/ride-sharing.png",
    technologies: ["React.js", "ASP.NET Core", "PostgreSQL"],
  },
];

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-[#080d18]/95 backdrop-blur-lg">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 lg:px-8">
        <a
          href="#home"
          className="text-xl font-bold tracking-tight text-white"
          onClick={() => setMenuOpen(false)}
        >
          Mahider<span className="text-blue-400">.</span>
        </a>

        <div className="hidden items-center gap-8 md:flex">
          {navigation.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-slate-300 transition hover:text-blue-400"
            >
              {item.label}
            </a>
          ))}
        </div>

        <button
          type="button"
          className="rounded-lg border border-white/10 p-2 text-white md:hidden"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={menuOpen}
        >
          {menuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </nav>

      {menuOpen && (
        <div className="border-t border-white/10 bg-[#080d18] px-5 py-4 md:hidden">
          <div className="flex flex-col gap-4">
            {navigation.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                className="text-sm font-medium text-slate-300 transition hover:text-blue-400"
              >
                {item.label}
              </a>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}

function Hero() {
  return (
    <section
      id="home"
      className="scroll-mt-24 border-b border-white/5 bg-[#080d18]"
    >
      <div className="mx-auto grid min-h-[720px] max-w-7xl items-center gap-14 px-5 pb-20 pt-36 md:grid-cols-[1.2fr_0.8fr] lg:px-8">
        <div>
          <p className="mb-5 text-sm font-semibold uppercase tracking-[0.2em] text-blue-400">
            Full Stack Developer | Digital Solutions & AI
          </p>

          <h1 className="text-4xl font-bold leading-tight tracking-tight text-white sm:text-5xl lg:text-6xl">
            Hello, I'm
            <span className="mt-2 block text-blue-400">
              Mahider Tesfalem Eriku
            </span>
          </h1>

          <h2 className="mt-6 text-xl font-semibold text-slate-200 sm:text-2xl">
            Software Engineer & Full Stack Developer
          </h2>

          <p className="mt-6 max-w-2xl text-base leading-8 text-slate-400">
            I build responsive web applications, backend services, and
            database-driven digital solutions. My experience spans full-stack
            development, mobile applications, and AI-powered document
            processing.
          </p>

          <div className="mt-7 flex items-center gap-2 text-sm text-slate-400">
            <MapPin size={17} className="text-blue-400" />
            Addis Ababa, Ethiopia
          </div>

          <div className="mt-9 flex flex-wrap gap-4">
            <a
              href="#projects"
              className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-6 py-3 font-semibold text-white transition hover:bg-blue-500"
            >
              View Projects
              <ArrowRight size={18} />
            </a>

            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-lg border border-slate-600 px-6 py-3 font-semibold text-slate-200 transition hover:border-blue-400 hover:text-blue-400"
            >
              Contact Me
              <Mail size={18} />
            </a>
          </div>

          <div className="mt-9 flex items-center gap-5">
            <a
              href="https://github.com/mahrut"
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
              className="text-slate-400 transition hover:text-white"
            >
              <GithubIcon size={23} />
            </a>
            <a
              href="https://www.linkedin.com/in/mahider-tesfalem-65884742b"
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
              className="text-slate-400 transition hover:text-blue-400"
            >
              <LinkedinIcon size={23} />
            </a>
            <a
              href={`mailto:${emailAddress}`}
              aria-label="Email"
              className="text-slate-400 transition hover:text-blue-400"
            >
              <Mail size={23} />
            </a>
          </div>
        </div>

        <div className="mx-auto w-full max-w-sm">
          <div className="overflow-hidden rounded-2xl border border-white/10 bg-[#101827] p-4 shadow-xl shadow-black/20">
            <div className="overflow-hidden rounded-xl bg-[#0b1220]">
              <img
                src="/images/profile.jpg"
                alt="Mahider Tesfalem Eriku"
                className="aspect-[4/4.5] w-full object-cover object-center"
              />
            </div>

            <div className="px-2 pb-2 pt-5">
              <h3 className="text-xl font-bold text-white">
                Mahider Tesfalem Eriku
              </h3>
              <p className="mt-1 text-sm text-slate-400">
                Software Engineer
              </p>

              <div className="mt-5 grid grid-cols-3 gap-2">
                {["Web Development", "Mobile Apps", "AI Solutions"].map(
                  (item) => (
                    <div
                      key={item}
                      className="rounded-lg border border-white/10 bg-[#0b1220] px-2 py-3 text-center text-xs font-medium leading-5 text-slate-300"
                    >
                      {item}
                    </div>
                  )
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function About() {
  const highlights = [
    {
      icon: Code2,
      title: "Full Stack Development",
      text: "Frontend and backend application development.",
    },
    {
      icon: Smartphone,
      title: "Mobile Development",
      text: "Cross-platform mobile development with Flutter.",
    },
    {
      icon: BrainCircuit,
      title: "AI Applications",
      text: "Document processing and AI-powered solutions.",
    },
  ];

  return (
    <section id="about" className="scroll-mt-24 bg-[#0b1220] py-24">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <SectionHeading
          eyebrow="About Me"
          title="Background & Professional Profile"
          description="A software engineering graduate focused on building useful, reliable, and practical digital products."
        />

        <div className="grid gap-12 md:grid-cols-[1.15fr_0.85fr]">
          <div>
            <h3 className="text-2xl font-semibold text-white">
              Software Engineer with a practical development mindset
            </h3>

            <p className="mt-6 leading-8 text-slate-400">
              I am a Software Engineering graduate with hands-on experience
              developing web applications, backend services, REST APIs, and
              database-driven systems. I work with technologies including
              React.js, Next.js, Node.js, MongoDB, PostgreSQL, and ASP.NET Core.
            </p>

            <p className="mt-5 leading-8 text-slate-400">
              I also have experience exploring AI-powered application
              development using Python, FastAPI, FAISS, and the Google Gemini
              API. I enjoy learning new technologies, solving technical
              problems, and contributing to software that addresses real
              operational needs.
            </p>

            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              <div className="rounded-xl border border-white/10 bg-[#101827] p-5">
                <GraduationCap className="mb-3 text-blue-400" size={24} />
                <p className="text-sm text-slate-400">Education</p>
                <p className="mt-1 font-semibold text-white">
                  BSc in Software Engineering
                </p>
                <p className="mt-1 text-sm text-slate-400">
                  Debre Markos University
                </p>
              </div>

              <div className="rounded-xl border border-white/10 bg-[#101827] p-5">
                <CheckCircle2 className="mb-3 text-blue-400" size={24} />
                <p className="text-sm text-slate-400">Academic Result</p>
                <p className="mt-1 text-2xl font-bold text-white">
                  3.60 / 4.00
                </p>
                <p className="mt-1 text-sm text-slate-400">CGPA</p>
              </div>
            </div>
          </div>

          <div className="space-y-4">
            {highlights.map((item) => {
              const Icon = item.icon;

              return (
                <div
                  key={item.title}
                  className="flex gap-5 rounded-xl border border-white/10 bg-[#101827] p-5 transition hover:border-blue-500/40"
                >
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-blue-500/10 text-blue-400">
                    <Icon size={24} />
                  </div>
                  <div>
                    <h4 className="font-semibold text-white">{item.title}</h4>
                    <p className="mt-2 text-sm leading-6 text-slate-400">
                      {item.text}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

function Skills() {
  return (
    <section id="skills" className="scroll-mt-24 bg-[#080d18] py-24">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <SectionHeading
          eyebrow="Technical Skills"
          title="Technologies & Tools"
          description="Technologies and tools I use across frontend, backend, mobile, database, and AI application development."
        />

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {skillCategories.map((category) => {
            const Icon = category.icon;

            return (
              <div
                key={category.title}
                className="rounded-xl border border-white/10 bg-[#101827] p-6 transition hover:border-blue-500/40"
              >
                <div className="mb-5 flex items-center gap-3">
                  <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-blue-500/10 text-blue-400">
                    <Icon size={23} />
                  </div>
                  <h3 className="font-semibold text-white">
                    {category.title}
                  </h3>
                </div>

                <div className="flex flex-wrap gap-2">
                  {category.skills.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-md border border-white/10 bg-[#0b1220] px-3 py-2 text-xs font-medium text-slate-300"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function Experience() {
  return (
    <section id="experience" className="scroll-mt-24 bg-[#0b1220] py-24">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <SectionHeading
          eyebrow="Experience"
          title="Professional Experience"
          description="My professional experience and practical contributions across software development roles."
        />

        <div className="relative ml-2 space-y-8 border-l border-slate-700 pl-8">
          {experiences.map((experience) => (
            <div key={`${experience.company}-${experience.role}`} className="relative">
              <div className="absolute -left-[39px] top-1 flex h-5 w-5 items-center justify-center rounded-full border-4 border-[#0b1220] bg-blue-500" />

              <div className="rounded-xl border border-white/10 bg-[#101827] p-6">
                <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-start">
                  <div>
                    <h3 className="text-lg font-semibold text-white">
                      {experience.role}
                    </h3>
                    <p className="mt-1 font-medium text-blue-400">
                      {experience.company}
                    </p>
                  </div>

                  <span className="w-fit rounded-md border border-white/10 px-3 py-1 text-xs text-slate-300">
                    {experience.type}
                  </span>
                </div>

                <div className="mt-4 flex items-center gap-2 text-sm text-slate-500">
                  <CalendarDays size={16} />
                  {experience.period}
                </div>

                <p className="mt-4 text-sm leading-7 text-slate-400">
                  {experience.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Projects() {
  return (
    <section id="projects" className="scroll-mt-24 bg-[#080d18] py-24">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <SectionHeading
          eyebrow="Selected Projects"
          title="Projects & Applications"
          description="A selection of web, mobile, business, and AI-powered applications I have worked on."
        />

        <div className="grid gap-7 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((project) => (
            <article
              key={project.title}
              className="group overflow-hidden rounded-xl border border-white/10 bg-[#101827] transition hover:-translate-y-1 hover:border-blue-500/40"
            >
              <div className="aspect-[16/10] overflow-hidden bg-[#0b1220]">
                <img
                  src={project.image}
                  alt={`${project.title} screenshot`}
                  loading="lazy"
                  className="h-full w-full object-cover object-center transition duration-500 group-hover:scale-[1.03]"
                />
              </div>

              <div className="p-6">
                <p className="text-xs font-semibold uppercase tracking-wider text-blue-400">
                  {project.category}
                </p>

                <h3 className="mt-3 text-xl font-semibold text-white">
                  {project.title}
                </h3>

                <p className="mt-3 min-h-[100px] text-sm leading-7 text-slate-400">
                  {project.description}
                </p>

                <div className="mt-5 flex flex-wrap gap-2">
                  {project.technologies.map((technology) => (
                    <span
                      key={technology}
                      className="rounded-md bg-[#0b1220] px-2.5 py-1.5 text-xs text-slate-300"
                    >
                      {technology}
                    </span>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Contact() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const form = event.currentTarget;
    const formData = new FormData(form);

    const name = String(formData.get("name") || "");
    const senderEmail = String(formData.get("email") || "");
    const subject = String(formData.get("subject") || "");
    const message = String(formData.get("message") || "");

    const mailtoLink =
      `mailto:${emailAddress}` +
      `?subject=${encodeURIComponent(subject)}` +
      `&body=${encodeURIComponent(
        `Name: ${name}\nEmail: ${senderEmail}\n\n${message}`
      )}`;

    setSubmitted(true);
    window.location.href = mailtoLink;
  }

  return (
    <section id="contact" className="scroll-mt-24 bg-[#0b1220] py-24">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <SectionHeading
          eyebrow="Contact"
          title="Get in Touch"
          description="For professional inquiries, collaboration, or questions, you can reach me through the contact details below."
        />

        <div className="grid gap-10 md:grid-cols-[0.8fr_1.2fr]">
          <div>
            <h3 className="text-xl font-semibold text-white">
              Contact Information
            </h3>

            <p className="mt-4 leading-7 text-slate-400">
              Feel free to contact me using email or connect with me through my
              professional profiles.
            </p>

            <div className="mt-8 space-y-6">
              <a
                href={`mailto:${emailAddress}`}
                className="flex items-center gap-4 text-slate-300 transition hover:text-blue-400"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-blue-500/10 text-blue-400">
                  <Mail size={21} />
                </div>
                <div>
                  <p className="text-sm text-slate-500">Email</p>
                  <p className="mt-1 break-all font-medium">
                    {emailAddress}
                  </p>
                </div>
              </a>

              <div className="flex items-center gap-4 text-slate-300">
                <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-blue-500/10 text-blue-400">
                  <MapPin size={21} />
                </div>
                <div>
                  <p className="text-sm text-slate-500">Location</p>
                  <p className="mt-1 font-medium">Addis Ababa, Ethiopia</p>
                </div>
              </div>
            </div>

            <div className="mt-9">
              <p className="mb-4 text-sm font-semibold text-white">
                Professional Profiles
              </p>
              <div className="flex gap-3">
                <a
                  href="https://github.com/mahrut"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="GitHub profile"
                  className="flex h-11 w-11 items-center justify-center rounded-lg border border-white/10 text-slate-300 transition hover:border-blue-400 hover:text-blue-400"
                >
                  <GithubIcon />
                </a>
                <a
                  href="https://www.linkedin.com/in/mahider-tesfalem-65884742b"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="LinkedIn profile"
                  className="flex h-11 w-11 items-center justify-center rounded-lg border border-white/10 text-slate-300 transition hover:border-blue-400 hover:text-blue-400"
                >
                  <LinkedinIcon />
                </a>
              </div>
            </div>
          </div>

          <form
            onSubmit={handleSubmit}
            className="rounded-xl border border-white/10 bg-[#101827] p-6 sm:p-8"
          >
            <h3 className="mb-6 text-xl font-semibold text-white">
              Send a Message
            </h3>

            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="name"
                  className="mb-2 block text-sm font-medium text-slate-300"
                >
                  Your Name
                </label>
                <div className="relative">
                  <User
                    size={17}
                    className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500"
                  />
                  <input
                    id="name"
                    name="name"
                    type="text"
                    required
                    maxLength={100}
                    placeholder="Enter your name"
                    className="w-full rounded-lg border border-white/10 bg-[#0b1220] py-3 pl-10 pr-4 text-sm text-white outline-none transition placeholder:text-slate-600 focus:border-blue-500"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="email"
                  className="mb-2 block text-sm font-medium text-slate-300"
                >
                  Email Address
                </label>
                <div className="relative">
                  <Mail
                    size={17}
                    className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500"
                  />
                  <input
                    id="email"
                    name="email"
                    type="email"
                    required
                    maxLength={150}
                    placeholder="Enter your email"
                    className="w-full rounded-lg border border-white/10 bg-[#0b1220] py-3 pl-10 pr-4 text-sm text-white outline-none transition placeholder:text-slate-600 focus:border-blue-500"
                  />
                </div>
              </div>
            </div>

            <div className="mt-5">
              <label
                htmlFor="subject"
                className="mb-2 block text-sm font-medium text-slate-300"
              >
                Subject
              </label>
              <input
                id="subject"
                name="subject"
                type="text"
                required
                maxLength={150}
                placeholder="Enter the subject"
                className="w-full rounded-lg border border-white/10 bg-[#0b1220] px-4 py-3 text-sm text-white outline-none transition placeholder:text-slate-600 focus:border-blue-500"
              />
            </div>

            <div className="mt-5">
              <label
                htmlFor="message"
                className="mb-2 block text-sm font-medium text-slate-300"
              >
                Message
              </label>
              <div className="relative">
                <MessageSquare
                  size={17}
                  className="absolute left-3 top-4 text-slate-500"
                />
                <textarea
                  id="message"
                  name="message"
                  required
                  minLength={10}
                  maxLength={3000}
                  rows={6}
                  placeholder="Write your message..."
                  className="w-full resize-y rounded-lg border border-white/10 bg-[#0b1220] py-3 pl-10 pr-4 text-sm text-white outline-none transition placeholder:text-slate-600 focus:border-blue-500"
                />
              </div>
            </div>

            <button
              type="submit"
              className="mt-6 inline-flex items-center gap-2 rounded-lg bg-blue-600 px-6 py-3 font-semibold text-white transition hover:bg-blue-500"
            >
              Send Message
              <Send size={17} />
            </button>

            {submitted && (
              <p className="mt-4 text-sm text-slate-400">
                Your email application should open with the message prepared.
                Please send it from there.
              </p>
            )}
          </form>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[#080d18]">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-5 py-8 text-center sm:flex-row sm:text-left lg:px-8">
        <a href="#home" className="text-lg font-bold text-white">
          Mahider<span className="text-blue-400">.</span>
        </a>

        <p className="text-sm text-slate-500">
          © {new Date().getFullYear()} Mahider Tesfalem Eriku. All rights reserved.
        </p>

        <a
          href="#home"
          className="text-sm text-slate-400 transition hover:text-blue-400"
        >
          Back to top ↑
        </a>
      </div>
    </footer>
  );
}

export default function App() {
  return (
    <div className="min-h-screen bg-[#080d18] font-sans text-slate-200">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Skills />
        <Experience />
        <Projects />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowRight,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Menu,
  Phone,
  X,
  Code2,
  Layers3,
  Database,
  ExternalLink,
} from "lucide-react";

const reveal = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-70px" },
  transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] as const },
};

const navItems = [
  ["About", "#about"],
  ["Experience", "#experience"],
  ["Projects", "#projects"],
  ["Skills", "#skills"],
  ["Contact", "#contact"],
] as const;

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [profileFlipped, setProfileFlipped] = useState(false);
  const profileFlipTimeout = useRef<number | null>(null);

  const clearProfileFlipTimeout = () => {
    if (profileFlipTimeout.current !== null) {
      window.clearTimeout(profileFlipTimeout.current);
      profileFlipTimeout.current = null;
    }
  };

  const flipProfileOnScroll = () => {
    clearProfileFlipTimeout();
    setProfileFlipped(true);
    profileFlipTimeout.current = window.setTimeout(() => {
      profileFlipTimeout.current = null;
      setProfileFlipped(false);
    }, 1800);
  };

  return (
    <main className="min-h-screen overflow-hidden bg-[#0b0f12] text-[#f4f7f6]">
      <nav className="fixed inset-x-0 top-0 z-50 border-b border-white/[0.07] bg-[#0b0f12]/80 backdrop-blur-xl">
        <div className="mx-auto flex h-[72px] max-w-6xl items-center justify-between px-5 sm:px-8">
          <a
            href="#"
            className="brand-live-border group flex items-center rounded-xl px-2.5 py-1.5 transition"
            aria-label="Go to top"
          >
            <span className="flex w-max flex-col items-start text-left leading-tight">
              <span className="text-xs font-semibold sm:text-sm">Deepak Sharma</span>
              <span className="mt-1 text-[9px] font-medium text-white sm:text-[10px]">MERN Full Stack Developer</span>
            </span>
          </a>

          <div className="hidden items-center gap-7 md:flex">
            {navItems.map(([label, href]) => (
              <a key={href} href={href} className="nav-link">
                {label}
              </a>
            ))}
          </div>

          <a
            href="#contact"
            className="hidden items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-4 py-2 text-sm transition hover:border-teal-300/40 hover:bg-teal-300/10 md:flex"
          >
            Let&apos;s talk <ArrowRight size={15} />
          </a>

          <div className="ml-auto flex items-center gap-1 md:hidden">
            <a
              href="https://linkedin.com/in/deepak-sharma701509"
              target="_blank"
              rel="noreferrer"
              className="grid h-9 w-9 place-items-center rounded-full border border-white/60 text-zinc-100 transition hover:border-teal-300/60 hover:text-teal-300"
              aria-label="LinkedIn"
            >
              <Linkedin size={18} />
            </a>
            <a
              href="https://github.com/deepusharma701509"
              target="_blank"
              rel="noreferrer"
              className="grid h-9 w-9 place-items-center rounded-full border border-white/60 text-zinc-100 transition hover:border-teal-300/60 hover:text-teal-300"
              aria-label="GitHub"
            >
              <Github size={18} />
            </a>
          </div>
          <button
            type="button"
            className="grid h-9 w-9 place-items-center rounded-full border border-teal-300/30 bg-teal-300/[0.07] text-teal-300 md:hidden"
            onClick={() => setMenuOpen((open) => !open)}
            aria-expanded={menuOpen}
            aria-label="Toggle navigation"
          >
            {menuOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>

        <AnimatePresence>
          {menuOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0, y: -8 }}
              animate={{ height: "auto", opacity: 1, y: 0 }}
              exit={{ height: 0, opacity: 0, y: -8 }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              className="overflow-hidden border-t border-teal-300/10 bg-[#0b0f12]/95 px-4 pb-4 pt-2 backdrop-blur-xl md:hidden"
            >
              <div className="mx-auto flex max-w-6xl flex-col gap-1 rounded-2xl border border-white/[0.08] bg-white/[0.035] p-2 shadow-2xl shadow-teal-950/20">
                <div className="flex items-center justify-between border-b border-white/[0.06] px-2 pb-2">
                  <span className="text-xs font-semibold uppercase tracking-[0.18em] text-zinc-500">Menu</span>
                  <button
                    type="button"
                    onClick={() => setMenuOpen(false)}
                    className="grid h-8 w-8 place-items-center rounded-full border border-white/10 text-zinc-300 transition hover:border-teal-300/40 hover:text-teal-300"
                    aria-label="Close navigation"
                  >
                    <X size={16} />
                  </button>
                </div>
                {navItems.map(([label, href], index) => (
                  <motion.a
                    key={href}
                    href={href}
                    onClick={() => setMenuOpen(false)}
                    initial={{ opacity: 0, x: -12 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.045 }}
                    className="group flex items-center justify-between rounded-xl border border-transparent px-4 py-3 text-sm font-medium text-zinc-200 transition hover:border-teal-300/20 hover:bg-teal-300/[0.08] hover:text-teal-300"
                  >
                    <span className="w-full text-center">{label}</span>
                    <ArrowRight size={15} className="-ml-5 opacity-0 transition group-hover:opacity-100 group-hover:translate-x-1" />
                  </motion.a>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      {/* Hero */}
      <section className="hero-grid relative flex min-h-[620px] items-center px-5 pb-10 pt-24 sm:px-8 md:min-h-[760px] lg:min-h-[720px]">
        <div className="hero-glow" />
        <div className="hero-layout relative mx-auto w-full max-w-6xl items-center text-center md:text-left">
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-teal-300/20 bg-teal-300/[0.07] px-3 py-1.5 text-[10px] font-medium uppercase tracking-[0.16em] text-teal-300 sm:text-xs">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-teal-300 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-teal-300" />
              </span>
              Available for opportunities
            </div>

            <h1 className="mx-auto w-fit text-[clamp(2.4rem,6vw,4rem)] leading-[1.02] tracking-[-0.02em] md:mx-0 md:w-auto">
              <span className="block font-medium text-zinc-500">I build</span>
              <span className="headline-gradient block whitespace-nowrap pb-2 pr-2 font-semibold">digital products.</span>
            </h1>

            <p className="mx-auto mt-7 max-w-xl text-base leading-7 text-zinc-400 sm:text-lg sm:leading-8 lg:mx-0">
              Full Stack Developer with 4+ years of experience turning product ideas into
              <span className="text-zinc-100"> fast, reliable web applications—from polished React/Next.js interfaces to robust Node.js APIs.</span>
            </p>

            <div className="hero-actions mt-8 flex flex-row items-center justify-center gap-3 sm:justify-center lg:justify-start">
              <a href="#projects" className="primary-button compact-button group justify-center sm:justify-start">
                Explore my work
                <ArrowRight size={17} className="transition-transform group-hover:translate-x-1" />
              </a>
              <a href="#contact" className="primary-button compact-button justify-center sm:justify-start">
                Get in touch
              </a>
            </div>

          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.92, rotate: 2 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{ duration: 0.9, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
            className="relative mx-auto w-full max-w-[220px] sm:max-w-[250px] md:max-w-[280px] md:translate-y-6 lg:max-w-[300px]"
            tabIndex={0}
            role="button"
            aria-label="Flip profile card to show technologies"
            viewport={{ amount: 0.6 }}
            onViewportEnter={flipProfileOnScroll}
            onViewportLeave={() => {
              clearProfileFlipTimeout();
              setProfileFlipped(false);
            }}
            onMouseEnter={() => {
              clearProfileFlipTimeout();
              setProfileFlipped(true);
            }}
            onMouseLeave={() => {
              clearProfileFlipTimeout();
              setProfileFlipped(false);
            }}
            onClick={() => {
              if (!window.matchMedia("(hover: hover)").matches) {
                clearProfileFlipTimeout();
                setProfileFlipped((flipped) => !flipped);
              }
            }}
            onKeyDown={(event) => {
              if (event.key === "Enter" || event.key === " ") {
                event.preventDefault();
                clearProfileFlipTimeout();
                setProfileFlipped((flipped) => !flipped);
              }
            }}
          >
            <div className="profile-flip h-[275px] w-full sm:h-[312px] md:h-[350px] lg:h-[375px]">
              <div
                className="profile-flip-inner"
                style={{ transform: profileFlipped ? "rotateY(180deg)" : "rotateY(0deg)" }}
              >
                <div className="profile-animated-border profile-flip-front p-[3px]">
                  <div className="h-full w-full overflow-hidden rounded-[calc(2rem-3px)]">
                    <Image
                      src="/profile-new.jpg"
                      alt="Deepak Sharma"
                      priority
                      width={735}
                      height={1376}
                      sizes="(max-width: 640px) 90vw, 420px"
                      className="h-full w-full object-cover object-[center_18%]"
                    />
                  </div>
                </div>
                <div className="profile-animated-border profile-flip-back">
                  <div className="mx-auto grid h-full w-full max-w-[160px] grid-cols-3 content-center gap-x-3 gap-y-3 rounded-[calc(2rem-2px)] bg-[#0b0f12] p-1.5 sm:max-w-[185px] md:max-w-[205px] lg:max-w-[220px]">
                    {[
                      ["React", "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg"],
                      ["Next.js", "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nextjs/nextjs-original.svg"],
                      ["Node.js", "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg"],
                      ["Express.js", "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/express/express-original.svg"],
                      ["GraphQL", "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/graphql/graphql-plain.svg"],
                      ["PostgreSQL", "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postgresql/postgresql-original.svg"],
                      ["HTML5", "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg"],
                      ["CSS3", "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg"],
                      ["JavaScript", "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg"],
                      ["MongoDB", "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg"],
                      ["Docker", "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/docker/docker-original.svg"],
                      ["Tailwind CSS", "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tailwindcss/tailwindcss-original.svg"],
                      ["Azure", "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/azure/azure-original.svg"],
                      ["Angular", "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/angularjs/angularjs-original.svg"],
                      ["Material UI", "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/materialui/materialui-original.svg"],
                    ].map(([name, logo], index) => (
                      <motion.div
                        key={name}
                        className="grid aspect-square place-items-center rounded-xl border border-teal-300/25 bg-transparent p-1"
                        title={name}
                        animate={{ y: profileFlipped ? [0, -12, 0] : 0 }}
                        transition={{
                          duration: 2.8,
                          repeat: profileFlipped ? Infinity : 0,
                          ease: "easeInOut",
                          delay: index * 0.12,
                        }}
                      >
                        <motion.img
                          src={logo}
                          alt={name}
                          className={`h-7 w-7 object-contain sm:h-8 sm:w-8 lg:h-9 lg:w-9 ${name === "Express.js" ? "brightness-0 invert" : ""}`}
                          animate={{
                            rotate: profileFlipped
                              ? name === "React"
                                ? 360
                                : index % 2 === 0
                                  ? [0, 4, 0, -4, 0]
                                  : [0, -4, 0, 4, 0]
                              : 0,
                            scale: profileFlipped ? [1, 1.05, 1] : 1,
                          }}
                          transition={{
                            duration: name === "React" ? 3.5 : 3.6,
                            repeat: profileFlipped ? Infinity : 0,
                            ease: name === "React" ? "linear" : "easeInOut",
                            delay: index * 0.1,
                          }}
                        />
                      </motion.div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          <div className="hero-full-width">
            <div className="grid grid-cols-3 gap-2 border-t border-white/[0.07] pt-4 sm:gap-3">
              <div className="rounded-lg border border-white/[0.08] bg-white/[0.035] px-1 py-2.5 text-center">
                <strong className="block text-base font-semibold text-white sm:text-lg">4+</strong>
                <p className="mt-0.5 text-[9px] text-white sm:text-[10px]">Years experience</p>
              </div>
              <div className="rounded-lg border border-white/[0.08] bg-white/[0.035] px-1 py-2.5 text-center">
                <strong className="block text-base font-semibold text-white sm:text-lg">20K+</strong>
                <p className="mt-0.5 text-[9px] text-white sm:text-[10px]">Users reached</p>
              </div>
              <div className="rounded-lg border border-white/[0.08] bg-white/[0.035] px-1 py-2.5 text-center">
                <strong className="block text-base font-semibold text-white sm:text-lg">50+</strong>
                <p className="mt-0.5 text-[9px] text-white sm:text-[10px]">REST APIs built</p>
              </div>
            </div>

            <div className="marquee mt-6" aria-label="Core capabilities">
              <div className="marquee-track">
                {[...["React / Next.js", "Angular", "JavaScript", "HTML", "CSS", "Node.js / APIs", "GraphQL", "Multi-Store Handling", "ERP Workflows", "MongoDB", "Docker", "AWS", "EC2", "S3", "Azure"], ...["React / Next.js", "Angular", "JavaScript", "HTML", "CSS", "Node.js / APIs", "GraphQL", "Multi-Store Handling", "ERP Workflows", "MongoDB", "Docker", "AWS", "EC2", "S3", "Azure"]].map((skill, i) => (
                  <span className="marquee-card" key={`${skill}-${i}`}>
                    <span className="marquee-gradient-text">{skill}</span>
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About */}
      <section id="about" className="section-shell">
        <div className="mx-auto max-w-6xl">
          <motion.div {...reveal} className="section-heading">
            <h2>About me</h2>
          </motion.div>
          <div className="grid gap-10 lg:grid-cols-[1.25fr_0.75fr]">
            <motion.p {...reveal} className="text-2xl leading-snug tracking-tight text-zinc-300 sm:text-4xl sm:leading-[1.25]">
              I turn complex problems into{" "}
              <span className="text-white">simple, reliable and human-friendly products.</span>
            </motion.p>
            <motion.div {...reveal} transition={{ ...reveal.transition, delay: 0.12 }} className="space-y-5 text-sm leading-7 text-zinc-400 sm:text-base">
              <p>
                Full Stack Developer with 4+ years of experience building and improving production applications across e-commerce, SaaS and enterprise products.
              </p>
              <p>
                I work across the stack—from React, Next.js and TypeScript interfaces to Node.js APIs, ONDC integrations and data layers—with a focus on maintainable code and measurable results.
              </p>
              <p className="flex items-center gap-2 text-zinc-300">
                <MapPin size={16} className="text-teal-300" /> Bengaluru, India
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Experience */}
      <section id="experience" className="section-shell border-t border-white/[0.06]">
        <div className="mx-auto max-w-6xl">
          <motion.div {...reveal} className="section-heading">
            <h2>Experience</h2>
          </motion.div>
          <div className="space-y-4">
            {[
              {
                role: "Full Stack Developer",
                company: "Zeitgeist Retail Private Limited",
                points: [
                  "Delivered end-to-end frontend experiences for Zepp Store with React.js and TypeScript, and maintained ERP workflows for inventory and orders.",
                  "Handled multi-store operations, including catalog, inventory and order workflows across multiple retail stores.",
                  "Integrated ONDC Buyer App flows, enabling real-time catalog browsing for 20K+ users.",
                  "Built ONDC middleware with Node.js, Express.js and Docker, improving API reliability by ~15%.",
                  "Designed 8+ REST APIs and configured GTM to track key user interactions.",
                  "Applied lazy loading and code splitting to improve page load speed by ~30%.",
                ],
              },
              {
                role: "Software Developer",
                company: "Asti Infotech Private Limited",
                points: [
                  "Contributed to two enterprise SaaS products—IMPRINT and TRAKOM—used by 15+ enterprise clients.",
                  "Built IMPRINT field-force dashboards for real-time performance monitoring and KPI tracking.",
                  "Developed TRAKOM school-safety features for GPS tracking and parent-school communication.",
                  "Built 20+ REST APIs and optimized MongoDB schemas across 8+ modules for real-time data ingestion.",
                  "Reduced UI bugs by ~25% with Redux and reviewed 10+ pull requests each week.",
                ],
              },
            ].map((exp, i) => (
              <motion.article
                key={exp.company}
                {...reveal}
                transition={{ ...reveal.transition, delay: i * 0.08 }}
                className="experience-card"
              >
                <div className="flex-1">
                  <h3 className="text-center text-xl font-semibold sm:text-left sm:text-2xl">{exp.role}</h3>
                  <p className="mt-1 text-center text-sm text-teal-300 sm:text-left">{exp.company}</p>
                  <ul className="mt-5 space-y-2.5 text-sm leading-6 text-zinc-400">
                    {exp.points.map((point) => (
                      <li key={point} className="flex gap-3">
                        <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-zinc-500" />
                        {point}
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* Projects */}
      <section id="projects" className="section-shell border-t border-white/[0.06]">
        <div className="mx-auto max-w-6xl">
          <motion.div {...reveal} className="section-heading">
            <h2>Selected work</h2>
          </motion.div>
          <div className="grid gap-5 md:grid-cols-2">
            {[
              {
                number: "01",
                title: "ONDC Buyer App",
                desc: "Connected an eCommerce platform to ONDC with catalog sync, buyer flows and order lifecycle middleware—built for reliable real-time operations.",
                details: [
                  "Enabled live catalog discovery for 20K+ users.",
                  "Implemented buyer flows and order lifecycle communication.",
                  "Built Node.js/Express middleware and improved API reliability by ~15%.",
                ],
                tags: ["Node.js", "Express", "Docker", "ONDC"],
                icon: Layers3,
                link: "https://epp.zeppstore.in/",
                image: "/ondc.jpg",
              },
              {
                number: "02",
                title: "IMPRINT",
                desc: "Field-force performance SaaS with live KPI dashboards that help teams track activity and performance across the field.",
                details: [
                  "Real-time dashboards for field activity and KPI tracking.",
                  "Redux-driven UI and REST APIs backed by MongoDB.",
                ],
                tags: ["React", "AngularJS", "Redux", "MongoDB"],
                icon: Code2,
                link: "https://imprint.astiinfotech.com/#/login",
                image: "/imprint.jpg",
              },
              {
                number: "03",
                title: "Zepp Store",
                desc: "Closed-market eCommerce experience built with React and TypeScript, paired with ERP tools for inventory and order management.",
                details: [
                  "End-to-end frontend development for a closed-market store.",
                  "Handled multi-store catalog, inventory and order operations.",
                  "Internal ERP workflows for inventory and order management.",
                ],
                tags: ["React.js", "TypeScript", "Node.js"],
                icon: ExternalLink,
                link: "https://bobcard.zeppstore.in/",
                image: "/zepp.jpg",
              },
              {
                number: "04",
                title: "TRAKOM",
                desc: "School safety platform combining GPS tracking and clear communication between parents and schools.",
                details: [
                  "GPS-based student tracking and safety workflows.",
                  "Parent-school communication in one connected platform.",
                ],
                tags: ["React", "Node.js", "Real-time"],
                icon: Database,
                link: "https://reports.zeppstore.in/login",
                image: "/trackom.jpg",
              },
            ].map((project, i) => {
              const Icon = project.icon;
              return (
                <motion.article
                  key={project.title}
                  {...reveal}
                  transition={{ ...reveal.transition, delay: i * 0.07 }}
                  className="project-card group h-full"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="grid h-9 w-9 shrink-0 place-items-center rounded-xl border border-white/[0.08] bg-white/[0.04] text-teal-300 transition duration-200 group-hover:-translate-y-0.5 group-hover:scale-110 group-hover:-rotate-3 group-hover:border-teal-300/30">
                      <Icon size={16} />
                    </div>
                    <div className={`h-16 w-full max-w-[140px] overflow-hidden rounded-[24px] bg-transparent sm:h-20 sm:max-w-[160px] ${project.title === "Zepp Store" || project.title === "TRAKOM" || project.title === "IMPRINT" ? "-translate-x-3" : ""}`}>
                    <Image
                      src={project.image}
                      alt={`${project.title} preview`}
                      width={640}
                      height={360}
                      className="h-full w-full rounded-2xl object-contain p-1.5 transition duration-500 group-hover:scale-105"
                    />
                    </div>
                    <span className="font-mono text-xs text-zinc-600">{project.number}</span>
                  </div>
                  <h3 className="mt-6 text-center text-2xl font-semibold tracking-tight">{project.title}</h3>
                  <p className="mt-3 min-h-[72px] text-sm leading-6 text-zinc-400">{project.desc}</p>
                  <ul className="mt-4 space-y-2 text-sm leading-6 text-zinc-300">
                    {project.details.map((detail) => (
                      <li key={detail} className="flex gap-2.5">
                        <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-teal-300" />
                        <span>{detail}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="mb-6 mt-6 flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                      <span key={tag} className="tag">{tag}</span>
                    ))}
                  </div>
                  {"link" in project && (
                    <a
                      href={project.link}
                      target="_blank"
                      rel="noreferrer"
                      className="secondary-button mt-auto w-full justify-center"
                    >
                      View project <ExternalLink size={15} />
                    </a>
                  )}
                </motion.article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Skills */}
      <section id="skills" className="section-shell border-t border-white/[0.06]">
        <div className="mx-auto max-w-6xl">
          <motion.div {...reveal} className="section-heading">
            <h2>Tech stack</h2>
          </motion.div>
          <div className="grid gap-px overflow-hidden rounded-2xl border border-white/[0.08] bg-white/[0.08] sm:grid-cols-2">
            {[
              ["Frontend", "React.js, Next.js, JavaScript, HTML, CSS, TypeScript, AngularJS, Redux, Tailwind CSS", Code2],
              ["Backend", "Node.js, Express.js, GraphQL, REST APIs, Microservices", Layers3],
              ["Databases", "MongoDB, PostgreSQL, Schema Design, Optimization", Database],
              ["Tools", "Git, Docker, Jira, Postman, Agile, Code Review", ExternalLink],
            ].map(([title, items, Icon], i) => {
              const SkillIcon = Icon as typeof Code2;
              return (
                <motion.div key={String(title)} {...reveal} transition={{ ...reveal.transition, delay: i * 0.05 }} className="skill-cell">
                  <SkillIcon size={20} className="text-teal-300" />
                  <div>
                    <h3 className="text-center font-semibold">{String(title)}</h3>
                    <p className="mt-2 text-sm leading-6 text-zinc-400">{String(items)}</p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="relative px-5 py-5 sm:px-8 sm:py-6">
        <div className="contact-glow" />
        <motion.div {...reveal} className="relative mx-auto max-w-4xl text-center">
          <p className="mb-5 text-xs font-medium uppercase tracking-[0.25em] text-teal-300">Have a project in mind?</p>
          <h2 className="text-[clamp(2.8rem,8vw,5.5rem)] leading-[0.95] tracking-[-0.055em]">
            Let&apos;s build something <span className="headline-gradient">great.</span>
          </h2>
          <p className="mx-auto mt-6 max-w-xl text-sm leading-7 text-zinc-400 sm:text-base">
            I’m open to full-time roles, freelance projects and collaborations where thoughtful engineering can make a real difference.
          </p>
          <div className="contact-actions mt-8 flex flex-row items-center justify-center gap-3 sm:flex-row">
            <a href="mailto:deepusharma701509@gmail.com" className="primary-button compact-button justify-center">
              <Mail size={17} /> Email me
            </a>
            <a href="tel:+917337802560" className="secondary-button compact-button justify-center">
              <Phone size={17} /> Call me
            </a>
          </div>
          <div className="mt-10 hidden justify-center gap-3 sm:flex">
            <a href="https://linkedin.com/in/deepak-sharma701509" target="_blank" rel="noreferrer" className="social-button" aria-label="LinkedIn">
              <Linkedin size={18} />
            </a>
            <a href="https://github.com/deepusharma701509" target="_blank" rel="noreferrer" className="social-button" aria-label="GitHub">
              <Github size={18} />
            </a>
          </div>
        </motion.div>
      </section>

      <footer className="border-t border-white/[0.07] px-5 py-6 text-center text-xs text-zinc-600">
        © 2027 Deepak Sharma. Designed & built with care.
      </footer>
    </main>
  );
}

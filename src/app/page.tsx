import Link from 'next/link';
import { ArrowRight, Download } from 'lucide-react';
import SiteHeader from '@/components/SiteHeader';
import SiteFooter from '@/components/SiteFooter';
import Reveal from '@/components/Reveal';
import CustomCursor from '@/components/CustomCursor';
import SectionLabel from '@/components/SectionLabel';
import HeroSection from '@/components/HeroSection';
import ProcessSection from '@/components/ProcessSection';
import TestimonialsCarousel from '@/components/TestimonialsCarousel';
import FAQ from '@/components/FAQ';
import ContactHeading from '@/components/ContactHeading';
import ProjectCard from '@/components/ProjectCard';
import { projects } from '@/data/projects';
import { SITE_EMAIL } from '@/lib/site';

const experiences = [
  {
    period: '2023—Present',
    title: 'IT Support Specialist',
    type: 'Freelance',
    desc: 'Providing remote IT support, troubleshooting systems, network setup and maintenance.',
  },
  {
    period: '2022—2023',
    title: 'Web Developer',
    type: 'Intern',
    desc: 'Worked on web development projects, building responsive and user-focused websites.',
  },
  {
    period: '2021—2022',
    title: 'Learning & Exploring',
    type: null,
    desc: 'Focused on new technologies, problem solving and personal projects.',
  },
];

const skills = [
  'HTML',
  'CSS',
  'JavaScript',
  'PHP',
  'MySQL',
  'WordPress',
  'Linux',
  'Networking',
  'IT Support',
  'Git',
];

export default function Home() {
  return (
    <div className="bg-background text-foreground min-h-screen font-sans selection:bg-neutral-900 selection:text-white">
      <SiteHeader />

      <main className="max-w-6xl mx-auto px-6 md:px-10">
        {/* HERO */}
        <HeroSection />

        {/* 01 / ABOUT */}
        <section id="about" className="py-24 md:py-36 border-t border-neutral-200/60">
          <Reveal>
            <SectionLabel num="01" title="About" />
            <div className="grid md:grid-cols-12 gap-y-12 gap-x-16">
              <div className="md:col-span-8">
                <Reveal line>
                  <h2 className="display text-[clamp(2rem,5.5vw,4rem)] text-neutral-900">
                    I create digital experiences that combine design, technology and simplicity.
                  </h2>
                </Reveal>
                <p className="text-neutral-600 text-sm md:text-base leading-relaxed max-w-xl mt-10">
                  I&apos;m an IT Support Specialist and Web Developer with a passion for solving
                  problems and building reliable, efficient and user-friendly solutions. I enjoy
                  working with technologies that help businesses grow and processes run smoothly.
                </p>
                <a
                  href="#"
                  className="group u-link inline-flex items-center gap-2 mt-8 text-sm font-medium text-neutral-900 hover:text-emerald-700 transition-colors"
                >
                  Download CV
                  <Download className="w-4 h-4 transition-transform duration-200 group-hover:translate-y-0.5" />
                </a>
              </div>
              <div className="md:col-span-4 md:border-l md:border-neutral-200/80 md:pl-10">
                <div className="space-y-8">
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-neutral-500 mb-1.5">
                      Based in
                    </p>
                    <p className="text-sm font-medium text-neutral-900">Kathmandu, Nepal</p>
                  </div>
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-neutral-500 mb-1.5">
                      Email
                    </p>
                    <a
                      href={`mailto:${SITE_EMAIL}`}
                      className="u-link text-sm font-medium text-neutral-900 hover:text-emerald-700 transition-colors"
                    >
                      {SITE_EMAIL}
                    </a>
                  </div>
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-neutral-500 mb-1.5">
                      Availability
                    </p>
                    <p className="text-sm font-medium text-emerald-700">Open to work</p>
                  </div>
                </div>
                <div className="mt-12">
                  <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-neutral-500 mb-4">
                    Toolbox
                  </p>
                  <ul className="space-y-2.5">
                    {skills.map((skill) => (
                      <li
                        key={skill}
                        className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-wider text-neutral-600"
                      >
                        <span className="w-1 h-1 rounded-full bg-neutral-300" aria-hidden="true" />
                        {skill}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </Reveal>
        </section>

        {/* 02 / SELECTED WORKS — Swiss / International Typographic Style */}
        <section id="work" className="py-24 md:py-36 border-t border-neutral-200/60">
          <Reveal>
            <SectionLabel num="02" title="Selected Works" />
          </Reveal>
          {/* Catalogue index line — mono metadata on a hairline rule */}
          <Reveal delay={60}>
            <div className="flex items-baseline justify-between gap-6 mt-8 md:mt-10 pb-4 border-b border-neutral-200/80">
              <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-neutral-500">
                Selected Work / 2026
              </span>
              <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-neutral-400">
                {String(projects.length).padStart(2, '0')} Projects — Kathmandu, Nepal
              </span>
            </div>
          </Reveal>
          {/* Swiss editorial grid — two precise columns read left → right:
              01 + 02 share a row, 03 + 04 the next. A subtle stagger and thin
              rules carry the rhythm; nothing decorative. */}
          <div className="mt-8 md:mt-10 md:space-y-24">
            {Array.from({ length: Math.ceil(projects.length / 2) }, (_, p) => {
              const pair = projects.slice(p * 2, p * 2 + 2);
              const total = projects.length;
              return (
                <div key={p}>
                  <div className="md:grid md:grid-cols-12 md:gap-x-10">
                    {pair.map((project, j) => {
                      const i = p * 2 + j;
                      const num = String(i + 1).padStart(2, '0');
                      const marginCls =
                        i === 0
                          ? 'mt-0'
                          : j === 1
                            ? 'mt-12 md:mt-20'
                            : 'mt-12 md:mt-0';
                      return (
                        <div
                          key={project.title}
                          className={`min-w-0 ${marginCls} ${j === 0 ? 'md:col-start-1 md:col-span-6' : 'md:col-start-7 md:col-span-6'}`}
                        >
                          <Reveal delay={i * 60}>
                            <ProjectCard project={project} num={num} total={total} />
                          </Reveal>
                        </div>
                      );
                    })}
                  </div>
                  {p < Math.ceil(projects.length / 2) - 1 && (
                    <div className="hidden md:block h-px bg-neutral-200 mt-12" aria-hidden="true" />
                  )}
                </div>
              );
            })}
          </div>
        </section>

        {/* 03 / EXPERIENCE — Swiss editorial index: number / date / title columns,
            typography and alignment only. No timeline, dots, cards or shadows. */}
        <section id="experience" className="py-24 md:py-36 border-t border-neutral-200/60">
          <Reveal>
            <SectionLabel num="03" title="Experience" />
          </Reveal>
          <Reveal delay={60}>
            <div className="mt-6 h-px bg-neutral-200/60" aria-hidden="true" />
          </Reveal>
          <div className="mt-16 md:mt-20 space-y-14 md:space-y-16">
            {experiences.map((exp, i) => (
              <Reveal key={exp.title} delay={i * 80} className="reveal-soft">
                <div className="grid md:grid-cols-12 gap-x-8 gap-y-2.5 md:gap-y-1.5">
                  <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-neutral-400 md:col-span-2 pt-0.5">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-neutral-400 md:col-span-3 pt-0.5">
                    {exp.period}
                  </span>
                  <div className="md:col-span-7">
                    <h3 className="uppercase text-lg md:text-[17px] font-medium tracking-tight text-neutral-900">
                      {exp.title}
                    </h3>
                    {exp.type ? (
                      <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-neutral-500 mt-2">
                        {exp.type}
                      </p>
                    ) : null}
                    <p className="text-sm text-neutral-500 leading-relaxed mt-4 max-w-[27rem]">
                      {exp.desc}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </section>

        {/* 05 / PROCESS */}
        <ProcessSection />

        {/* 06 / TESTIMONIALS */}
        <TestimonialsCarousel />

        {/* 07 / FAQ */}
        <FAQ />

        {/* 08 / CONTACT — teaser; the full inquiry form lives on /contact */}
        <section id="contact" className="py-28 md:py-44 border-t border-neutral-200/60 @container">
          <Reveal>
            <SectionLabel num="08" title="Contact" />
          </Reveal>
          <Reveal line delay={80}>
            <ContactHeading />
          </Reveal>
          <Reveal delay={120}>
            <div className="mt-14">
              <Link
                href="/contact"
                className="group u-link inline-flex items-center gap-3 text-lg md:text-2xl font-medium tracking-tight text-neutral-900 hover:text-emerald-700 transition-colors"
              >
                Send an inquiry
                <ArrowRight className="w-5 h-5 transition-transform duration-200 group-hover:translate-x-1" />
              </Link>
            </div>
            <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-neutral-500 mt-16">
              Available for freelance &amp; full-time — 2026
            </p>
          </Reveal>
        </section>
      </main>

      <SiteFooter />

      <CustomCursor />
    </div>
  );
}

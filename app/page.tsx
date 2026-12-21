import type { ReactNode } from "react";
import NextLink from "next/link";
import StippleHalo from "./stipple-halo";

// Fill these in with your real URLs.
const links = {
  aaai: "https://sites.google.com/view/social-sims-with-llms/social-sim27",
  sjsuResearch: "https://docs.google.com/presentation/d/1fYQQk9JOVHWzBMQfW5EaZUr_rDzXeXQi1t3g67XuRus/edit?usp=sharing",
  fireproof: "https://devpost.com/software/fire-proof",
  perch: "https://devpost.com/software/perch-eq5sim",
  email: "mailto:jlc.timbol@gmail.com",
  linkedin: "https://www.linkedin.com/in/jaytimbol/",
  github: "https://github.com/jctimbol",
  misc: "/misc",
};

function Link({ href, children }: { href: string; children: ReactNode }) {
  // Pages on this site use client-side navigation.
  if (href.startsWith("/")) {
    return <NextLink href={href}>{children}</NextLink>;
  }
  const external = href.startsWith("http");
  return (
    <a
      href={href}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
    >
      {children}
    </a>
  );
}

function Award() {
  return (
    <span className="award" role="img" aria-label="winner" title="Winner">
      ♛
    </span>
  );
}

export default function Home() {
  return (
    <main className="page">
      <StippleHalo />
      <header>
        <h1>Hi, I’m Jay!</h1>
        <p className="intro">
          I’m an undergraduate software engineering major @ SJSU interested in
          AI/ML and impactful tech :)
        </p>
      </header>

      <section aria-labelledby="experience">
        <h2 id="experience">Experience</h2>
        <ul>
          <li>Incoming AI Software Engineer Intern @ IBM, Jan. 2027</li>
          <li>AI/ML Fellow @ Cornell Tech, May 2026 — Present</li>
          <li>
            Software Engineer Intern @ Develop for Good, May 2026 — Aug. 2026
          </li>
          <li>
            Software Engineer Intern @ Sports Media Inc., Oct. 2025 — Apr. 2026
          </li>
        </ul>
      </section>

      <section aria-labelledby="research">
        <h2 id="research">Research</h2>
        <ul>
          <li>
            Machine Learning Researcher @ Algoverse AI Research, May 2026 —
            Present
            <ul>
              <li>
                <Link href={links.aaai}>
                  Accepted into AAAI-27 Workshop on Social Simulation with
                  LLMs: From Proxies to Populations
                </Link>
              </li>
            </ul>
          </li>
          <li>
            Undergraduate Research Assistant @ SJSU CS Systems Group, Sep. 2025
            — May 2026
            <ul>
              <li>
                <Link href={links.sjsuResearch}>
                  Presented at SJSU Celebration of Research 2026
                </Link>
              </li>
            </ul>
          </li>
        </ul>
      </section>

      <section aria-labelledby="projects">
        <h2 id="projects">Projects</h2>
        <ul>
          <li>
            <Link href={links.fireproof}>FireProof</Link>{" "}
            <Award /> — Mobile wildfire response project @ Hack for Humanity
            2026
          </li>
          <li>
            <Link href={links.perch}>Perch</Link>{" "}
            <Award /> — AI edtech project @ CruzHacks 2026
          </li>
        </ul>
      </section>

      <section aria-labelledby="contact">
        <h2 id="contact">Contact</h2>
        <ul>
          <li>
            <Link href={links.email}>Email</Link>
          </li>
          <li>
            <Link href={links.linkedin}>LinkedIn</Link>
          </li>
          <li>
            <Link href={links.github}>GitHub</Link>
          </li>
        </ul>
      </section>

      <section>
        <h2>
          <Link href={links.misc}>Miscellaneous</Link>
        </h2>
      </section>
    </main>
  );
}

import {
  Brain,
  Code2,
  Cpu,
  Download,
  Github,
  Globe,
  GraduationCap,
  Linkedin,
  Mail,
  MapPin,
  Phone,
  Rocket,
} from "lucide-react";
import CommandPalette from "./components/CommandPalette";
import CopyEmail from "./components/CopyEmail";
import Hero from "./components/Hero";
import {
  Counter,
  Reveal,
  SectionHeading,
  Stagger,
  StaggerItem,
} from "./components/Motion";
import Navbar from "./components/Navbar";
import Projects from "./components/Projects";
import Timeline from "./components/Timeline";
import {
  certificates,
  community,
  competencies,
  education,
  eventsOrganized,
  leadership,
  marquee,
  profile,
  projects,
  skillGroups,
} from "./data";

const skillIcons = { code: Code2, brain: Brain, globe: Globe, cpu: Cpu };

const languages = skillGroups.find((group) => group.title === "Languages");

const stats = [
  { value: projects.length, suffix: "", label: "Projects on GitHub" },
  { value: eventsOrganized, suffix: "+", label: "Events Organized" },
  { value: leadership.length, suffix: "", label: "Leadership Roles" },
  { value: languages?.items.length ?? 0, suffix: "", label: "Languages" },
];

export default function Home() {
  return (
    <main>
      <div className="background-effects" aria-hidden="true">
        <div className="grid-overlay" />
        <div className="glow glow-one" />
        <div className="glow glow-two" />
        <div className="glow glow-three" />
      </div>

      <Navbar />
      <CommandPalette />

      <Hero />

      {/* TECH MARQUEE */}
      <div className="marquee" aria-hidden="true">
        <div className="marquee-track">
          {[...marquee, ...marquee].map((item, index) => (
            <span key={index}>
              {item}
              <i>✦</i>
            </span>
          ))}
        </div>
      </div>

      {/* ABOUT */}
      <section id="about" className="section">
        <SectionHeading label="01 — ABOUT ME">
          Turning curiosity into <span>impact.</span>
        </SectionHeading>

        <div className="about-grid">
          <Reveal className="about-main-wrap">
            <div className="about-main glass-card">
            <p>
              I am a Computer Science &amp; Engineering undergraduate at North
              South University. I like taking an idea all the way to something
              people can use, whether that is a machine-learning model, an LLM
              chatbot or a booking platform with real users.
            </p>

            <p>
              Outside the code, I organize national tech events, robotics and
              drone workshops as Vice President of the NSU Computer &amp;
              Engineering Club, and I have worked in event management, academic
              content creation and social media moderation.
            </p>

            <div className="stats">
              {stats.map((stat) => (
                <div key={stat.label}>
                  <strong>
                    <Counter to={stat.value} suffix={stat.suffix} />
                  </strong>
                  <span>{stat.label}</span>
                </div>
              ))}
            </div>
            </div>
          </Reveal>

          <Stagger className="about-side">
            {[
              {
                icon: GraduationCap,
                title: "Education",
                text: "B.Sc. CSE, North South University",
              },
              {
                icon: Brain,
                title: "Technical Focus",
                text: "AI / ML, LLMs & full-stack web",
              },
              {
                icon: Rocket,
                title: "Leadership",
                text: "Vice President, NSU Computer & Engineering Club",
              },
            ].map((card) => (
              <StaggerItem key={card.title}>
                <div className="mini-card glass-card">
                  <span className="mini-icon">
                    <card.icon size={22} />
                  </span>
                  <div>
                    <strong>{card.title}</strong>
                    <p>{card.text}</p>
                  </div>
                </div>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      {/* PROJECTS */}
      <section id="projects" className="section">
        <SectionHeading label="02 — PROJECTS">
          Things I&apos;ve <span>built.</span>
        </SectionHeading>
        <Projects />
      </section>

      {/* SKILLS */}
      <section id="skills" className="section">
        <SectionHeading label="03 — SKILLS">
          Tools I use to <span>build.</span>
        </SectionHeading>

        <Stagger className="skills-grid">
          {skillGroups.map((group) => {
            const Icon = skillIcons[group.icon];
            return (
              <StaggerItem key={group.title}>
                <div className="glass-card skill-card">
                  <p className="card-label">
                    <Icon size={14} /> {group.title.toUpperCase()}
                  </p>
                  <ul className="chip-list">
                    {group.items.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
              </StaggerItem>
            );
          })}

          <StaggerItem>
            <div className="glass-card skill-card">
              <p className="card-label">NETWORKING CERTIFICATIONS</p>
              {certificates.map((certificate, index) => (
                <div className="certificate" key={certificate.title}>
                  <span>{String(index + 1).padStart(2, "0")}</span>
                  <div>
                    <h3>{certificate.title}</h3>
                    <p>{certificate.issuer}</p>
                  </div>
                </div>
              ))}
            </div>
          </StaggerItem>

          <StaggerItem>
            <div className="glass-card skill-card">
              <p className="card-label">CORE COMPETENCIES</p>
              <ul className="chip-list">
                {competencies.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          </StaggerItem>
        </Stagger>
      </section>

      {/* EXPERIENCE */}
      <section id="experience" className="section">
        <SectionHeading label="04 — EXPERIENCE">
          Where I&apos;ve <span>worked.</span>
        </SectionHeading>
        <Timeline />
      </section>

      {/* LEADERSHIP */}
      <section id="leadership" className="section">
        <SectionHeading label="05 — LEADERSHIP">
          Leading, organizing &amp; <span>creating.</span>
        </SectionHeading>

        <Stagger className="leadership-grid">
          {leadership.map((item, index) => (
            <StaggerItem key={`${item.role}-${item.organization}`}>
              <article className="leadership-card glass-card">
                <div className="leadership-top">
                  <span className="period">{item.period}</span>
                  <span className="number">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                </div>

                <h3>{item.role}</h3>
                <p className="organization">{item.organization}</p>

                {item.items.length > 0 && (
                  <ul>
                    {item.items.map((event) => (
                      <li key={event}>{event}</li>
                    ))}
                  </ul>
                )}
              </article>
            </StaggerItem>
          ))}
        </Stagger>
      </section>

      {/* COMMUNITY */}
      <section id="community" className="section">
        <SectionHeading label="06 — COMMUNITY">
          Beyond the <span>classroom.</span>
        </SectionHeading>

        <Stagger className="community-grid">
          {community.map((item, index) => (
            <StaggerItem key={item}>
              <div className="community-item glass-card">
                <span>{String(index + 1).padStart(2, "0")}</span>
                <p>{item}</p>
              </div>
            </StaggerItem>
          ))}
        </Stagger>
      </section>

      {/* EDUCATION */}
      <section id="education" className="section">
        <SectionHeading label="07 — EDUCATION">
          My academic <span>journey.</span>
        </SectionHeading>

        <Stagger className="education-grid">
          {education.map((item) => (
            <StaggerItem key={item.degree}>
              <div
                className={`education-card glass-card ${
                  item.featured ? "featured" : ""
                }`}
              >
                <span className="education-year">{item.year}</span>
                <h3>{item.degree}</h3>
                <h4>{item.school}</h4>
                {item.note && <p>{item.note}</p>}
                <strong>{item.result}</strong>
              </div>
            </StaggerItem>
          ))}
        </Stagger>
      </section>

      {/* CONTACT */}
      <section id="contact" className="section contact-section">
        <Reveal className="contact-box">
          <div>
            <p className="section-label">08 — CONTACT</p>

            <h2>
              Let&apos;s build something
              <br />
              <span>meaningful.</span>
            </h2>

            <p className="contact-description">
              Whether it is an AI project, a web app, an event or a new
              opportunity, feel free to reach out.
            </p>

            <a href={profile.cv} download className="download-button">
              <Download size={16} /> Download My CV
            </a>
          </div>

          <div className="contact-details">
            <div className="contact-row">
              <a href={`mailto:${profile.email}`}>
                <span>
                  <Mail size={12} /> EMAIL
                </span>
                {profile.email}
              </a>
              <CopyEmail email={profile.email} />
            </div>

            <a href={`tel:${profile.phone}`}>
              <span>
                <Phone size={12} /> PHONE
              </span>
              {profile.phoneDisplay}
            </a>

            <a href={profile.github} target="_blank" rel="noreferrer">
              <span>
                <Github size={12} /> GITHUB
              </span>
              github.com/{profile.githubHandle} ↗
            </a>

            <a href={profile.linkedin} target="_blank" rel="noreferrer">
              <span>
                <Linkedin size={12} /> LINKEDIN
              </span>
              View LinkedIn Profile ↗
            </a>

            <p>
              <span>
                <MapPin size={12} /> LOCATION
              </span>
              {profile.location}
            </p>
          </div>
        </Reveal>
      </section>

      {/* FOOTER */}
      <footer>
        <div>
          <strong>
            Shefatullah<span>.</span>
          </strong>
          <p>
            © {new Date().getFullYear()} {profile.name}. Built with Next.js
            &amp; Framer Motion.
          </p>
        </div>

        <div className="footer-links">
          <a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub">
            <Github size={18} />
          </a>
          <a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn">
            <Linkedin size={18} />
          </a>
          <a href={`mailto:${profile.email}`} aria-label="Email">
            <Mail size={18} />
          </a>
        </div>
      </footer>
    </main>
  );
}

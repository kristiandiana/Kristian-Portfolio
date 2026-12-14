import { useEffect, useMemo, useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import AboutPhoto from "../assets/cucai.jpg";
import HikingPhoto from "../assets/hiking.JPEG";
import Portrait from "../assets/portrait.jpg";
import ClearCodeImage from "../assets/clearcode.jpg";
import InstructionsImage from "../assets/justtheinstructions.jpg";
import OcularImage from "../assets/ocular.gif";
import TrafficImage from "../assets/trafficlightrl.gif";
import {
  J_PERM_ALGORITHM,
  invertAlgorithm, createSolvedCube,
  applyAlgorithm,
  createScrambledCube,
} from "../lib/rubiksCube.js";
import RubiksCube from "./RubiksCube.jsx";
import "../portfolio.css";

const Motion = motion;

const projects = [
  {
    name: "TrafficLightRL",
    category: "Applied AI · Urban systems",
    image: TrafficImage,
    alt: "TrafficLightRL traffic simulation",
    description:
      "I led a five-person team training traffic signals with reinforcement learning. In simulation, mean idling time fell 26.4% in heavy traffic and the mean CO2 emissions rate fell 5% in light traffic, both compared with fixed-time signals.",
    links: [
      {
        label: "GitHub",
        url: "https://github.com/McMasterAI2024-2025/TrafficLightRL",
      },
      {
        label: "Research paper",
        url: "https://drive.google.com/file/d/19SGuZadoFl0zRNdO8E5Pmin_YlY_-vWb/view?usp=sharing",
      },
    ],
  },
  {
    name: "Just The Instructions",
    category: "Chrome extension · On-device ML",
    image: InstructionsImage,
    alt: "Just The Instructions browser extension",
    description:
      "I built a Chrome extension that detects recipes and tutorials locally with an ONNX model. When you request a summary, a cloud service sends the page content to OpenAI to extract the steps.",
    links: [
      {
        label: "Chrome Web Store",
        url: "https://chromewebstore.google.com/detail/lfoilkbebjommkenfehehofgoiopmenn?utm_source=item-share-cb",
      },
      {
        label: "GitHub",
        url: "https://github.com/kristiandiana/JustTheInstructions",
      },
    ],
    proof: "Google Featured badge",
  },
  {
    name: "Ocular Disease Identifier",
    category: "Machine learning · Team leadership",
    image: OcularImage,
    alt: "Ocular Disease Identifier application",
    description:
      "I scoped this student prototype and coordinated contributors building an app to classify uploaded eye images. The prototype was built for demonstration and has no clinical validation.",
    links: [
      {
        label: "GitHub",
        url: "https://github.com/DSC-McMaster-U/Ocular-Disease-Identifier",
      },
    ],
  },
  {
    name: "Clear Code",
    category: "Developer tools · Hackathon winner",
    image: ClearCodeImage,
    alt: "Clear Code VS Code extension",
    description:
      "A VS Code extension that captures editor activity and AI citation events in a timeline, recognized as Best Quality Education Hack at McMaster's GDG Hackathon.",
    links: [{ label: "Devpost", url: "https://devpost.com/software/clear-code" }],
  },
  {
    name: "SparkSlides",
    category: "Accessibility · Voice interfaces",
    description:
      "I worked on the frontend of a voice-driven Google Slides builder. Our team won the Embracing Quality and Accessibility prize at McMaster in 2024.",
    links: [
      { label: "GitHub", url: "https://github.com/IainMac32/GDSChackathon" },
      { label: "Devpost", url: "https://devpost.com/software/sparkslides" },
    ],
  },
  {
    name: "Second Brain for Students",
    category: "NLP · Retrieval augmented generation",
    description:
      "An NLP-based study assistant that retrieves relevant context from saved documents.",
    links: [
      { label: "GitHub", url: "https://github.com/McMasterAI/Second-Brain" },
    ],
  },
];

const experience = [
  {
    date: "May – Dec 2026",
    role: "Software Engineer Intern",
    organization: "RBC Amplify · Toronto",
    detail: "I built tools that let credit risk analysts investigate mortgage trends in plain language and run calculations against the data. Our project won the Amplify Technical Distinction award among 19 projects. RBC rehired me to continue the work.",
  },
  {
    date: "May – Aug 2025",
    role: "Software Engineer Intern",
    organization: "GCT Maintenance Solutions · Remote",
    detail:
      "I built the first tiered Stripe billing system, including subscription changes and failed payment handling. I also cut dashboard API latency from 2.5 seconds to under 100 milliseconds.",
  },
];

const skillGroups = [
  {
    label: "Languages",
    skills: "Python, TypeScript, JavaScript, Java, SQL",
  },
  {
    label: "Frameworks",
    skills: "React, Next.js, FastAPI, LangGraph, Tailwind CSS",
  },
  {
    label: "Tools",
    skills: "Docker, Git, GCP, OpenShift, Azure",
  },
];

const socialLinks = [
  { label: "GitHub", url: "https://github.com/kristiandiana", mark: "GH" },
  {
    label: "LinkedIn",
    url: "https://www.linkedin.com/in/kristiandiana/",
    mark: "in",
  },
  { label: "Devpost", url: "https://devpost.com/kristian8diana", mark: "D" },
  { label: "Email", url: "mailto:dianak@mcmaster.ca", mark: "@" },
];

const AboutChapter = () => (
  <>
    <div className="chapter-heading">
      <p className="eyebrow">About</p>
      <h1>
        Hi, I’m Kristian.
      </h1>
      <p className="chapter-lede">
        I study Software and Biomedical Engineering at McMaster University. I also solve a 3×3 cube in under 20 seconds.
      </p>
    </div>
    <div className="about-feature">
      <img
        alt="Kristian presenting at CUCAI 2025"
        className="about-feature-image"
        src={AboutPhoto}
      />
      <div className="about-feature-copy">
        <h2>How long should a green light last?</h2>
        <p>
          That question took my team to CUCAI 2025. We trained a traffic signal
          controller in simulation and compared it with fixed timers.
        </p>
        <p>
          My Chrome extension, Just The Instructions, tackles a different kind of wait. It pulls the steps out of long recipe pages.
        </p>
      </div>
    </div>
    <div className="personal-strip">
      <div className="personal-copy">
        <p className="eyebrow">OFF THE KEYBOARD</p>
        <h2>Still chasing the next personal best.</h2>
        <p>
          Former Team Canada acrobatic gymnast, now usually found cubing,
          lifting, hiking, or looking for the next great concert.
        </p>
      </div>
      <img
        alt="A mountain view from one of Kristian's hikes"
        className="personal-image"
        src={HikingPhoto}
      />
      <ul className="personal-stats">
        <li>
          <strong>Sub-20s</strong>
          <span>3×3 cube</span>
        </li>
        <li>
          <strong>225 lb</strong>
          <span>bench PR</span>
        </li>
        <li>
          <strong>8th</strong>
          <span>World Acro 2022</span>
        </li>
      </ul>
    </div>
  </>
);

const ExperienceChapter = () => (
  <>
    <div className="chapter-heading">
      <p className="eyebrow">Experience</p>
      <h1>
        RBC and GCT
      </h1>
      <p className="chapter-lede">
        My internships have taken me from subscription billing to tools for credit risk analysts.
      </p>
    </div>
    <section aria-label="Work experience" className="experience-list">
      {experience.map((role, index) => (
        <article className="experience-item" key={role.organization}>
          <div className="experience-date">
            <span className="timeline-dot" />
            {role.date}
          </div>
          <div className="experience-content">
            <p className="eyebrow">0{index + 1} / EXPERIENCE</p>
            <h2>{role.role}</h2>
            <p className="experience-org">{role.organization}</p>
            <p>{role.detail}</p>
          </div>
        </article>
      ))}
    </section>
    <div className="education-row">
      <div>
        <p className="eyebrow">EDUCATION</p>
        <h2>McMaster University</h2>
        <p>Software and Biomedical Engineering · Hamilton, Ontario</p>
      </div>
      <span className="education-date">Expected April 2028</span>
    </div>
    <div className="skill-ledger">
      <p className="eyebrow">TOOLS OF THE TRADE</p>
      {skillGroups.map((group) => (
        <div className="skill-row" key={group.label}>
          <span>{group.label}</span>
          <p>{group.skills}</p>
        </div>
      ))}
    </div>
  </>
);

const ProjectsChapter = () => (
  <>
    <div className="chapter-heading">
      <p className="eyebrow">Projects</p>
      <h1>
        From an idea
        <br />
        <span>to someone’s hands.</span>
      </h1>
      <p className="chapter-lede">
        A few of the products, experiments, and teams I’ve helped bring to life.
      </p>
    </div>
    <div className="project-list">
      {projects.map((project, index) => (
        <article className="project-item" key={project.name}>
          <div className="project-number">0{index + 1}</div>
          {project.image?.endsWith(".gif") ? (
            <Demo project={project} />
          ) : project.image ? (
            <img
              alt={project.alt}
              className="project-image"
              loading="lazy"
              src={project.image}
            />
          ) : (
            <div aria-hidden="true" className="project-placeholder">
              <span>{project.name.slice(0, 2)}</span>
            </div>
          )}
          <div className="project-copy">
            <p className="eyebrow">{project.category}</p>
            <h2>{project.name}</h2>
            <p>{project.description}</p>
            {project.proof && <p className="project-proof">{project.proof}</p>}
            <div className="project-links">
              {project.links.map((link) => (
                <a
                  href={link.url}
                  key={link.label}
                  rel="noreferrer"
                  target="_blank"
                >
                  {link.label} <span aria-hidden="true">↗</span>
                </a>
              ))}
            </div>
          </div>
        </article>
      ))}
    </div>
  </>
);

const ContactChapter = () => (
  <>
    <div className="chapter-heading contact-heading">
      <p className="eyebrow">Contact</p>
      <h1>
        Let’s talk.
        <br />
        <span>What should we build?</span>
      </h1>
      <p className="chapter-lede">
        If you’re working on something ambitious, I’d love to hear about it.
      </p>
    </div>
    <a className="contact-email" href="mailto:dianak@mcmaster.ca">
      dianak@mcmaster.ca <span aria-hidden="true">↗</span>
    </a>
    <div className="social-grid">
      {socialLinks.map((link) => (
        <a
          className="social-link"
          href={link.url}
          key={link.label}
          rel={link.label === "Email" ? undefined : "noreferrer"}
          target={link.label === "Email" ? undefined : "_blank"}
        >
          <span aria-hidden="true" className="social-mark">
            {link.mark}
          </span>
          <span>{link.label}</span>
          <span aria-hidden="true" className="social-arrow">
            ↗
          </span>
        </a>
      ))}
    </div>
    <a
      className="resume-link"
      href="https://drive.google.com/file/d/1xfxc0VfBNtWeDMIN4HkHA6KJvUiQM4kN/view?usp=sharing"
      rel="noreferrer"
      target="_blank"
    >
      Open my resume <span aria-hidden="true">↗</span>
    </a>
  </>
);

function Demo({project}) {
  const [playing,setPlaying] = useState(false);
  return <button className="demo" onClick={()=>setPlaying(!playing)}>
    {playing && <img className="project-image" src={project.image} alt={project.alt}/>}
    {playing ? "Stop" : "Play"} demo
  </button>
}

const sections = {about: AboutChapter, projects: ProjectsChapter, experience: ExperienceChapter, contact: ContactChapter};
const current = () => Object.hasOwn(sections, location.hash.slice(1)) ? location.hash.slice(1) : "";
const turns = ["R", "U", "F", "R'"];
const scramble = applyAlgorithm(createSolvedCube(), invertAlgorithm(turns));

export default function PortfolioJourney() {
  const [page,setPage] = useState(current);
  const [visited,setVisited] = useState(()=>page ? [page] : []);
  const [motionOn,setMotionOn] = useState(true);
  const reduced = useReducedMotion();
  const animate = motionOn && !reduced;
  const [replay,setReplay] = useState(null);
  const main = useRef(null);
  const count = visited.length;
  const Chapter = sections[page];
  const step = replay ?? count;
  const moves = replay === null ? turns : J_PERM_ALGORITHM;
  const cube = useMemo(()=>applyAlgorithm(replay === null ? scramble : createScrambledCube(), moves.slice(0,step)),[moves,replay,step]);

  useEffect(()=>{
    function navigate(){
      const next = current();
      setPage(next);
      setVisited(old=>next && !old.includes(next) ? [...old,next] : old);
      setReplay(null);
      window.scrollTo(0,0);
      main.current.focus({preventScroll:true});
    }
    window.addEventListener("hashchange",navigate);
    return ()=>window.removeEventListener("hashchange",navigate);
  },[]);
  useEffect(()=>{
    if(replay === null) return;
    const timer = setTimeout(()=>setReplay(!animate || replay === moves.length ? null : replay+1), animate ? 230 : 0);
    return ()=>clearTimeout(timer);
  },[replay,moves,animate]);

  return <div className={page ? "site reading" : "site"}>
    <header>
      <a className="brand" href="#home" aria-label="Kristian Diana home">KD</a>
      <nav>{Object.keys(sections).map(name=>
        <a key={name} href={"#"+name} aria-current={page===name?"page":undefined}>{name}</a>
      )}</nav>
      <button className="motion" disabled={!!reduced} aria-pressed={!!animate}
        onClick={()=>setMotionOn(!motionOn)}>Motion {animate?"on":"off"}</button>
    </header>
    <div className="spread">
      <main tabIndex={-1} ref={main}>
        <Motion.div key={page} initial={animate?{opacity:0,x:-12}:false} animate={{opacity:1,x:0}} transition={{duration:animate?.22:0}}>
          {Chapter ? <Chapter/> : <>
            <div className="bio"><img src={Portrait} alt=""/>Software engineer &amp; speedcuber</div>
            <h1>Kristian<br/>Diana.</h1>
            <p className="pitch">I build software for everyday problems, from finding the steps in a recipe to cutting wait times at traffic lights.</p>
            <a className="primary" href="#projects">View projects <span>&#8599;</span></a>
            <a className="email" href="#contact">Get in touch</a>
          </>}
        </Motion.div>
      </main>
      <aside>
        <RubiksCube cube={cube} progress={count} step={step} move={animate?moves[step-1]:null}/>
        <p id="cube-rotate-hint">Drag or use arrow keys to rotate</p>
        <div className="progress" aria-live="polite">
          {turns.map((turn,i)=><i key={i} className={i<count?"done":""}/>)}
          {count===4 ? "Solved!" : count+" / 4 sections visited"}
        </div>
        {count===4 && animate && <button onClick={()=>setReplay(replay===null?0:null)}>{replay===null?"Watch the J-perm":"Skip J-perm"}</button>}
      </aside>
    </div>
  </div>
}

import { useEffect, useState } from 'react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

// React Bits components (https://reactbits.dev)
import FaultyTerminal from './components/FaultyTerminal/FaultyTerminal';
import TargetCursor from './components/TargetCursor/TargetCursor';
import ClickSpark from './components/ClickSpark/ClickSpark';
import AnimatedContent from './components/AnimatedContent/AnimatedContent';
import StarBorder from './components/StarBorder/StarBorder';
import Magnet from './components/Magnet/Magnet';
import LogoLoop from './components/LogoLoop/LogoLoop';
import DecryptedText from './components/DecryptedText/DecryptedText';
import ScrollReveal from './components/ScrollReveal/ScrollReveal';
import ScrollFloat from './components/ScrollFloat/ScrollFloat';
import ScrollVelocity from './components/ScrollVelocity/ScrollVelocity';
import CountUp from './components/CountUp/CountUp';
import RotatingText from './components/RotatingText/RotatingText';
import ShinyText from './components/ShinyText/ShinyText';
import SplitText from './components/SplitText/SplitText';
import ProfileCard from './components/ProfileCard/ProfileCard';
import SpotlightCard from './components/SpotlightCard/SpotlightCard';
import Dock from './components/Dock/Dock';
import DotGrid from './components/DotGrid/DotGrid';

import photo from './assets/me.jpg';
import {
  profile,
  stats,
  projects,
  skillGroups,
  marquee,
  achievements,
  certificates,
  education,
  activities
} from './data';
import {
  HomeIcon,
  UserIcon,
  CodeIcon,
  ShieldIcon,
  TrophyIcon,
  MailIcon,
  LinkedinIcon,
  GithubIcon,
  ArrowIcon,
  DownloadIcon,
  PinIcon
} from './icons';

// Résumé lives in public/. Hidden in the single-file preview build (VITE_NO_RESUME=1).
const RESUME_URL = import.meta.env.VITE_NO_RESUME ? null : './Santhosh_Krishnan_Resume.pdf';

const SECTIONS = ['home', 'about', 'projects', 'skills', 'achievements', 'contact'];

const scrollTo = id => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });

function useActiveSection() {
  const [active, setActive] = useState('home');
  useEffect(() => {
    const observer = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { rootMargin: '-45% 0px -50% 0px' }
    );
    SECTIONS.forEach(id => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);
  return active;
}

const useFinePointer = () => {
  const [fine, setFine] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia('(pointer: fine) and (min-width: 900px)');
    const update = () => setFine(mq.matches);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);
  return fine;
};

function SectionHeading({ index, kicker, title }) {
  return (
    <header className="section-head">
      <div className="section-kicker mono">
        <span>{index}</span>
        <span className="rule" />
        <DecryptedText text={kicker} animateOn="view" sequential speed={40} revealDirection="start" />
      </div>
      <ScrollFloat
        containerClassName="section-title"
        textClassName="section-title-text"
        animationDuration={1}
        ease="back.out(1.7)"
        scrollStart="top bottom"
        scrollEnd="bottom bottom-=30%"
        stagger={0.03}
      >
        {title}
      </ScrollFloat>
    </header>
  );
}

function Hero() {
  return (
    <section id="home" className="hero">
      <div className="hero-bg" aria-hidden="true">
        <FaultyTerminal
          scale={1.6}
          gridMul={[2, 1]}
          digitSize={1.3}
          timeScale={0.4}
          scanlineIntensity={0.35}
          glitchAmount={1}
          flickerAmount={1}
          noiseAmp={1}
          curvature={0.15}
          tint="#ffffff"
          mouseReact
          mouseStrength={0.3}
          pageLoadAnimation
          brightness={0.55}
          glyphs="characters"
          vignette={0.35}
        />
      </div>
      <div className="hero-fade" aria-hidden="true" />

      <div className="hero-inner container">
        <div className="hero-copy">
          <div className="hero-tag mono">
            <span className="blink-dot" />
            <ShinyText text="> whoami — cybersecurity · python · automation" speed={3} color="#8a8a8a" shineColor="#ffffff" />
          </div>

          <h1 className="hero-name">
            <DecryptedText
              text={profile.firstName}
              animateOn="view"
              sequential
              speed={55}
              revealDirection="start"
              characters="01<>/\{}[]#$%&*ABCDEFGHIJKLMNOPQRSTUVWXYZ"
              encryptedClassName="encrypted"
              className="cursor-target"
            />
            <br />
            <span className="outline">
              <DecryptedText
                text={profile.lastName}
                animateOn="view"
                sequential
                speed={55}
                revealDirection="start"
                characters="01<>/\{}[]#$%&*ABCDEFGHIJKLMNOPQRSTUVWXYZ"
                encryptedClassName="encrypted"
              />
            </span>
          </h1>

          <div className="hero-role">
            <span className="muted">Aspiring</span>
            <RotatingText
              texts={profile.rotating}
              mainClassName="rotating-pill"
              staggerFrom="last"
              initial={{ y: '100%' }}
              animate={{ y: 0 }}
              exit={{ y: '-120%' }}
              staggerDuration={0.02}
              splitLevelClassName="rotating-split"
              transition={{ type: 'spring', damping: 30, stiffness: 400 }}
              rotationInterval={2400}
            />
          </div>

          <p className="hero-sub">
            CSE student at SNS College of Technology, building security demos, AI workflows and automation —
            and learning to break things so I can protect them.
          </p>

          <div className="hero-actions">
            <StarBorder
              as="button"
              className="cursor-target"
              color="#ffffff"
              duration={5}
              radius={999}
              onClick={() => scrollTo('projects')}
            >
              <span className="btn-inner">
                View projects <ArrowIcon size={16} />
              </span>
            </StarBorder>
            {RESUME_URL ? (
              <Magnet padding={60} magnetStrength={3}>
                <a className="btn-ghost cursor-target" href={RESUME_URL} download="Santhosh_Krishnan_Resume.pdf">
                  <DownloadIcon size={16} /> Résumé
                </a>
              </Magnet>
            ) : (
              <Magnet padding={60} magnetStrength={3}>
                <a className="btn-ghost cursor-target" href={profile.github} target="_blank" rel="noreferrer">
                  <GithubIcon size={16} /> GitHub
                </a>
              </Magnet>
            )}
          </div>

          <div className="hero-meta mono">
            <span>
              <PinIcon size={14} /> {profile.location}
            </span>
            <a className="cursor-target" href={`mailto:${profile.email}`}>
              <MailIcon size={14} /> {profile.email}
            </a>
          </div>
        </div>

        <div className="hero-card">
          <ProfileCard
            avatarUrl={photo}
            name={profile.fullName}
            title="Cybersecurity · CSE '28"
            handle={profile.handle}
            status="Open to opportunities"
            statusColor="#ffffff"
            contactText="Contact"
            onContactClick={() => scrollTo('contact')}
            theme="dark"
            holo={0.35}
            glare={0.6}
            enableTilt
            enableMobileTilt={false}
            radius={18}
          />
        </div>
      </div>

      <button className="scroll-cue mono cursor-target" onClick={() => scrollTo('about')} aria-label="Scroll to about">
        <span>scroll</span>
        <span className="scroll-line" />
      </button>
    </section>
  );
}

function About() {
  return (
    <section id="about" className="section container">
      <SectionHeading index="01" kicker="ABOUT_ME" title="ABOUT" />
      <div className="about-grid">
        <ScrollReveal
          baseOpacity={0.08}
          enableBlur
          baseRotation={2}
          blurStrength={6}
          containerClassName="about-reveal"
          textClassName="about-reveal-text"
        >
          {profile.about}
        </ScrollReveal>

        <div className="stats">
          {stats.map((s, i) => (
            <AnimatedContent key={s.label} distance={60} delay={i * 0.08} duration={0.9} blur={8}>
              <SpotlightCard className="stat cursor-target" spotlightColor="#ffffff" intensity={0.12}>
                <div className="stat-value">
                  <CountUp to={s.value} duration={2} suffix={s.suffix} />
                </div>
                <div className="stat-label mono">{s.label}</div>
              </SpotlightCard>
            </AnimatedContent>
          ))}
        </div>
      </div>

      <div className="edu">
        <div className="sub-head mono">// education</div>
        <div className="timeline">
          {education.map((e, i) => (
            <AnimatedContent key={e.title} direction="horizontal" distance={80} delay={i * 0.12} blur={6}>
              <div className="tl-item cursor-target">
                <span className="tl-dot" />
                <span className="tl-period mono">{e.period}</span>
                <h3 className="tl-title">{e.title}</h3>
                <p className="tl-place">{e.place}</p>
              </div>
            </AnimatedContent>
          ))}
        </div>
      </div>
    </section>
  );
}

function Projects() {
  return (
    <section id="projects" className="section container">
      <SectionHeading index="02" kicker="SELECTED_WORK" title="PROJECTS" />
      <div className="projects">
        {projects.map((p, i) => (
          <AnimatedContent
            key={p.name}
            className={p.featured ? 'project-wrap featured' : 'project-wrap'}
            distance={90}
            scale={0.96}
            blur={10}
            duration={1}
            delay={p.featured ? 0 : ((i - 1) % 3) * 0.1}
          >
            <SpotlightCard
              className="project cursor-target"
              spotlightColor="#ffffff"
              intensity={0.14}
              spotlightSize={320}
              grain={0.04}
            >
              <div className="project-top mono">
                <span>{String(i + 1).padStart(2, '0')}</span>
                {p.featured && <span className="badge">FEATURED</span>}
              </div>
              <h3 className="project-name">
                <DecryptedText text={p.name} animateOn="inViewHover" speed={35} maxIterations={12} />
              </h3>
              <p className="project-sub">{p.subtitle}</p>
              <p className="project-desc">{p.description}</p>
              <ul className="chips">
                {p.tech.map(t => (
                  <li key={t} className="chip mono">
                    {t}
                  </li>
                ))}
              </ul>
            </SpotlightCard>
          </AnimatedContent>
        ))}
      </div>
    </section>
  );
}

// Stable references: LogoLoop re-measures whenever `logos` changes identity.
const PILLS = marquee.map(m => ({ node: <span className="loop-pill mono">{m}</span>, title: m }));
const PILLS_REVERSED = [...PILLS].reverse();

function Skills() {
  return (
    <section id="skills" className="section">
      <div className="container">
        <SectionHeading index="03" kicker="TOOLKIT" title="SKILLS" />
      </div>

      <div className="loops">
        <LogoLoop logos={PILLS} speed={60} direction="left" logoHeight={44} gap={14} fadeOut fadeOutWidth={0.14} scaleOnHover ariaLabel="Skills" />
        <LogoLoop logos={PILLS_REVERSED} speed={45} direction="right" logoHeight={44} gap={14} fadeOut fadeOutWidth={0.14} scaleOnHover ariaLabel="Skills" />
      </div>

      <div className="container skills-grid">
        {skillGroups.map((g, i) => (
          <AnimatedContent key={g.title} distance={70} delay={i * 0.1} blur={8}>
            <SpotlightCard className="skill-card cursor-target" spotlightColor="#ffffff" shape="beam" intensity={0.12}>
              <div className="skill-head">
                <span className="mono skill-index">0{i + 1}</span>
                <h3>{g.title}</h3>
              </div>
              <ul>
                {g.items.map(item => (
                  <li key={item}>
                    <span className="tick">▸</span>
                    {item}
                  </li>
                ))}
              </ul>
            </SpotlightCard>
          </AnimatedContent>
        ))}
      </div>
    </section>
  );
}

function Achievements() {
  return (
    <section id="achievements" className="section container">
      <SectionHeading index="04" kicker="WINS_&_CERTS" title="ACHIEVEMENTS" />

      <div className="ach-grid">
        <div>
          <div className="sub-head mono">// awards</div>
          <div className="ach-list">
            {achievements.map((a, i) => (
              <AnimatedContent key={a.title} distance={60} delay={i * 0.08} blur={6}>
                <div className="ach-item cursor-target">
                  <TrophyIcon size={20} />
                  <div>
                    <h3>{a.title}</h3>
                    <p>{a.detail}</p>
                  </div>
                </div>
              </AnimatedContent>
            ))}
          </div>

          <div className="sub-head mono" style={{ marginTop: '3rem' }}>
            // beyond the classroom
          </div>
          {activities.map((a, i) => (
            <AnimatedContent key={a} distance={40} delay={i * 0.1}>
              <p className="activity">
                <span className="tick">▸</span>
                {a}
              </p>
            </AnimatedContent>
          ))}
        </div>

        <div>
          <div className="sub-head mono">// certifications</div>
          <div className="cert-list">
            {certificates.map((c, i) => (
              <AnimatedContent key={c.name} direction="horizontal" distance={60} delay={i * 0.07} blur={6}>
                <SpotlightCard className="cert cursor-target" spotlightColor="#ffffff" intensity={0.1} spotlightSize={200}>
                  <ShieldIcon size={18} />
                  <div>
                    <h3>{c.name}</h3>
                    <p className="mono">{c.issuer}</p>
                  </div>
                </SpotlightCard>
              </AnimatedContent>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function Contact() {
  const links = [
    { label: 'Email', value: profile.email, href: `mailto:${profile.email}`, icon: <MailIcon />, primary: true },
    { label: 'LinkedIn', value: 'in/santhosh-krishnan-m', href: profile.linkedin, icon: <LinkedinIcon /> },
    { label: 'GitHub', value: profile.handle, href: profile.github, icon: <GithubIcon /> }
  ];
  return (
    <section id="contact" className="section container contact">
      <div className="section-kicker mono center">
        <span>05</span>
        <span className="rule" />
        <DecryptedText text="ESTABLISH_CONNECTION" animateOn="view" sequential speed={40} />
      </div>

      <SplitText
        text="Let's build something secure."
        tag="h2"
        className="contact-title"
        delay={40}
        duration={1}
        splitType="chars"
        effect="rise"
        textAlign="center"
      />

      <p className="contact-sub">
        Open to internships, hackathon teams and security projects. My inbox is always open.
      </p>

      <div className="contact-grid">
        {links.map(l => (
          <Magnet key={l.label} padding={40} magnetStrength={4} wrapperClassName={l.primary ? 'contact-primary' : ''}>
            <a
              className="contact-link cursor-target"
              href={l.href}
              target={l.href.startsWith('http') ? '_blank' : undefined}
              rel="noreferrer"
            >
              <span className="contact-icon">{l.icon}</span>
              <span className="contact-text">
                <span className="mono contact-label">{l.label}</span>
                <span className="contact-value">{l.value}</span>
              </span>
              <ArrowIcon size={16} />
            </a>
          </Magnet>
        ))}
      </div>

      <footer className="footer mono">
        <span>© {new Date().getFullYear()} {profile.fullName}</span>
        <span>Built with React + React Bits</span>
      </footer>
    </section>
  );
}

export default function App() {
  const active = useActiveSection();
  const finePointer = useFinePointer();

  // Recalculate scroll-animation positions once fonts, images and late layout have settled.
  useEffect(() => {
    const refresh = () => ScrollTrigger.refresh();
    const timers = [setTimeout(refresh, 300), setTimeout(refresh, 1500)];
    document.fonts?.ready.then(refresh);
    window.addEventListener('load', refresh);
    const ro = new ResizeObserver(() => refresh());
    ro.observe(document.body);
    return () => {
      timers.forEach(clearTimeout);
      window.removeEventListener('load', refresh);
      ro.disconnect();
    };
  }, []);

  const dockItems = [
    { icon: <HomeIcon />, label: 'Home', id: 'home' },
    { icon: <UserIcon />, label: 'About', id: 'about' },
    { icon: <CodeIcon />, label: 'Projects', id: 'projects' },
    { icon: <ShieldIcon />, label: 'Skills', id: 'skills' },
    { icon: <TrophyIcon />, label: 'Achievements', id: 'achievements' },
    { icon: <MailIcon />, label: 'Contact', id: 'contact' }
  ].map(item => ({ ...item, active: active === item.id, onClick: () => scrollTo(item.id) }));

  return (
    <ClickSpark sparkColor="#ffffff" sparkSize={10} sparkRadius={22} sparkCount={10} duration={450} style={{ height: 'auto' }}>
      {finePointer && <TargetCursor spinDuration={2.5} hideDefaultCursor cursorColor="#ffffff" showLabel={false} />}

      <ScrollProgress />

      <main>
        <div className="page-bg" aria-hidden="true">
          <DotGrid
            dotSize={3.5}
            gap={26}
            baseColor="#262626"
            activeColor="#ffffff"
            proximity={150}
            strength={1.2}
            bounce={0.65}
            tension={0.4}
            returnDuration={0.85}
            shockRadius={340}
            shockStrength={5}
            swell={1.2}
            stretch={0.6}
            glow={0.65}
            fade={0.35}
            opacity={0.85}
            intro={false}
          />
        </div>
        <Hero />
        <div className="velocity">
          <ScrollVelocity
            texts={['Penetration Testing ✦ Threat Analysis ✦ Python ✦', 'Automation ✦ AI Workflows ✦ Security Research ✦']}
            velocity={60}
            className="velocity-text"
            outlineAlternate
            skewWithVelocity={6}
            fadeEdges
          />
        </div>
        <About />
        <Projects />
        <Skills />
        <Achievements />
        <Contact />
      </main>

      <div className="dock-wrap">
        <Dock items={dockItems} panelHeight={64} baseItemSize={46} magnification={66} accentColor="#ffffff" />
      </div>
    </ClickSpark>
  );
}

function ScrollProgress() {
  const [p, setP] = useState(0);
  useEffect(() => {
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setP(max > 0 ? window.scrollY / max : 0);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);
  return <div className="progress" style={{ transform: `scaleX(${p})` }} aria-hidden="true" />;
}

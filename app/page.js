"use client";
import { Avatar, Skills, Work, Timeline, ThemeToggle, LangSwitch, Icon, Marquee } from "./components";
import { Motion, Loader, Split, BigName } from "./motion";
import { hasIcon } from "./icons";
import { useLang } from "./i18n";
import { profile, projects, skills } from "./data";

const serviceIcons = ["WordPress", "Laravel", "Flutter", "Python"];
const years = new Date().getFullYear() - 2022;
const strip = skills.flatMap(([, items]) => items).filter(hasIcon);

export default function Home() {
  const { t } = useLang();
  return (
    <>
      <Loader name={profile.name} />
      <Motion />
      <header className="top">
        <div className="bar-in">
          <a href="#top" className="brand">
            <img
              src={`${process.env.NEXT_PUBLIC_BASE_PATH || ""}/images/logo_brand_dark.webp`}
              alt="Nourhane Bendjeddou"
              className="brand-signature logo-light"
            />
            <img
              src={`${process.env.NEXT_PUBLIC_BASE_PATH || ""}/images/logo_brand.webp`}
              alt="Nourhane Bendjeddou"
              className="brand-signature logo-dark"
            />
          </a>
           <nav>
            <a href="#services">{t.nav[0]}</a>
            <a href="#work">{t.nav[1]}</a>
            <a href="#skills">{t.nav[2]}</a>
            <a href="#journey">{t.nav[3]}</a>
          </nav>
          <div className="actions">
            <LangSwitch />
            <ThemeToggle />
            <a className="btn solid sm" href="#contact">{t.contact}</a>
          </div>
        </div>
      </header>

      <main>
        <section id="top" className="hero">
          <div className="intro">
            <p className="status"><i /> {t.status}</p>
            <Split as="h1" text={t.h1} hero />
            <p className="lead">{t.lead}</p>
            <div className="cta">
              <a className="btn solid" data-magnet href="#work">{t.cta[0]}</a>
              <a className="btn" data-magnet href={`mailto:${profile.email}`}>{t.cta[1]}</a>
            </div>
            <div className="stats">
              <div><b data-count={projects.length}>0</b><span>{t.stats[0]}</span></div>
              <div><b data-count={years}>0</b><span>{t.stats[1]}</span></div>
            </div>
          </div>
          <div className="photo-wrap">
            <span className="photo-back" />
            <div className="photo"><Avatar /></div>
            <span className="float f1"><Icon name="WordPress" size={34} /></span>
            <span className="float f2"><Icon name="Laravel" size={34} /></span>
            <span className="float f3"><Icon name="Flutter" size={34} /></span>
            <span className="float f4"><Icon name="Python" size={34} /></span>
          </div>
        </section>

        <div className="strip"><Marquee names={strip} /></div>

        <section id="services" className="sec">
          <div className="head">
            <Split text={t.svcH} />
            <p data-reveal>{t.svcP}</p>
          </div>
          <div className="svc-grid">
            {t.svc.map(([title, desc], i) => (
              <article className="svc" key={i} data-reveal>
                <span className="svc-ico"><Icon name={serviceIcons[i]} size={36} /></span>
                <h3>{title}</h3>
                <p>{desc}</p>
              </article>
            ))}
          </div>
        </section>

        <section id="work" className="sec alt">
          <div className="inner">
            <div className="head">
              <Split text={t.workH} />
              <p data-reveal>{t.workP}</p>
            </div>
            <Work />
          </div>
        </section>

        <section id="skills" className="sec">
          <div className="head">
            <Split text={t.toolsH} />
            <p data-reveal>{t.toolsP}</p>
          </div>
          <Skills />
        </section>

        <section id="journey" className="sec alt">
          <div className="inner">
            <div className="head">
              <Split text={t.jH} />
              <p data-reveal>{t.jP}</p>
            </div>
            <Timeline />
          </div>
        </section>

        <section id="contact" className="sec">
          <div className="cta-band" data-reveal>
            <Split text={t.ctaH} />
            <p>{t.ctaP}</p>
            <a className="mail" href={`mailto:${profile.email}`}>{profile.email}</a>
            <div className="links">
              <a href={profile.whatsapp} target="_blank" rel="noopener noreferrer">WhatsApp</a>
              <a href={profile.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a>
              <a href={profile.github} target="_blank" rel="noopener noreferrer">GitHub</a>
            </div>
          </div>
        </section>
      </main>

      <BigName name={profile.name} />
      <footer className="foot">© {new Date().getFullYear()} {profile.name} · {t.loc}</footer>
    </>
  );
}

import { Cta } from "../components/Cta";
import { Reveal, Words } from "../components/Reveal";
import { RaptorReg } from "../components/RaptorWordmark";
import { Link } from "react-router-dom";
import { CONTACT_EMAIL, CONTACT_HREF, CTFTIME_HREF, GITHUB_HREF } from "../site";

const LINKS = [
  { name: "CTF record", note: "Every comp, placement & live run", href: "/ctf", internal: true },
  { name: "CTFtime", note: "Team profile · #746 overall", href: CTFTIME_HREF, internal: false },
  { name: "GitHub", note: "github.com/werwiresharks", href: GITHUB_HREF, internal: false },
  { name: "IndyHAX", note: "btw, we organized this comp", href: "https://indyhax.com/", internal: false },
  {
    name: "CyberSummit",
    note: "btw, we organized this one too",
    href: "https://tarushv.com/cybersummit",
    internal: false,
  },
  { name: CONTACT_EMAIL, note: "Say hi", href: CONTACT_HREF, internal: false },
] as const;

export function Home() {
  return (
    <div className="home-page">
      <title>Wiresharks | CTF team</title>
      <meta
        name="description"
        content="Wiresharks is a dedicated capture-the-flag team. Champions of idktheCTF 2026 and 22nd-place international finalists at THE FINAL EXPLOIT 2026."
      />
      <link rel="canonical" href="https://wiresharks.tech/" />

      <header className="page-head home-head">
        <div className="wrap">
          <Reveal as="p" className="label">
            Capture the flag team · a Clove company
          </Reveal>
          <Reveal as="h1" delay={60} words>
            <Words>wiresharks.tech</Words>
          </Reveal>
          <Reveal as="p" delay={120} className="page-lede">
            Relentless CTF team. Deep technical mastery with active engagement and
            problem-solving.
          </Reveal>
          <Reveal as="p" delay={180} className="home-head-meta">
            1st idktheCTF 2026 · 22nd THE FINAL EXPLOIT 2026 · Grand finalists
          </Reveal>
        </div>
      </header>

      <section className="section tone-dark" aria-labelledby="home-links-title">
        <div className="wrap">
          <header className="section-head">
            <Reveal as="p" className="label">
              <span className="index">01</span> / Find us
            </Reveal>
            <Reveal as="h2" delay={60} words>
              <span id="home-links-title">
                <Words>On the board.</Words>
              </span>
            </Reveal>
          </header>

          <div className="home-links">
            {LINKS.map((link, index) => {
              const inner = (
                <>
                  <span className="home-link-name">{link.name}</span>
                  <span className="home-link-note">{link.note}</span>
                  <span className="home-link-arrow" aria-hidden="true">
                    {link.internal ? "→" : "↗"}
                  </span>
                </>
              );
              return (
                <Reveal key={link.name} delay={index * 40}>
                  {link.internal ? (
                    <Link className="home-link" to={link.href}>
                      {inner}
                    </Link>
                  ) : (
                    <a className="home-link" href={link.href} target="_blank" rel="noreferrer">
                      {inner}
                    </a>
                  )}
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="home-raptor-title">
        <div className="wrap">
          <header className="section-head">
            <Reveal as="p" className="label">
              <span className="index">02</span> / Also building
            </Reveal>
            <Reveal as="h2" delay={60} words>
              <span id="home-raptor-title">
                <Words>Also building raptor.</Words>
              </span>
            </Reveal>
            <Reveal as="p" delay={120} className="section-lede">
              The autonomous cybersecurity agent, powered by talon-1, our local open-weight
              security model.
            </Reveal>
          </header>

          <Reveal delay={120} className="hero-ctas">
            <Cta to="/raptor" variant="secondary">
              Meet raptor<RaptorReg />
            </Cta>
            <Cta to="/talon" variant="secondary">
              Explore talon-1
            </Cta>
          </Reveal>
        </div>
      </section>
    </div>
  );
}

import { Reveal, Words } from "../components/Reveal";
import { Link } from "react-router-dom";
import { CONTACT_EMAIL, CONTACT_HREF, CTFTIME_HREF, GITHUB_HREF, PARENT_HREF } from "../site";

const STATS = [
  ["#500", "CTFtime global rank"],
  ["#32", "National rank"],
  ["180.981", "Rating"],
  ["1st", "idktheCTF 2026"],
  ["22nd", "THE FINAL EXPLOIT 2026, international"],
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
            Capture the flag team ·{" "}
            <a className="home-parent-link" href={PARENT_HREF} target="_blank" rel="noreferrer">
              a Clove company
            </a>
          </Reveal>
          <Reveal as="h1" delay={60} words>
            <Words>wiresharks.tech</Words>
          </Reveal>

          <Reveal delay={140} className="home-stats">
            {STATS.map(([value, label]) => (
              <div key={label} className="home-stat">
                <p className="home-stat-value">{value}</p>
                <p className="label">{label}</p>
              </div>
            ))}
          </Reveal>
        </div>
      </header>

      <section className="section home-about" aria-labelledby="home-about-title">
        <div className="wrap">
          <Reveal as="h2" words>
            <span id="home-about-title">
              <Words>Who are we?</Words>
            </span>
          </Reveal>
          <Reveal as="p" delay={80} className="home-about-text">
            A CTF team. We play a lot, we place well, and we write down how every solve fell.
            Champions of idktheCTF 2026, 22nd internationally at THE FINAL EXPLOIT 2026, and
            through to the Grand Finals in Amman.
          </Reveal>
          <Reveal as="p" delay={140} className="home-about-text">
            btw, we organized IndyHAX and CyberSummit too.
          </Reveal>
          <Reveal as="p" delay={200} className="home-about-links">
            <Link to="/ctf">the record</Link> ·{" "}
            <a href={CTFTIME_HREF} target="_blank" rel="noreferrer">
              ctftime
            </a>{" "}
            ·{" "}
            <a href={GITHUB_HREF} target="_blank" rel="noreferrer">
              github
            </a>{" "}
            · <a href={CONTACT_HREF}>{CONTACT_EMAIL}</a>
          </Reveal>
        </div>
      </section>
    </div>
  );
}

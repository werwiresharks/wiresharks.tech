import { Reveal, Words } from "../components/Reveal";
import { ACHIEVEMENTS, HOSTED } from "./Ctf";

export function Achievements() {
  return (
    <div className="ctf-page">
      <title>Achievements | Wiresharks</title>
      <meta
        name="description"
        content="Wiresharks CTF achievements: champions of idktheCTF 2026, 22nd-place international finalists at THE FINAL EXPLOIT 2026, and every other result on the record."
      />
      <link rel="canonical" href="https://wiresharks.tech/achievements" />

      <header className="page-head home-head">
        <div className="wrap">
          <Reveal as="p" className="label">
            Wiresharks / Achievements
          </Reveal>
          <Reveal as="h1" delay={60} words>
            <Words>Achievements.</Words>
          </Reveal>
          <Reveal as="p" delay={120} className="page-lede">
            All comps, placements &amp; live runs in one place.
          </Reveal>
        </div>
      </header>

      <section className="section tone-dark" aria-labelledby="achievements-title">
        <div className="wrap">
          <header className="section-head">
            <Reveal as="p" className="label">
              <span className="index">01</span> / Titles
            </Reveal>
            <Reveal as="h2" delay={60} words>
              <span id="achievements-title">
                <Words>Titles across the board.</Words>
              </span>
            </Reveal>
          </header>

          <div className="ctf-achievements">
            {ACHIEVEMENTS.map(([value, title, note], index) => (
              <Reveal key={title} delay={index * 60} className="ctf-achievement">
                <p className="ctf-achievement-value">{value}</p>
                <h3>{title}</h3>
                <p>{note}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section ctf-hosted" aria-label="Competitions we organized">
        <div className="wrap">
          <Reveal as="p" className="ctf-hosted-lead">
            btw, we organized these comps:
          </Reveal>
          <div className="ctf-hosted-grid">
            {HOSTED.map((event, index) => (
              <Reveal key={event.name} delay={index * 60}>
                <a
                  className="ctf-hosted-card"
                  href={event.href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`${event.name} website (opens in a new tab)`}
                >
                  <span className="ctf-hosted-meta">
                    {event.date} · {event.who}
                  </span>
                  <h3>
                    {event.name} <span aria-hidden="true">↗</span>
                  </h3>
                  <p>{event.detail}</p>
                </a>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

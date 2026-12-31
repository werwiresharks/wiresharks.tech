import { Cta } from "../components/Cta";
import { Reveal, Words } from "../components/Reveal";
import { RaptorReg } from "../components/RaptorWordmark";

const HEADLINES = [
  ["1st", "idktheCTF 2026", "Champions of 1,387 registered teams. 37,539 points, 113 solves."],
  [
    "22nd",
    "THE FINAL EXPLOIT 2026",
    "International division finalists at 0xvoid. Qualified for the Grand Finals in Amman, Jordan.",
  ],
  ["4th", "WolvCTF 2026", "Top five in a 622-team field at the University of Michigan."],
  ["3rd", "LoveBytes CTF", "Podium in a 36-team field — and the only team to win the sprint challenge."],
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
            Capture the flag team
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

      <section className="section tone-dark" aria-labelledby="home-results-title">
        <div className="wrap">
          <header className="section-head">
            <Reveal as="p" className="label">
              <span className="index">01</span> / Results
            </Reveal>
            <Reveal as="h2" delay={60} words>
              <span id="home-results-title">
                <Words>Titles across the board.</Words>
              </span>
            </Reveal>
            <Reveal as="p" delay={120} className="section-lede">
              The headline finishes. Every comp, placement and live run is on the CTF page.
            </Reveal>
          </header>

          <div className="ctf-achievements">
            {HEADLINES.map(([value, title, note], index) => (
              <Reveal key={title} delay={index * 60} className="ctf-achievement">
                <p className="ctf-achievement-value">{value}</p>
                <h3>{title}</h3>
                <p>{note}</p>
              </Reveal>
            ))}
          </div>

          <Reveal delay={120} className="hero-ctas">
            <Cta to="/ctf" variant="inverse">
              Full record on the CTF page
            </Cta>
          </Reveal>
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

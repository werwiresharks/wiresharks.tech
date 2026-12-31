import { Cta } from "../components/Cta";
import { Reveal, Words } from "../components/Reveal";
import { RaptorReg } from "../components/RaptorWordmark";
import { CTFTIME_HREF } from "../site";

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

const ROSTER = ["Tarushv Kosgi", "Jatin Sao", "Anvit Raj", "Lalith Dasa", "Abhinav Boora"] as const;

export function Home() {
  return (
    <div className="home-page">
      <title>Wiresharks | CTF team</title>
      <meta
        name="description"
        content="Wiresharks is a dedicated capture-the-flag team. Champions of idktheCTF 2026 and 22nd-place international finalists at THE FINAL EXPLOIT 2026."
      />
      <link rel="canonical" href="https://wiresharks.tech/" />

      <header className="page-head ctf-head">
        <div className="wrap page-head-inner">
          <div>
            <Reveal as="p" className="label">
              Wiresharks / Capture the flag
            </Reveal>
            <Reveal as="h1" delay={60} words>
              <Words>Wiresharks CTF.</Words>
            </Reveal>
            <Reveal as="p" delay={120} className="page-lede">
              Relentless CTF team. Deep technical mastery with active engagement and
              problem-solving.
            </Reveal>
            <Reveal delay={180} className="ctf-head-status">
              <span className="label">
                <i aria-hidden="true" /> Grand finalists
              </span>
              <p>THE FINAL EXPLOIT 2026 · 22nd international · Amman, Jordan, Mar 2027</p>
              <a
                className="text-link ctf-head-link"
                href={CTFTIME_HREF}
                target="_blank"
                rel="noreferrer"
              >
                <span className="text-link-label">CTFtime team profile</span>
                <span aria-hidden="true">↗</span>
              </a>
            </Reveal>
            <Reveal delay={240} className="hero-ctas">
              <Cta to="/ctf">See the team record</Cta>
              <Cta to="/raptor" variant="secondary">
                Meet raptor<RaptorReg />
              </Cta>
            </Reveal>
          </div>

          <Reveal delay={140} className="page-mark ctf-scoreboard-wrap">
            <figure className="panel ctf-scoreboard" aria-label="Wiresharks CTF season record">
              <div className="panel-bar">
                <span className="panel-dots" aria-hidden="true" />
                <span>wiresharks / season</span>
                <span className="panel-note">2026</span>
              </div>
              <div className="ctf-scoreboard-main">
                <p className="label">Best finish</p>
                <p className="ctf-scoreboard-place">01</p>
                <p className="ctf-scoreboard-event">idktheCTF 2026</p>
                <p className="ctf-scoreboard-note">Champions · 1,387 registered teams</p>
              </div>
              <dl className="ctf-scoreboard-rows">
                <div>
                  <dt>Next up</dt>
                  <dd>Grand Finals · Amman, Mar 2027</dd>
                </div>
                <div>
                  <dt>CTFtime overall</dt>
                  <dd>#746 · 131.441 pts</dd>
                </div>
                <div>
                  <dt>Former name</dt>
                  <dd>Indy Geniuses</dd>
                </div>
              </dl>
            </figure>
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

      <section className="section tone-soft" aria-labelledby="home-team-title">
        <div className="wrap">
          <header className="section-head">
            <Reveal as="p" className="label">
              <span className="index">02</span> / Team
            </Reveal>
            <Reveal as="h2" delay={60} words>
              <span id="home-team-title">
                <Words>Five players. One board.</Words>
              </span>
            </Reveal>
            <Reveal as="p" delay={120} className="section-lede">
              {ROSTER.join(" · ")}. Reverse engineering, web, cryptography, pwn, forensics,
              OSINT and misc — no category left unclaimed. btw, we organized IndyHAX and
              CyberSummit too.
            </Reveal>
          </header>

          <Reveal delay={120} className="hero-ctas">
            <Cta to="/ctf">Meet the team</Cta>
          </Reveal>
        </div>
      </section>

      <section className="section" aria-labelledby="home-raptor-title">
        <div className="wrap">
          <header className="section-head">
            <Reveal as="p" className="label">
              <span className="index">03</span> / Also building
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

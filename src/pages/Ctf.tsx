import { Reveal, Words } from "../components/Reveal";
import { CONTACT_HREF, CTFTIME_HREF, GITHUB_HREF } from "../site";

const ACHIEVEMENTS = [
  ["1st", "idktheCTF 2026", "Champions in a 610-team field."],
  ["4th", "WolvCTF 2026", "Top five in a 622-team field."],
  ["#746", "CTFtime overall", "131.441 rating points in 2026."],
  ["03", "Events completed", "One title, one top five, one current run."],
] as const;

const EVENTS = [
  {
    name: "0xvoid CTF 2026",
    date: "Dec 29–31, 2026",
    place: "—",
    points: "—",
    rating: "—",
    status: "In play",
    note: "Current event",
  },
  {
    name: "idktheCTF 2026",
    date: "Dec 25–27, 2026",
    place: "1st",
    points: "37,539",
    rating: "Unrated",
    status: "Champions",
    note: "Won as Indy Geniuses",
  },
  {
    name: "bi0sCTF 2026",
    date: "Dec 5–6, 2026",
    place: "98th",
    points: "1,510",
    rating: "50.629",
    status: "Finished",
    note: "451-team field",
  },
  {
    name: "WolvCTF 2026",
    date: "Nov 20–22, 2026",
    place: "4th",
    points: "2,950",
    rating: "80.813",
    status: "Top five",
    note: "622-team field",
  },
] as const;

const ROSTER = [
  {
    name: "Tarushv Kosgi",
    role: "Coordination lead",
    linkedin: "https://www.linkedin.com/in/tarushv/",
    bio: "Bio coming soon.",
  },
  {
    name: "Jatin Sao",
    role: "Player",
    linkedin: "https://www.linkedin.com/in/jatinsao/",
    bio: "Bio coming soon.",
  },
  {
    name: "Anvit Raj",
    role: "Player",
    linkedin: "https://www.linkedin.com/in/anvit-raj/",
    bio: "Bio coming soon.",
  },
  {
    name: "Lalith Dasa",
    role: "Player",
    linkedin: "https://www.linkedin.com/in/lalith-eshwar-dasa-053094403/",
    bio: "Bio coming soon.",
  },
  {
    name: "Abhinav Boora",
    role: "Player",
    linkedin: "https://www.linkedin.com/in/abhinavboora/",
    bio: "Bio coming soon.",
  },
] as const;

const DISCIPLINES = [
  ["Reverse engineering", "Binaries, protocols and the logic hidden inside them."],
  ["Web", "Applications, APIs and the trust placed in both."],
  ["Cryptography", "Broken constructions, weak randomness and bad assumptions."],
  ["Pwn", "Memory, control flow and the distance between them."],
  ["Forensics", "Images, captures, artifacts and what they leave behind."],
  ["OSINT", "Public traces assembled into a private answer."],
  ["Miscellaneous", "Boot-to-root, puzzles and everything without a clean label."],
] as const;

const METHOD = [
  ["01", "Claim the board", "Every challenge has an owner. No duplicated work, no silent stalls."],
  ["02", "Prove the flag", "A solve is not finished until the route to it can be shown."],
  ["03", "Write it down", "The player who solves it records how. The next event starts smarter."],
] as const;

export function Ctf() {
  return (
    <div className="ctf-page">
      <title>CTF team | Wiresharks</title>
      <meta
        name="description"
        content="Wiresharks is a dedicated capture-the-flag team. Champions of idktheCTF 2026, now playing 0xvoid CTF 2026."
      />
      <link rel="canonical" href="https://wiresharks.tech/ctf" />

      <header className="page-head ctf-head">
        <div className="wrap page-head-inner">
          <div>
            <Reveal as="p" className="label">
              Team / Capture the flag
            </Reveal>
            <Reveal as="h1" delay={60} words>
              <Words>Wiresharks CTF.</Words>
            </Reveal>
            <Reveal as="p" delay={120} className="page-lede">
              A dedicated capture-the-flag team. We claim the board, prove every solve, and write
              down how it fell.
            </Reveal>
            <Reveal delay={180} className="ctf-head-status">
              <span className="label">
                <i aria-hidden="true" /> Current event
              </span>
              <p>0xvoid CTF 2026 · Dec 29–31</p>
              <a className="text-link ctf-head-link" href={CTFTIME_HREF} target="_blank" rel="noreferrer">
                <span className="text-link-label">CTFtime team profile</span>
                <span aria-hidden="true">↗</span>
              </a>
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
                <p className="ctf-scoreboard-note">Champions · 610-team field</p>
              </div>
              <dl className="ctf-scoreboard-rows">
                <div>
                  <dt>Now playing</dt>
                  <dd>0xvoid CTF</dd>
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

      <section className="section tone-dark" aria-labelledby="ctf-achievements-title">
        <div className="wrap">
          <header className="section-head">
            <Reveal as="p" className="label">
              <span className="index">01</span> / Achievements
            </Reveal>
            <Reveal as="h2" delay={60} words>
              <span id="ctf-achievements-title">
                <Words>A title. A top five. Room to climb.</Words>
              </span>
            </Reveal>
            <Reveal as="p" delay={120} className="section-lede">
              The record is short because the team is new. It already reaches the top of the board.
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

      <section className="section" aria-labelledby="ctf-events-title">
        <div className="wrap">
          <header className="section-head">
            <Reveal as="p" className="label">
              <span className="index">02</span> / Events
            </Reveal>
            <Reveal as="h2" delay={60} words>
              <span id="ctf-events-title">
                <Words>Events we have played.</Words>
              </span>
            </Reveal>
            <Reveal as="p" delay={120} className="section-lede">
              Every event, placement and current run in one record.
            </Reveal>
          </header>

          <Reveal className="ctf-table-wrap">
            <table className="ctf-table">
              <thead>
                <tr>
                  <th scope="col">Event</th>
                  <th scope="col">Date</th>
                  <th scope="col">Place</th>
                  <th scope="col">CTF pts</th>
                  <th scope="col">Rating</th>
                  <th scope="col">Status</th>
                </tr>
              </thead>
              <tbody>
                {EVENTS.map((event) => (
                  <tr key={event.name}>
                    <th scope="row">
                      {event.name}
                      <span>{event.note}</span>
                    </th>
                    <td>{event.date}</td>
                    <td className="ctf-table-place">{event.place}</td>
                    <td>{event.points}</td>
                    <td>{event.rating}</td>
                    <td>
                      <span className={`tag${event.status === "Champions" ? " tag-ok" : ""}`}>
                        {event.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </Reveal>
          <Reveal as="p" delay={80} className="ctf-table-note">
            The idktheCTF title was won as Indy Geniuses. The team now plays as Wiresharks. Results and rating points are recorded on CTFtime.
          </Reveal>
        </div>
      </section>

      <section className="section tone-soft" aria-labelledby="ctf-roster-title">
        <div className="wrap">
          <header className="section-head">
            <Reveal as="p" className="label">
              <span className="index">03</span> / Roster
            </Reveal>
            <Reveal as="h2" delay={60} words>
              <span id="ctf-roster-title">
                <Words>Five players. One board.</Words>
              </span>
            </Reveal>
          </header>

          <ol className="ctf-roster">
            {ROSTER.map((player, index) => (
              <Reveal as="li" key={player.name} delay={index * 40}>
                <a
                  className="ctf-roster-link"
                  href={player.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`${player.name} on LinkedIn (opens in a new tab)`}
                >
                  <span className="ctf-roster-index">{String(index + 1).padStart(2, "0")}</span>
                  <h3>{player.name}</h3>
                  <p className="label">{player.role}</p>
                  <p className="ctf-roster-bio">{player.bio}</p>
                  <span className="ctf-roster-social">
                    LinkedIn <span aria-hidden="true">↗</span>
                  </span>
                </a>
              </Reveal>
            ))}
          </ol>
          <Reveal as="p" delay={80} className="ctf-roster-note">
            The CTFtime roster is still being completed; not every player is listed there yet.
          </Reveal>
        </div>
      </section>

      <section className="section tone-dark" aria-labelledby="ctf-disciplines-title">
        <div className="wrap">
          <header className="section-head">
            <Reveal as="p" className="label">
              <span className="index">04</span> / Disciplines
            </Reveal>
            <Reveal as="h2" delay={60} words>
              <span id="ctf-disciplines-title">
                <Words>No category left unclaimed.</Words>
              </span>
            </Reveal>
          </header>

          <div className="ctf-disciplines">
            {DISCIPLINES.map(([name, note], index) => (
              <Reveal key={name} delay={index * 40} className="ctf-discipline">
                <span className="label">{String(index + 1).padStart(2, "0")}</span>
                <h3>{name}</h3>
                <p>{note}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="ctf-method-title">
        <div className="wrap">
          <header className="section-head">
            <Reveal as="p" className="label">
              <span className="index">05</span> / Method
            </Reveal>
            <Reveal as="h2" delay={60} words>
              <span id="ctf-method-title">
                <Words>How the team plays.</Words>
              </span>
            </Reveal>
          </header>

          <ol className="pipeline ctf-method">
            {METHOD.map(([index, title, note], itemIndex) => (
              <Reveal as="li" key={title} delay={itemIndex * 60}>
                <span className="label">{index}</span>
                <h3>{title}</h3>
                <p>{note}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      <section className="closing section tone-dark" aria-labelledby="ctf-closing-title">
        <div className="wrap closing-inner">
          <div>
            <Reveal as="p" className="label">
              Wiresharks / CTF
            </Reveal>
            <Reveal as="h2" delay={60} words>
              <span id="ctf-closing-title">
                <Words>See you on the scoreboard.</Words>
              </span>
            </Reveal>
            <Reveal delay={140} className="closing-ctas">
              <a className="cta cta-inverse" href={CONTACT_HREF}>
                <span className="cta-label">Contact the team</span>
                <span className="cta-arrow" aria-hidden="true">
                  →
                </span>
              </a>
              <a className="cta cta-secondary" href={GITHUB_HREF} target="_blank" rel="noreferrer">
                <span className="cta-label">GitHub</span>
                <span className="cta-arrow" aria-hidden="true">
                  ↗
                </span>
              </a>
            </Reveal>
          </div>
        </div>
      </section>
    </div>
  );
}

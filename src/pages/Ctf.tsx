import { Reveal, Words } from "../components/Reveal";
import { CONTACT_HREF, CTFTIME_HREF, GITHUB_HREF } from "../site";

export const ACHIEVEMENTS = [
  ["1st", "idktheCTF 2026", "Champions of 1,387 registered teams. 37,539 points, 113 solves."],
  ["22nd", "THE FINAL EXPLOIT 2026", "International division finalists at 0xvoid. Qualified for the Grand Finals in Amman, Jordan."],
  ["1st", "GMU Cyber Security Drone Competition", "The only high school team in the field, and it won."],
  ["1st", "CyberSlam AI Attack & Response", "Plus 5th of 70+ in the Slam the CTF."],
  ["3rd", "Lockheed Martin CyberQuest", "National competition, Bethesda. 5,150 points."],
  ["3rd", "LoveBytes CTF", "Podium in a 36-team field — and the only team to win the sprint challenge."],
  ["4th", "WolvCTF 2026", "Top five in a 622-team field at the University of Michigan."],
  ["Top scorer", "Virginia HS Cyber Cup", "Advanced category. Team finished 5th."],
] as const;

export const EVENTS = [
  {
    name: "0xvoid CTF 2026 — THE FINAL EXPLOIT",
    date: "Dec 29–31, 2026",
    place: "22nd",
    who: "Wiresharks",
    status: "Finalists",
    note: "International division · 4,949.00 pts · qualified for the Grand Finals in Amman, Jordan, Mar 2027",
  },
  {
    name: "idktheCTF 2026",
    date: "Dec 25–27, 2026",
    place: "1st",
    who: "Wiresharks",
    status: "Champions",
    note: "Won as Indy Geniuses · 37,539 pts · 113 solves",
  },
  {
    name: "bi0sCTF 2026",
    date: "Dec 5–6, 2026",
    place: "98th",
    who: "Wiresharks",
    status: "Finished",
    note: "451-team field · 1,510 pts",
  },
  {
    name: "WolvCTF 2026",
    date: "Nov 20–22, 2026",
    place: "4th",
    who: "Wiresharks",
    status: "Top five",
    note: "University of Michigan · 622-team field · 2,950 pts",
  },
  {
    name: "GMU Cyber Security Drone Competition",
    date: "Apr 2026",
    place: "1st",
    who: "Tarushv · Lalith · Abhinav",
    status: "Champions",
    note: "Only high school team competing",
  },
  {
    name: "Lockheed Martin CyberQuest",
    date: "Mar 2026",
    place: "3rd",
    who: "Tarushv · Abhinav",
    status: "Podium",
    note: "Bethesda, MD · 5,150 pts",
  },
  {
    name: "CyberSlam 2026",
    date: "Mar 10, 2026",
    place: "1st / 5th",
    who: "Tarushv",
    status: "Champion",
    note: "1st AI Attack & Response · 5th of 70+ in Slam the CTF",
  },
  {
    name: "Virginia HS Cyber Cup",
    date: "Mar 7, 2026",
    place: "5th",
    who: "Tarushv · Abhinav",
    status: "Top scorer",
    note: "Advanced category · Tarushv top scorer",
  },
  {
    name: "LoveBytes CTF",
    date: "Feb 13, 2026",
    place: "3rd",
    who: "Tarushv · Abhinav",
    status: "Podium",
    note: "36-team field · Virginia Tech · sole sprint-challenge winners",
  },
  {
    name: "FBLA Network Design",
    date: "2026",
    place: "1st",
    who: "Tarushv · Abhinav",
    status: "Regional champions",
    note: "Tarushv also 6th at Virginia State",
  },
  {
    name: "Commonwealth Cyber Cup",
    date: "Mar 2025",
    place: "4th",
    who: "Tarushv",
    status: "Top five",
    note: "Germanna Community College",
  },
  {
    name: "CyberPatriot",
    date: "3 seasons",
    place: "Platinum",
    who: "Abhinav · Lalith",
    status: "Semifinalists",
    note: "Abhinav Platinum tier · Lalith team captain, semifinals",
  },
  {
    name: "picoCTF",
    date: "—",
    place: "4th",
    who: "Lalith",
    status: "Top 1%",
    note: "4th of 622 teams, as listed by Lalith",
  },
  {
    name: "National Cyber Scholarship",
    date: "2024",
    place: "Scholar",
    who: "Lalith · Abhinav · Tarushv",
    status: "Honored",
    note: "Lalith and Abhinav National Cyber Scholars · Tarushv finalist",
  },
] as const;

export const HOSTED = [
  {
    name: "IndyHAX 2026",
    href: "https://indyhax.com/",
    date: "Jun 7, 2026",
    who: "Tarushv \u00b7 Lalith \u00b7 Abhinav",
    detail:
      "Independence High School's first CTF and hackathon: 18 teams, 150+ challenges, and $3K+ in prizes, founded and run by the Wiresharks team.",
  },
  {
    name: "CyberSummit 2026",
    href: "https://tarushv.com/cybersummit",
    date: "May 30, 2026",
    who: "Tarushv \u00b7 Lalith",
    detail:
      "A one-day cybersecurity summit for Loudoun County students at Briar Woods High School, co-organized by the team.",
  },
];

const ROSTER = [
  {
    name: "Tarushv Kosgi",
    handle: "TK",
    role: "Captain / coordination",
    group: "Staff",
    linkedin: "https://www.linkedin.com/in/tarushv/",
  },
  {
    name: "Jatin Sao",
    handle: "snipinboy",
    role: "Player",
    group: "Players",
    linkedin: "https://www.linkedin.com/in/jatinsao/",
  },
  {
    name: "Anvit Raj",
    handle: "",
    role: "Player",
    group: "Players",
    linkedin: "https://www.linkedin.com/in/anvit-raj/",
  },
  {
    name: "Lalith Dasa",
    handle: "",
    role: "Player",
    group: "Players",
    linkedin: "https://www.linkedin.com/in/lalith-eshwar-dasa-053094403/",
  },
  {
    name: "Abhinav Boora",
    handle: "",
    role: "Player",
    group: "Players",
    linkedin: "https://www.linkedin.com/in/abhinavboora/",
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
        content="Wiresharks is a dedicated capture-the-flag team. Champions of idktheCTF 2026 and 22nd-place international finalists at THE FINAL EXPLOIT 2026."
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
              Relentless CTF team. Deep technical mastery with active engagement and problem-solving.
            </Reveal>
            <Reveal delay={180} className="ctf-head-status">
              <span className="label">
                <i aria-hidden="true" /> Grand finalists
              </span>
              <p>THE FINAL EXPLOIT 2026 · 22nd international · Amman, Jordan, Mar 2027</p>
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

      <section className="section tone-dark" aria-labelledby="ctf-achievements-title">
        <div className="wrap">
          <header className="section-head">
            <Reveal as="p" className="label">
              <span className="index">01</span> / Achievements
            </Reveal>
            <Reveal as="h2" delay={60} words>
              <span id="ctf-achievements-title">
                <Words>Titles across the board.</Words>
              </span>
            </Reveal>
            <Reveal as="p" delay={120} className="section-lede">
              Team results and player honors from every cybersecurity competition on the record.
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
              All comps, placements & live runs in one place.
            </Reveal>
          </header>

          <Reveal className="ctf-table-wrap">
            <table className="ctf-table">
              <thead>
                <tr>
                  <th scope="col">Event</th>
                  <th scope="col">Date</th>
                  <th scope="col">Place</th>
                  <th scope="col">Who</th>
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
                    <td className="ctf-table-who">{event.who}</td>
                    <td>
                      <span className={`tag${["Champions", "Champion", "Founded", "Finalists"].includes(event.status) ? " tag-ok" : ""}`}>
                        {event.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </Reveal>
          <Reveal as="p" delay={80} className="ctf-table-note">
            The idktheCTF title was won as Indy Geniuses. The team now plays as Wiresharks. CTFtime results are recorded on the team profile; player honors are as listed on their LinkedIn profiles and personal sites.
          </Reveal>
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

      <section className="section tone-soft" aria-labelledby="ctf-roster-title">
        <div className="wrap">
          <header className="section-head">
            <Reveal as="p" className="label">
              <span className="index">03</span> / Roster
            </Reveal>
            <Reveal as="h2" delay={60} words>
              <span id="ctf-roster-title">
                <Words>The team.</Words>
              </span>
            </Reveal>
          </header>

          {["Staff", "Players"].map((group) => (
            <div key={group} className="ctf-roster-group">
              <h3 className="ctf-roster-group-title">{group}</h3>
              <ol className="ctf-roster">
                {ROSTER.filter((player) => player.group === group).map((player, index) => (
                  <Reveal as="li" key={player.name} delay={index * 40}>
                    <a
                      className="ctf-roster-link"
                      href={player.linkedin}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={`${player.name} on LinkedIn (opens in a new tab)`}
                    >
                      <span className="ctf-roster-avatar" aria-hidden="true">
                        {player.name
                          .split(" ")
                          .map((part) => part[0])
                          .join("")}
                        <i />
                      </span>
                      <h4>{player.name}</h4>
                      {player.handle && <p className="ctf-roster-handle">@{player.handle}</p>}
                      <p className="label">{player.role}</p>
                      <span className="ctf-roster-social">
                        LinkedIn <span aria-hidden="true">↗</span>
                      </span>
                    </a>
                  </Reveal>
                ))}
              </ol>
            </div>
          ))}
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

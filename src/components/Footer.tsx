import { Link } from "react-router-dom";
import { ArrowUpRight } from "@phosphor-icons/react";
import { CONTACT_EMAIL, CONTACT_HREF, GITHUB_HREF, PARENT_HREF } from "../site";
import { LogoMark } from "./LogoMark";
import { Wordmark } from "./Wordmark";
import { RaptorWordmark } from "./RaptorWordmark";
import { CloveWordmark } from "./CloveWordmark";

const PRODUCTS = [
  { to: "/ctf", label: "CTF", note: "Team" },
  { to: "/raptor", label: <RaptorWordmark />, note: "Agent" },
  { to: "/talon", label: "talon-1", note: "Model" },
];

export function Footer() {
  return (
    <footer className="footer tone-dark">
      <div className="footer-inner wrap">
        <div className="footer-brand">
          <Link className="brand-link" to="/" aria-label="Wiresharks home">
            <LogoMark />
            <Wordmark />
          </Link>
          <p>A dedicated capture-the-flag team. Champions of idktheCTF 2026, grand finalists at THE FINAL EXPLOIT 2026.</p>
          <a className="footer-parent" href={PARENT_HREF} target="_blank" rel="noreferrer">
            a <CloveWordmark /> company
            <span className="sr-only">(opens in a new tab)</span>
          </a>
        </div>
        <nav className="footer-col" aria-label="Products">
          <h2 className="label">Products</h2>
          <ul>
            {PRODUCTS.map((item) => (
              <li key={item.to}>
                <Link to={item.to}>{item.label}</Link>
                <span className="label">{item.note}</span>
              </li>
            ))}
          </ul>
        </nav>
        <nav className="footer-col" aria-label="Companies">
          <h2 className="label">Companies</h2>
          <ul>
            <li>
              <a href={PARENT_HREF} target="_blank" rel="noreferrer">
                Clove Robotics <ArrowUpRight size={12} weight="bold" aria-hidden="true" />
              </a>
              <span className="label">Execution models</span>
            </li>
            <li>
              <a href="https://totalkinematics.tech" target="_blank" rel="noreferrer">
                Total Kinematics <ArrowUpRight size={12} weight="bold" aria-hidden="true" />
              </a>
              <span className="label">Robot design</span>
            </li>
            <li>
              <a href="https://buildbanu.vercel.app" target="_blank" rel="noreferrer">
                Banu <ArrowUpRight size={12} weight="bold" aria-hidden="true" />
              </a>
              <span className="label">Hazardous-zone sensing</span>
            </li>
          </ul>
        </nav>
        <div className="footer-col">
          <h2 className="label">Company</h2>
          <ul>
            <li>
              <a href={CONTACT_HREF}>{CONTACT_EMAIL}</a>
            </li>
            <li>
              <a href={GITHUB_HREF} target="_blank" rel="noreferrer">
                GitHub <ArrowUpRight size={12} weight="bold" aria-hidden="true" />
                <span className="sr-only">(opens in a new tab)</span>
              </a>
            </li>
          </ul>
        </div>
      </div>
      <div className="wrap">
        <div className="footer-meta">
          <span>© {new Date().getFullYear()} Wiresharks</span>
          <span>CTF team / raptor / talon-1</span>
        </div>
      </div>
      <p className="footer-mark" aria-hidden="true">
        WIRESHARKS
      </p>
    </footer>
  );
}

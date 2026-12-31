/** The only public contact address on the site. */
export const CONTACT_EMAIL = "hello@cloverobots.com";
export const CONTACT_HREF = `mailto:${CONTACT_EMAIL}`;
export const GITHUB_HREF = "https://github.com/werwiresharks";
export const CTFTIME_HREF = "https://ctftime.org/team/456738";
/** Wiresharks is a Clove company. */
export const PARENT_HREF = "https://cloverobots.com";

/** Primary navigation. Every entry is a real route or an anchor on one. */
export const NAV = [
  { to: "/ctf", label: "CTF", wordmark: false },
  { to: "/achievements", label: "Achievements", wordmark: false },
  { to: "/raptor", label: "raptor", wordmark: true },
  { to: "/talon", label: "talon-1", wordmark: false },
] as const;


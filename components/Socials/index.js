import { FaGithub, FaLinkedin, FaXTwitter } from "react-icons/fa6";
import { FiMail } from "react-icons/fi";
import data from "../../data/portfolio.json";

function Nostr() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor">
      <path d="M2 4h4.7l.8 1.9C9.1 4.4 11 3.5 13.6 3.5 18 3.5 21 6.8 21 12v8h-5v-4.3c0-1.6 1-2.5 2.8-2.7-1.5-.5-2-1.5-2.3-2.3-.9-2-3.3-2.8-5.7-2.7C6.5 8.2 8 12 8 20H2z"/>
      <circle cx="13" cy="11" r="1.1" />
    </svg>
  );
}

const icons = { GitHub: FaGithub, X: FaXTwitter, Nostr, LinkedIn: FaLinkedin, Email: FiMail };

export default function Socials({ includeEmail = false }) {
  return (
    <div className="socials">
      {data.socials.map(({ id, title, link }) => {
        if (!includeEmail && title === "Email") return null;
        const Icon = icons[title];
        return (
          <a key={id} href={link} aria-label={title} target="_blank" rel="noreferrer">
            <Icon />{title !== "X" && title}
          </a>
        );
      })}
    </div>
  );
}

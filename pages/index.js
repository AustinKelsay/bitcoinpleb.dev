import { useState } from "react";
import Image from "next/image";
import { FiArrowUpRight, FiArrowUp, FiArrowDown, FiZap } from "react-icons/fi";
import Header from "../components/Header";
import Socials from "../components/Socials";
import Projects from "../components/Projects";
import data from "../data/portfolio.json";

const media = [...data.media].sort((a, b) => b.createdAt.localeCompare(a.createdAt));
const date = new Intl.DateTimeFormat("en-US", { month: "short", year: "numeric", timeZone: "UTC" });
const community = data.projects.find((project) => project.id === "15");
const intro = data.intro.split(/(PlebDevs)/);
const email = data.socials.find((social) => social.title === "Email").link;

function Media() {
  const [all, setAll] = useState(false);
  return (
    <section id="media">
      <div className="section-heading">
        <h2>Media</h2>
        <button aria-expanded={all} onClick={() => setAll(!all)}>
          {all ? <>Show less <FiArrowUp /></> : <>All media <FiArrowDown /></>}
        </button>
      </div>
      {(all ? media : media.slice(0, 4)).map(({ id, title, createdAt, url, role, description }) => (
        <details key={id} className="story">
          <summary>
            <time dateTime={createdAt} className="mono">{date.format(new Date(createdAt))}</time>
            <span>{title}</span>
            <span className="story-role mono">{role}</span>
          </summary>
          <div>
            <p>{description}</p>
            <a className="accent" href={url} target="_blank" rel="noreferrer">Open feature <FiArrowUpRight /></a>
          </div>
        </details>
      ))}
    </section>
  );
}

function Lightning() {
  const [status, setStatus] = useState("");
  async function copy() {
    try {
      await navigator.clipboard.writeText(data.lud16);
      setStatus("Copied");
    } catch {
      setStatus("Select the address to copy it manually.");
    }
  }
  async function pay() {
    try {
      await window.webln.enable();
      const result = await window.webln.lnurl(data.lud16);
      // Some wallets return the payment proof directly without an LNURL status.
      const proof = result?.status == null
        ? result?.preimage
        : result.status === "OK" && result.data?.preimage;
      setStatus(proof ? "Payment successful" : "No payment confirmed");
    } catch {
      setStatus("Payment not confirmed");
    }
  }
  return (
    <div className="lightning">
      <FiZap /> <span>{data.lud16}</span>
      <button onClick={copy}>Copy</button>
      <button onClick={() => window.webln?.lnurl ? pay() : window.location.assign("lightning:" + data.lud16)}>Tip</button>
      <span role="status">{status}</span>
    </div>
  );
}

export default function Home() {
  return (
    <>
      <Header />
      <main className="wrap">
        <section className="hero" aria-labelledby="intro">
          <div className="intro">
            <div className="eyebrow mono">
              {data.role}
              <span>Austin, TX</span>
            </div>
            <h1 id="intro">{data.fullName}<span>.</span></h1>
            <p>
              {intro.map((part, index) => part === "PlebDevs" && community?.url
                ? <a key={index} href={community.url} target="_blank" rel="noreferrer">{part}</a>
                : part)}
            </p>
            <Socials />
          </div>
          <div className="portrait">
            <Image priority src="/images/austin-portrait.jpg" alt={data.fullName} width={900} height={900} />
          </div>
        </section>
        <Projects />
        <Media />
        <section id="about" className="bio">
          <h2>About me</h2>
          <div>
            {data.about.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
            <details className="skills">
              <summary>Skills & experience</summary>
              {data.services.map(({ id, title, description }) => (
                <div key={id}><h3>{title}</h3><p>{description}</p></div>
              ))}
            </details>
            <a className="accent" href={email}>{email.slice(7)} <FiArrowUpRight /></a>
          </div>
        </section>
      </main>
      <footer className="wrap">
        <span>© {new Date().getFullYear()} {data.fullName}</span>
        <Lightning />
        <a href="#top">Back to top <FiArrowUp /></a>
      </footer>
    </>
  );
}

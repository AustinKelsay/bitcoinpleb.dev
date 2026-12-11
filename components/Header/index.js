import { useState } from "react";
import Link from "next/link";
import Head from "next/head";
import Image from "next/image";
import { FiArrowUpRight, FiMenu, FiX } from "react-icons/fi";
import data from "../../data/portfolio.json";

const email = data.socials.find(({ title }) => title === "Email").link;

export default function Header({ resume = false }) {
  const [open, setOpen] = useState(false);
  const title = [resume && "Résumé", data.fullName, data.name].filter(Boolean).join(" · ");
  const close = () => setOpen(false);

  return (
    <header id="top" className="masthead" onKeyDown={(event) => {
      if (event.key === "Escape") close();
    }}>
      <Head>
        <title>{title}</title>
        <meta name="description" content={resume ? data.resume.description : data.intro} />
        <meta property="og:title" content={title} />
        <meta property="og:description" content={data.intro} />
        <link rel="icon" href="/plebdev.svg" />
      </Head>
      <div className="wrap bar">
        <Link href="/" className="brand" onClick={close}>
          <Image src="/plebdev.svg" width="34" height="34" alt="" />
          {data.name}
        </Link>
        <button className="mobile-menu" aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open} aria-controls="navigation" onClick={() => setOpen(!open)}>
          {open ? <FiX /> : <FiMenu />}
        </button>
        <nav className={open ? "expanded" : ""} id="navigation" onClick={close}>
          <Link href="/#projects">Projects</Link>
          <Link href="/#media">Media</Link>
          <Link href="/#about">About</Link>
          {data.showResume && <Link href="/resume" aria-current={resume ? "page" : undefined}>Résumé</Link>}
        </nav>
        <a className="contact" href={email}>Get in touch <FiArrowUpRight /></a>
      </div>
    </header>
  );
}

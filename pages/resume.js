import Header from "../components/Header";
import Socials from "../components/Socials";
import data from "../data/portfolio.json";
import { FiArrowUpRight } from "react-icons/fi";

const { resume } = data;

function Experience({ title, items }) {
  return (
    <section>
      <h2>{title}</h2>
      {items.map(({ id, dates, type, position, bullets }) => (
        <article key={id}>
          <div><h3>{position}</h3><span className="role">{type}</span></div>
          <span className="mono">{dates}</span>
          <p>{bullets}</p>
        </article>
      ))}
    </section>
  );
}

export default function Resume() {
  return (
    <>
      <Header resume />
      <main className="wrap resume">
        <div className="section-heading">
          <h1>{data.fullName}</h1>
          <a className="accent" href="https://docs.google.com/document/d/1GYIp7oYkN9FPWf3rckVXR7_WH8It89_Nlj8VOw9gE6k/edit?usp=sharing" target="_blank" rel="noreferrer">
            Google Docs <FiArrowUpRight />
          </a>
        </div>
        <p>{resume.description}</p>
        <Socials includeEmail />
        <Experience title="Career" items={resume.careerExperiences} />
        <Experience title="Personal projects" items={resume.personalExperiences} />
        <section>
          <h2>Education</h2>
          <article>
            <h3>{resume.education.universityName}</h3>
            <span className="mono">{resume.education.universityDate}</span>
            <p>{resume.education.universityPara}</p>
          </article>
          <article>
            <h3>Bloomtech</h3><span className="mono">December 2018 - December 2019</span>
            <p>Full Stack Web Development Bootcamp</p>
          </article>
        </section>
        <section>
          <h2>Skills</h2>
          {["languages", "frameworks", "backend", "others"].map((key) => (
            <article key={key}>
              <h3 className="capitalize">{key}</h3><p>{resume[key].join(", ")}</p>
            </article>
          ))}
        </section>
      </main>
    </>
  );
}

export function getStaticProps() {
  if (!data.showResume) return { redirect: { destination: "/", permanent: false } };
  return { props: {} };
}

import { useState } from "react";
import { FiArrowRight, FiArrowUpRight, FiArrowLeft, FiSearch } from "react-icons/fi";
import data from "../data/portfolio.json";

const projects = [...data.projects].sort((a, b) => b.createdAt.localeCompare(a.createdAt));
const byId = (id) => projects.find((project) => project.id === id);
const featured = data.featuredProjects.map(byId);
const community = data.communityProjects.map(byId);

function Archive() {
  const [query, setQuery] = useState("");
  const filtered = projects.filter(({ title, description, role }) =>
    [title, description, role].join(" ").toLowerCase().includes(query.trim().toLowerCase())
  );

  return (
    <>
      <label className="search">
        <FiSearch />
        <input type="search" aria-label="Search projects" placeholder="Search projects, tools, or topics"
          value={query} onChange={(event) => setQuery(event.target.value)} />
        <span aria-live="polite">{filtered.length} / {projects.length}</span>
      </label>
      {filtered.length === 0 && <p>No projects found. Try a different keyword.</p>}
      {filtered.map(({ id, title, role, url, github, description, createdAt }) => (
        <article className="archive-item" key={id}>
          <span className="mono">{createdAt.slice(0, 4)}</span>
          <div>
            <h3><a href={url || github} target="_blank" rel="noreferrer">{title} <FiArrowUpRight /></a></h3>
            <span className="role">{role}</span>
            <p>{description}</p>
            {url && github && url !== github && (
              <a className="accent" href={github} target="_blank" rel="noreferrer">Source code <FiArrowUpRight /></a>
            )}
          </div>
        </article>
      ))}
    </>
  );
}

export default function Projects() {
  const [all, setAll] = useState(false);

  return (
    <section id="projects">
      <div className="section-heading">
        <h2>{all ? "All projects" : "Selected projects"}</h2>
        <button aria-expanded={all} onClick={() => setAll(!all)}>
          {all ? <><FiArrowLeft /> Selected projects</> : <>All projects <FiArrowRight /></>}
        </button>
      </div>
      {all ? <Archive /> : (
        <>
          <div className="cards">
            {featured.map(({ id, sprite, title, description, role, url, github }) => (
              <a key={id} className={`project ${sprite}`} href={url || github} target="_blank" rel="noreferrer">
                <div className="art" aria-hidden="true"><div className="sprite" /></div>
                <div className="caption">
                  <h3>{title} <FiArrowUpRight /></h3>
                  <p>{description}</p>
                  <span className="project-role mono">{role}</span>
                </div>
              </a>
            ))}
          </div>
          <div className="related">
            {community.map(({ id, title, url }) => (
              <a key={id} href={url} target="_blank" rel="noreferrer">{title} <FiArrowUpRight /></a>
            ))}
          </div>
        </>
      )}
    </section>
  );
}

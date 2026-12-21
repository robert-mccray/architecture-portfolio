import { useMemo, useState } from 'react';
import ResumeMenu from '../components/ResumeMenu';
import { Link } from 'react-router-dom';
import { projects } from '../data/projects';
import type { Project } from '../data/projects';

const domains = [
  { name: 'Cloud & platform', label: 'Cloud & platform', detail: 'Governed infrastructure, resilient delivery and policy-driven security.', icon: '☁', color: 'blue', nodes: ['Identity & policy', 'CI/CD guardrails', 'Cloud runtime'] },
  { name: 'Data & healthcare', label: 'Data & healthcare', detail: 'Reliable pipelines, evidence contracts and tenant-aware systems.', icon: '≋', color: 'green', nodes: ['Ingest & validate', 'Governed storage', 'Analytics & audit'] },
  { name: 'AI & automation', label: 'AI & automation', detail: 'Local inference, orchestration and human-controlled agents.', icon: '✳', color: 'purple', nodes: ['Orchestration', 'Model & tools', 'Approval & trace'] },
  { name: 'Full-stack', label: 'Full-stack products', detail: 'Interactive React experiences backed by real application workflows.', icon: '▣', color: 'amber', nodes: ['React experience', 'API & workflow', 'Data & edge'] },
];

export function Flow({ project }: { project: Project }) {
  return <div className="system-flow" aria-label="Conceptual architecture flow">{project.flow.map((node, i) => <div key={node} className="flow-stage"><span className="flow-node">{node}</span>{i < project.flow.length - 1 && <span className="flow-arrow" aria-hidden="true">→</span>}</div>)}</div>;
}

export function ProjectCard({ project, featured = false }: { project: Project; featured?: boolean }) {
  const domain = domains.find(d => d.name === project.category);
  return <Link to={'/projects/' + project.id} className={'work-card ' + (featured ? 'featured-card' : '')} data-color={domain?.color}>
    <div className="card-top"><span className="card-category"><i />{project.category}</span><span className="card-date">{project.date}</span></div>
    <div className="card-visual"><Flow project={project}/></div>
    <div className="card-content"><span className="project-status">{project.status}</span><h3>{project.title}</h3><p>{project.summary}</p><div className="tag-row">{project.stack.slice(0, 4).map(x => <span key={x}>{x}</span>)}</div></div>
    <div className="card-bottom">Explore project <span aria-hidden="true">↗</span></div>
  </Link>;
}

export default function Home() {
  const [domain, setDomain] = useState(domains[0]);
  const [filter, setFilter] = useState('All');
  const [query, setQuery] = useState('');
  const [expanded, setExpanded] = useState(false);
  const filtered = useMemo(() => projects.filter(p => (filter === 'All' || p.category === filter) && [p.title,p.category,p.summary,p.status,...p.stack].join(' ').toLowerCase().includes(query.trim().toLowerCase())), [filter, query]);
  const visible = expanded || filter !== 'All' || query.trim() ? filtered : filtered.slice(0, 8);
  const featured = ['mom-treasures','agent-world','conecta-studio'].map(id => projects.find(p => p.id === id)!);
  function selectFilter(value: string) { setFilter(value); setExpanded(false); }
  return <div className="portfolio-home">
    <section className="portfolio-wrap hero-section">
      <div className="hero-copy">
        <p className="eyebrow"><span className="signal-dot"/> ROBERT MCCRAY · ENGINEERING PORTFOLIO</p>
        <h1>Systems engineered<br className="desktop-break"/> <em>for what matters.</em></h1>
        <p className="hero-description">Cloud architecture, data engineering, AI systems and full-stack products. I turn complex requirements into secure, thoughtful software — from infrastructure to interface.</p>
        <div className="hero-actions"><a className="button button-primary" href="#work">Explore my work <span aria-hidden="true">↓</span></a><ResumeMenu className="hero-resume" label="Download résumé" /></div>
        <div className="hero-links"><a href="https://github.com/robert-mccray" target="_blank" rel="noreferrer">GitHub ↗</a><a href="https://linkedin.com/in/robert-mccray-467613195" target="_blank" rel="noreferrer">LinkedIn ↗</a><a href="mailto:mccrayrobert26@gmail.com">Email ↗</a></div>
      </div>
      <div className="domain-console" data-color={domain.color}>
        <div className="console-header"><span>ENGINEERING DOMAINS</span><span className="console-live"><i/> Interactive</span></div>
        <div className="domain-grid">{domains.map(d => <button type="button" key={d.name} className={'domain-tab '+(d.name===domain.name?'selected':'')} aria-pressed={d.name===domain.name} data-color={d.color} onClick={()=>setDomain(d)}><span className="domain-icon" aria-hidden="true">{d.icon}</span><span>{d.label}</span><span className="tab-arrow" aria-hidden="true">↗</span></button>)}</div>
        <div className="console-detail" key={domain.name}><span className="console-label">{domain.label}</span><p>{domain.detail}</p><div className="console-pipeline">{domain.nodes.map((node,i)=><div key={node}><span>{node}</span>{i<domain.nodes.length-1&&<span aria-hidden="true" className="pipeline-arrow">↓</span>}</div>)}</div><a href="#work" onClick={()=>selectFilter(domain.name)}>View related projects <span aria-hidden="true">→</span></a></div>
      </div>
    </section>
    <div className="portfolio-wrap stats-strip"><div><strong>{projects.length}</strong><span>Selected projects</span></div><div><strong>4</strong><span>Engineering domains</span></div><div><strong>3</strong><span>Cloud platforms: Azure, AWS, Cloudflare</span></div><div><strong>2026</strong><span>Updated December</span></div></div>
    <section className="portfolio-wrap section-block" id="featured"><div className="section-heading"><div><p className="eyebrow">RECENT BUILDS</p><h2>From concept to code.</h2></div><p>Three examples of the range — an edge commerce system, an agentic workbench, and a polished bilingual web experience.</p></div><div className="featured-grid">{featured.map(p=><ProjectCard key={p.id} project={p} featured/>)}</div></section>
    <section className="portfolio-wrap section-block" id="work"><div className="section-heading"><div><p className="eyebrow">PROJECT INDEX</p><h2>Explore the work.</h2></div><p>Applications, prototypes and architectural reference implementations. Filter by your area of interest.</p></div>
      <div className="work-controls"><div className="filter-list" aria-label="Project categories">{['All',...domains.map(d=>d.name)].map(d=><button key={d} type="button" onClick={()=>selectFilter(d)} aria-pressed={filter===d} className={filter===d?'active':''}>{d}</button>)}</div><label className="search-box"><span className="sr-only">Search projects</span><span aria-hidden="true">⌕</span><input type="search" placeholder="Search projects or stack" value={query} onChange={e=>setQuery(e.target.value)}/></label></div>
      <p className="results-label" aria-live="polite">Showing {visible.length} of {filtered.length} projects</p>
      {visible.length ? <div className="project-grid">{visible.map(p=><ProjectCard key={p.id} project={p}/>)}</div> : <div className="empty-state"><p>No matching projects.</p><button className="button button-secondary" type="button" onClick={()=>{setQuery('');selectFilter('All');}}>Clear filters</button></div>}
      {filter==='All'&&!query.trim()&&filtered.length>8&&<div className="center-action"><button className="button button-secondary" type="button" onClick={()=>setExpanded(x=>!x)}>{expanded?'Show fewer projects':'View all '+projects.length+' projects'} <span aria-hidden="true">{expanded?'↑':'↓'}</span></button></div>}
    </section>
    <section className="portfolio-wrap section-block" id="architecture"><div className="gallery-banner"><div><p className="eyebrow">ARCHITECTURE & EVIDENCE</p><h2>Go beneath the interface.</h2><p>Explore system diagrams, original deep dives, and the decisions behind the implementation.</p><div className="hero-actions"><Link to="/architecture" className="button button-primary">Architecture gallery ↗</Link><Link to="/engineering-evidence" className="button button-secondary">Measured results ↗</Link></div></div><div className="gallery-preview"><img src="/images/architecture/core-infra/Aegis-arc.png" alt="Aegis remediation system architecture" loading="lazy"/></div></div></section>
    <section className="portfolio-wrap section-block about-section" id="about"><div><p className="eyebrow">ABOUT ME</p><h2>Discipline meets design.</h2><p>I'm Robert McCray, a cloud and platform engineer with a background in professional football. I bring the preparation, teamwork and disciplined execution of the NFL into software engineering.</p><p>My work spans security-by-design, cloud-native platforms, data pipelines, local AI orchestration and product development. I care about systems that are maintainable, understandable and accountable.</p></div><div className="principle-grid"><article><h3>Identity first</h3><p>Define trust boundaries, least privilege and access controls from the start.</p></article><article><h3>Evidence by design</h3><p>Make data quality, architecture decisions and operational signals visible.</p></article><article><h3>Pragmatic delivery</h3><p>Choose the simplest architecture that meets the requirements. Measure and iterate.</p></article></div></section>
    <section className="portfolio-wrap section-block contact-block" id="contact"><div><p className="eyebrow">LET'S CONNECT</p><h2>Build something meaningful.</h2><p>I'm interested in cloud, data, platform, AI and full-stack engineering opportunities.</p></div><div className="hero-actions"><a className="button button-primary" href="mailto:mccrayrobert26@gmail.com">Get in touch ↗</a><a className="button button-secondary" href="https://linkedin.com/in/robert-mccray-467613195" target="_blank" rel="noreferrer">LinkedIn ↗</a></div></section>
  </div>;
}

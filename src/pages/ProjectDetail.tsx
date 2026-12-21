import { Link, useParams } from 'react-router-dom';
import { projects } from '../data/projects';
import { Flow, ProjectCard } from './Home';

export default function ProjectDetail() {
  const { id } = useParams();
  const project = projects.find(p => p.id === id);
  if (!project) return <div className="portfolio-wrap detail-page"><h1>Project not found.</h1><Link className="button button-primary" to="/#work">Back to all projects</Link></div>;
  const related = projects.filter(p=>p.category===project.category&&p.id!==id).slice(0,3);
  return <div className="portfolio-wrap detail-page">
    <Link to="/#work" className="back-link">← All projects</Link>
    <div className="detail-hero"><div><p className="eyebrow">{project.category} / {project.date}</p><h1>{project.title}</h1><p className="hero-description">{project.summary}</p><div className="tag-row">{project.stack.map(x=><span key={x}>{x}</span>)}</div></div><aside className="detail-meta"><span>PROJECT TYPE</span><strong>{project.status}</strong><span>SOURCE</span><strong>{project.repo?'Public repository':'Portfolio overview'}</strong>{project.repo&&<a href={'https://github.com/robert-mccray/'+project.repo} target="_blank" rel="noreferrer" className="button button-primary">View source ↗</a>}{project.legacy&&<Link to={project.legacy} className="button button-secondary">Original case study ↗</Link>}</aside></div>
    <section className="detail-section"><p className="eyebrow">SYSTEM DESIGN</p><h2>Architecture at a glance.</h2><div className="detail-flow"><Flow project={project}/></div><p>{project.design}</p></section>
    <div className="detail-pair"><article><p className="eyebrow">IMPLEMENTATION / EVIDENCE</p><h2>What's documented.</h2><p>{project.evidence}</p></article><article><p className="eyebrow">ENGINEERING DECISION</p><h2>Trade-offs.</h2><p>{project.tradeoff}</p></article></div>
    {project.image&&<section className="detail-section"><h2>Architecture diagram</h2><a href={project.image} target="_blank" rel="noreferrer" className="diagram-link"><img src={project.image} alt={project.title+' architecture diagram'} loading="lazy"/><span>Open full-size diagram ↗</span></a><p className="note">Original diagram from the architecture portfolio; AI-assisted visual documentation.</p></section>}
    <section className="detail-section"><h2>Related work</h2><div className="project-grid">{related.map(p=><ProjectCard key={p.id} project={p}/>)}</div></section>
  </div>;
}

import { Link } from 'react-router-dom';
import { projects } from '../data/projects';
import { ProjectCard } from './Home';

export default function ArchitectureGallery() {
  const diagrams=projects.filter(p=>p.image);
  const other=projects.filter(p=>!p.image&&['Cloud & platform','Data & healthcare','AI & automation'].includes(p.category));
  return <div className="portfolio-wrap detail-page"><Link to="/#work" className="back-link">← All projects</Link><p className="eyebrow">SYSTEMS & ARCHITECTURE</p><h1 className="gallery-title">Architecture gallery.</h1><p className="hero-description">Cloud topologies, data flows, identity controls and engineering decisions. Select one to inspect the architecture and its supporting case study.</p><p className="note mb-6">Original architectural diagrams were rendered with AI-assisted documentation based on architectural prompts; project flow previews are conceptual summaries, not deployed topology measurements.</p>
  <div className="gallery-grid">{diagrams.map(p=><Link key={p.id} className="gallery-card" to={'/projects/'+p.id}><img src={p.image} alt={p.title+' architecture'} loading="lazy"/><div><span>{p.category}</span><h3>{p.title}</h3><span>Explore architecture ↗</span></div></Link>)}</div>
  <section className="detail-section"><h2>More systems & reference designs</h2><div className="project-grid">{other.map(p=><ProjectCard project={p} key={p.id}/>)}</div></section></div>;
}

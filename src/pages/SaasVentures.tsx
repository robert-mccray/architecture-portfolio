import { Link } from 'react-router-dom';
import { projects } from '../data/projects';
import { ProjectCard } from './Home';
export default function SaasVentures() { return <div className="portfolio-wrap detail-page"><Link to="/#work" className="back-link">← All projects</Link><h1 className="gallery-title">Full-stack products & SaaS</h1><div className="project-grid">{projects.filter(p=>p.category==='Full-stack').map(p=><ProjectCard key={p.id} project={p}/>)}</div></div>; }

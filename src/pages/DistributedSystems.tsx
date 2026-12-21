import { Link } from 'react-router-dom';
import { projects } from '../data/projects';
import { ProjectCard } from './Home';
export default function DistributedSystems() { return <div className="portfolio-wrap detail-page"><Link to="/#work" className="back-link">← All projects</Link><h1 className="gallery-title">Distributed systems</h1><div className="project-grid">{projects.filter(p=>p.category==='Cloud & platform' || p.id==='sentinel-risk' || p.id==='fiftytwo-labs').map(p=><ProjectCard key={p.id} project={p}/>)}</div></div>; }

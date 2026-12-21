import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';

export default function Header() {
  const location = useLocation();
  const [open,setOpen] = useState(false);
  const links = [{label:'Work',to:'/#work'},{label:'Architecture',to:'/architecture'},{label:'About',to:'/#about'},{label:'Contact',to:'/#contact'}];
  return <header className="portfolio-header"><div className="portfolio-wrap nav-inner">
    <Link to="/" className="brand" onClick={()=>setOpen(false)}><span className="brand-mark">RM<span>.</span></span><span className="brand-name">Robert McCray<small>ENGINEERING & DESIGN</small></span></Link>
    <nav className={'portfolio-nav '+(open?'nav-open':'')} aria-label="Main navigation">{links.map(item=><Link key={item.to} to={item.to} onClick={()=>setOpen(false)} className={location.pathname+location.hash===item.to?'nav-active':''}>{item.label}</Link>)}<a className="mobile-resume" href="/resume.pdf" target="_blank" rel="noreferrer">Résumé ↗</a></nav>
    <div className="nav-actions"><a href="/resume.pdf" target="_blank" rel="noreferrer" className="nav-resume">Résumé ↗</a><button className="menu-button" type="button" aria-label={open?'Close navigation':'Open navigation'} aria-expanded={open} onClick={()=>setOpen(x=>!x)}>{open?'Close':'Menu'}</button></div>
  </div></header>;
}

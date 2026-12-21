import { useState } from 'react';
import ResumeMenu from './ResumeMenu';
import { Link, useLocation } from 'react-router-dom';

export default function Header() {
  const location = useLocation();
  const [open,setOpen] = useState(false);
  const links = [{label:'Work',to:'/#work'},{label:'Architecture',to:'/architecture'},{label:'Evidence',to:'/engineering-evidence'},{label:'About',to:'/#about'},{label:'Contact',to:'/#contact'}];
  return <header className="portfolio-header"><div className="portfolio-wrap nav-inner">
    <Link to="/" className="brand" onClick={()=>setOpen(false)}><span className="brand-mark">RM<span>.</span></span><span className="brand-name">Robert McCray<small>ENGINEERING & DESIGN</small></span></Link>
    <nav className={'portfolio-nav '+(open?'nav-open':'')} aria-label="Main navigation">{links.map(item=><Link key={item.to} to={item.to} onClick={()=>setOpen(false)} className={location.pathname+location.hash===item.to?'nav-active':''}>{item.label}</Link>)}<ResumeMenu className="mobile-resume" /></nav>
    <div className="nav-actions"><ResumeMenu className="nav-resume" /><button className="menu-button" type="button" aria-label={open?'Close navigation':'Open navigation'} aria-expanded={open} onClick={()=>setOpen(x=>!x)}>{open?'Close':'Menu'}</button></div>
  </div></header>;
}

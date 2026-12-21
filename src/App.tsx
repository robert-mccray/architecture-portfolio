import { BrowserRouter as Router, Routes, Route, Link, useLocation } from 'react-router-dom';
import { useEffect } from 'react';
import ProjectDetail from './pages/ProjectDetail';
import Header from './components/Header';

// Hub Pages (Domain Overviews & Gallery)
import Home from './pages/Home';
import EngineeringEvidence from './pages/EngineeringEvidence';
import AiGuardrails from './pages/AiGuardrails';
import CoreInfrastructure from './pages/CoreInfrastructure';
import PlatformFinops from './pages/PlatformFinops';
import DistributedSystems from './pages/DistributedSystems';
import HealthcareCompliance from './pages/HealthcareCompliance';
import SaasVentures from './pages/SaasVentures';
import ArchitectureGallery from './pages/ArchitectureGallery';


// Spoke Pages (Deep-Dive Case Studies)
import FinopsProxy from './pages/case-studies/FinopsProxy';
import SentinelIdp from './pages/case-studies/SentinelIdp';
import DataLineage from './pages/case-studies/DataLineage';
import AegisEngine from './pages/case-studies/AegisEngine';
import SreBot from './pages/case-studies/SreBot';
import MhdPlatform from './pages/case-studies/MhdPlatform.tsx';
import LivingCare from './pages/case-studies/LivingCare';
import FinopsRouter from './pages/case-studies/FinopsRouter';
import IdentityMesh from './pages/case-studies/IdentityMesh';
import QuantTrading from './pages/case-studies/QuantTrading';

function ScrollManager() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (hash) {
      const target = document.getElementById(hash.slice(1));
      if (target) target.scrollIntoView();
    } else window.scrollTo(0, 0);
  }, [pathname, hash]);
  return null;
}

function App() {
  return (
    <Router>
      <div className="min-h-screen flex flex-col">
        <ScrollManager />
        <Header />
        <main className="flex-grow">
          <Routes>
            {/* Hub Routes */}
            <Route path="/" element={<Home />} />
            <Route path="/engineering-evidence" element={<EngineeringEvidence />} />
            <Route path="/projects/:id" element={<ProjectDetail />} />
            <Route path="/ai-guardrails" element={<AiGuardrails />} />
            <Route path="/core-infra" element={<CoreInfrastructure />} />
            <Route path="/platform-finops" element={<PlatformFinops />} />
            <Route path="/distributed-systems" element={<DistributedSystems />} />
            <Route path="/healthcare" element={<HealthcareCompliance />} />
            <Route path="/saas" element={<SaasVentures />} />
            <Route path="/architecture" element={<ArchitectureGallery />} />

            {/* Spoke Routes (Case Studies) */}
            <Route path="/case-studies/finops-proxy" element={<FinopsProxy />} />
            <Route path="/case-studies/sentinel-idp" element={<SentinelIdp />} />
            <Route path="/case-studies/data-lineage" element={<DataLineage />} />
            <Route path="/case-studies/aegis-engine" element={<AegisEngine />} />
            <Route path="/case-studies/sre-bot" element={<SreBot />} />
            <Route path="/case-studies/mhd-platform" element={<MhdPlatform />} />
            <Route path="/case-studies/living-care" element={<LivingCare />} />
            <Route path="/case-studies/finops-router" element={<FinopsRouter />} />
            <Route path="/case-studies/identity-mesh" element={<IdentityMesh />} />
            <Route path="/case-studies/quant-trading" element={<QuantTrading />} />
            <Route path="*" element={<div className="portfolio-wrap detail-page"><h1>Page not found.</h1><Link to="/" className="button button-primary">Return home</Link></div>} />
          </Routes>
        </main>
        <footer className="portfolio-footer"><div className="portfolio-wrap footer-inner"><span>© {new Date().getFullYear()} Robert McCray · Cloud, data, AI & full-stack engineering</span><div className="footer-links"><a href="https://github.com/robert-mccray" target="_blank" rel="noreferrer">GitHub ↗</a><a href="https://linkedin.com/in/robert-mccray-467613195" target="_blank" rel="noreferrer">LinkedIn ↗</a><a href="mailto:mccrayrobert26@gmail.com">Email ↗</a></div></div></footer>
      </div>
    </Router>
  );
}

export default App;
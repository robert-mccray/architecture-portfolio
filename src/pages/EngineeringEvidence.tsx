import { useState } from 'react';
import { Link } from 'react-router-dom';
import './engineering-evidence.css';

const source = 'https://github.com/robert-mccray/FiftyTwoLabs/blob/main/engineering_lab/measured-results.md';
const evidence = [
  {category:'AI',title:'Qwen 2.5 local evaluation',metric:'6 / 6',label:'exact JSON tasks matched',detail:'Real local Ollama. Phi 3.5 matched 4/6 and Llama 3.1 8B matched 3/6 (5 completed). One six-task fixture; not a universal model ranking.'},
  {category:'AI',title:'Lexical retrieval baseline',metric:'78.57%',label:'Recall@3',detail:'14 labeled synthetic queries, 12 documents; 28.57% precision and 0.75 MRR. Repeated twice with identical quality. No embedding claim.'},
  {category:'Platform',title:'Kubernetes recovery',metric:'11.938 s',label:'replacement pod ready',detail:'Kind fixture deployment: 7.904 s; 2 ready replicas and a replacement pod UID verified. Local single-node cluster, not managed cloud recovery.'},
  {category:'Data',title:'SQLite recovery',metric:'9.7 ms',label:'restore duration',detail:'1,000 synthetic rows restored and reconciled; local database backup/restore only.'},
  {category:'Data',title:'Decision Evidence Layer',metric:'46,847',label:'records / second',detail:'100,000 synthetic JSONL records processed, 90,000 accepted and 10,000 rejected; validation 1.588 s plus curation 0.547 s. One local run.'},
  {category:'Platform',title:'Loopback load benchmark',metric:'3.653 ms',label:'p95 latency',detail:'100 requests, 8 concurrent workers, zero failures and 2,124.37 requests/s. Local fixture only; no production traffic.'},
  {category:'Data',title:'Synthetic ingestion',metric:'642,888',label:'records / second',detail:'10,000 records: 9,028 accepted, 589 invalid and 383 duplicates. SQLite fixture throughput, not distributed Spark.'},
  {category:'Security',title:'Access boundary',metric:'5 / 5',label:'checks passed',detail:'Fixture authorization boundaries; not an independent security audit.'},
  {category:'AI',title:'Offline agent runtime',metric:'4 / 4',label:'checks passed',detail:'Deterministic fake-provider behavior, not live generative model evaluation.'},
  {category:'Security',title:'Cryptographic RAG ledger',metric:'3 / 3',label:'selected tests passed',detail:'Pinned repository test suite, local execution; not a proof of full production integrity.'},
  {category:'AI',title:'Chief AI',metric:'3 / 3',label:'selected Go tests passed',detail:'Internal core suite; 11.614 s wall time includes compilation.'},
  {category:'AI',title:'52-AI',metric:'1 / 1',label:'selected Go test passed',detail:'Human-in-the-loop package; 16.100 s wall time includes compilation.'},
  {category:'Security',title:'Zero Trust Agentic Broker',metric:'4 / 4',label:'selected tests passed',detail:'Local Python unittest suite, 0.823 s wall time.'},
];
const filters=['All','Platform','Data','AI','Security'];
export default function EngineeringEvidence(){
 const [filter,setFilter]=useState('All');
 return <div className="portfolio-wrap detail-page evidence-page">
 <Link to="/" className="button button-secondary">← Portfolio</Link>
 <p className="eyebrow">ENGINEERING EVIDENCE · DEC 21, 2026</p><h1>Systems, measured.</h1>
 <p className="evidence-intro">Repeatable experiments across cloud-native recovery, data pipelines, trust boundaries and agent systems. Results are actual local laboratory observations, with scope and limitations attached.</p>
 <div className="hero-actions"><a className="button button-primary" href={source} target="_blank" rel="noreferrer">Measurement log ↗</a><a className="button button-secondary" href="https://fiftytwolabs.pages.dev/engineering-lab" target="_blank" rel="noreferrer">Engineering lab ↗</a></div>
 <div className="evidence-filters" aria-label="Filter evidence">{filters.map(f=><button key={f} type="button" aria-pressed={filter===f} onClick={()=>setFilter(f)}>{f}</button>)}</div>
 <div className="evidence-grid">{evidence.filter(e=>filter==='All'||e.category===filter).map(e=><article className="evidence-card" key={e.title}><p className="eyebrow">{e.category}</p><h2>{e.title}</h2><div className="evidence-value">{e.metric}</div><p className="evidence-label">{e.label}</p><p>{e.detail}</p></article>)}</div>
 <section className="evidence-method"><h2>What this establishes</h2><p>Observed local behavior under documented workloads, not production SLAs, security certification or enterprise scale. The lab preserves timestamped evidence separately from its visualizations. Source revisions and experiment details are tracked in the measurement log.</p><p>Databricks serverless execution and embedding-model retrieval remain pending verified runs.</p></section>
 </div>
}

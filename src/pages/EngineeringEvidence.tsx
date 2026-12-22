import { useState } from 'react';
import { Link } from 'react-router-dom';
import './engineering-evidence.css';

const source = 'https://github.com/robert-mccray/FiftyTwoLabs/blob/main/engineering_lab/measured-results.md';
const evidence = [
  {category:'Data',title:'NFL persistent Delta lakehouse',metric:'4,563',label:'Silver records across two weeks',detail:'Real public 2024 NFL play-by-play on Databricks serverless: 5,461 Bronze records, 898 quarantined, 794 eligible third-down plays. Four Delta tables verified; identical Week 1 batch rerun retained counts. Workspace notebook revision not recorded.'},
  {category:'Platform',title:'Kind scale-out and rollback',metric:'11.082 s',label:'three replicas ready',detail:'Dedicated local Kind fixture; failed revision detected in 20.083 s, rollback wall duration 0.195 s, three ready replicas verified. Not a user-facing outage or managed-cloud RTO test.'},
  {category:'AI',title:'Local embedding retrieval',metric:'96.43%',label:'Recall@3',detail:'Real mxbai-embed-large retrieval: 14 labeled queries, 12 synthetic documents, 1.0 MRR and 100% top-one hit rate. Two runs returned identical quality; lexical recall was 78.57%. Not broad RAG quality.'},
  {category:'Data',title:'Databricks Spark scouting',metric:'109,411',label:'Bronze records',detail:'Actual serverless Spark execution, synthetic input. 94,117 Silver records, 23,529 eligible Gold plays and reconciliation passed. Screenshot-observed synthetic baseline, separate from the persistent public-data runs.'},
  {category:'AI',title:'Runtime integration load',metric:'200 / 200',label:'runs completed and persisted',detail:'Eight independent local state stores, fake provider, zero failures; 271.69 runs/s and 50.663 ms p95 in the latest pinned local benchmark. Not live inference or HTTP production load.'},
  {category:'Platform',title:'Monitoring health',metric:'2 / 2',label:'local health checks passed',detail:'Prometheus exporter scrape and Grafana database health passed. No availability SLA or long-term uptime claim.'},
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
 <p className="evidence-intro">Repeatable experiments across cloud-native recovery, data pipelines, trust boundaries and agent systems. Results are actual local and Databricks laboratory observations, with scope and limitations attached.</p>
 <div className="hero-actions"><a className="button button-primary" href={source} target="_blank" rel="noreferrer">Measurement log ↗</a><a className="button button-secondary" href="https://fiftytwolabs.pages.dev/engineering-lab" target="_blank" rel="noreferrer">Engineering lab ↗</a></div>
 <div className="evidence-filters" aria-label="Filter evidence">{filters.map(f=><button key={f} type="button" aria-pressed={filter===f} onClick={()=>setFilter(f)}>{f}</button>)}</div>
 <div className="evidence-grid">{evidence.filter(e=>filter==='All'||e.category===filter).map(e=><article className="evidence-card" key={e.title}><p className="eyebrow">{e.category}</p><h2>{e.title}</h2><div className="evidence-value">{e.metric}</div><p className="evidence-label">{e.label}</p><p>{e.detail}</p></article>)}</div>
 <section className="evidence-method"><h2>What this establishes</h2><p>Observed local behavior under documented workloads, not production SLAs, security certification or enterprise scale. The lab preserves timestamped evidence separately from its visualizations. Source revisions and experiment details are tracked in the measurement log.</p><p>Persistent public-data Delta and advanced local Kind results are measured. Full vulnerability scanner execution and dashboard panel rendering remain unverified.</p></section>
 </div>
}

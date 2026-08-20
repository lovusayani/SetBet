import { Link } from 'framework7-react';
import { BarChart3, CircleHelp, Crosshair, History, ListFilter, Radio, Sparkles } from 'lucide-react';
import { AppScreen } from '../components/navigation/AppScreen';
import './KolkataFFPage.css';

export type KolkataFFTab = 'results' | 'single' | 'patti' | 'chart' | 'history' | 'how-to-play';

const bazis = [
  { name: '1st Bazi', short: '1st', time: '10:20 AM', patti: '589', single: '2' },
  { name: '2nd Bazi', short: '2nd', time: '11:50 AM', patti: '489', single: '1' },
  { name: '3rd Bazi', short: '3rd', time: '01:20 PM', patti: '127', single: '0' },
  { name: '4th Bazi', short: '4th', time: '02:50 PM', patti: '159', single: '5' }
];

const chartRows = [
  { date: '19 Aug', values: ['589-2', '489-1', '127-0', '159-5'] },
  { date: '18 Aug', values: ['340-7', '812-1', '256-3', '901-0'] },
  { date: '17 Aug', values: ['678-1', '234-9', '590-4', '445-3'] },
  { date: '16 Aug', values: ['123-6', '789-4', '367-6', '812-1'] },
  { date: '15 Aug', values: ['901-0', '456-5', '234-9', '678-1'] }
];

const historyRows = [
  ['18 August 2026', '901-0'], ['17 August 2026', '445-3'], ['16 August 2026', '812-1'],
  ['15 August 2026', '678-1'], ['14 August 2026', '590-4'], ['13 August 2026', '234-9']
];

const tabs = [
  { key: 'single', label: 'Single Digit', icon: ListFilter, href: '/kolkata-ff/single/' },
  { key: 'patti', label: 'Patti', icon: Crosshair, href: '/kolkata-ff/patti/' },
  { key: 'chart', label: 'FF Chart', icon: BarChart3, href: '/kolkata-ff/chart/' },
  { key: 'history', label: 'FF History', icon: History, href: '/kolkata-ff/history/' }
] as const;

function ResultsView() {
  return <section className="sb-kff__view">
    <header className="sb-kff__center"><h2>Kolkata Fatafat Live Result</h2><p>Today's Results: 19 August 2026</p><span className="sb-kff__tips"><i /> TIPS</span></header>
    <div className="sb-kff__live"><span><i /> LIVE</span><strong>8th Bazi</strong><small>08:50 PM</small><b>Awaited</b></div>
    <div className="sb-kff__bazi-grid">{bazis.map(bazi => <article key={bazi.name}><header><strong>{bazi.name}</strong><time>{bazi.time}</time></header><span>Patti</span><b>{bazi.patti}</b><span>Single</span><em>{bazi.single}</em></article>)}</div>
  </section>;
}

function SingleView() {
  const hits = new Set(bazis.map(bazi => bazi.single));
  return <section className="sb-kff__view"><h2>Today's Single Digit Results</h2><div className="sb-kff__digits">{Array.from({ length: 10 }, (_, digit) => <div className={hits.has(String(digit)) ? 'is-hit' : ''} key={digit}>{digit}</div>)}</div><div className="sb-kff__rows">{bazis.map(bazi => <article key={bazi.name}><strong>{bazi.name}</strong><time>{bazi.time}</time><b>{bazi.single}</b></article>)}</div></section>;
}

function PattiView() {
  return <section className="sb-kff__view"><h2>Today's Patti Results</h2><div className="sb-kff__patti-list">{bazis.map(bazi => <article key={bazi.name}><div><strong>{bazi.name}</strong><time>{bazi.time}</time></div><b>{bazi.patti}</b></article>)}</div></section>;
}

function ChartView() {
  return <section className="sb-kff__view"><h2>FF Chart — Last 5 Days</h2><div className="sb-kff__chart"><header><span>DATE</span>{bazis.map(bazi => <span key={bazi.short}>{bazi.short}</span>)}</header>{chartRows.map(row => <div key={row.date}><strong>{row.date}</strong>{row.values.map((value, index) => <b key={`${row.date}-${index}`}>{value}</b>)}</div>)}</div></section>;
}

function HistoryView() {
  return <section className="sb-kff__view"><h2>FF History</h2><div className="sb-kff__history">{historyRows.map(([date, final]) => <article key={date}><span><strong>{date}</strong><small>Final Result</small></span><b>{final}</b></article>)}</div></section>;
}

function HowToPlayView() {
  const steps = [
    ['Choose a Bazi', 'Select the round you want to follow before its scheduled closing time.'],
    ['Pick your entry', 'Choose a Single digit from 0–9 or a valid three-digit Patti.'],
    ['Review the details', 'Check the Bazi, selection, and entry details carefully before continuing.'],
    ['Follow the result', 'Return to Live Results after the scheduled time to see the published outcome.']
  ];
  return <section className="sb-kff__view sb-kff__how"><div className="sb-kff__how-intro"><CircleHelp size={31} /><h2>How To Play Kolkata FF</h2><p>A simple guide to understanding the screens and published results.</p></div>{steps.map(([title, detail], index) => <article key={title}><b>{index + 1}</b><div><strong>{title}</strong><p>{detail}</p></div></article>)}<aside><Sparkles size={18} /><p>Play responsibly. Results and timings shown here follow the supplied product design and are demonstration data.</p></aside></section>;
}

export function KolkataFFPage({ tab }: { tab: KolkataFFTab }) {
  return <AppScreen pageName={`kolkata-ff-${tab}`} contentClassName="sb-kff" showDock={false}>
    <Link className={`sb-kff__results-link ${tab === 'results' ? 'is-active' : ''}`} href="/kolkata-ff/"><span><Radio size={21} /></span><strong>FF Results</strong></Link>
    <nav className="sb-kff__tabs" aria-label="Kolkata FF sections">{tabs.map(({ key, label, icon: Icon, href }) => <Link className={tab === key ? 'is-active' : ''} href={href} key={key}><Icon size={19} /><span>{label}</span></Link>)}</nav>
    <Link className={tab === 'how-to-play' ? 'sb-kff__help is-active' : 'sb-kff__help'} href="/kolkata-ff/how-to-play/"><CircleHelp size={16} /> How To Play</Link>
    {tab === 'results' && <ResultsView />}{tab === 'single' && <SingleView />}{tab === 'patti' && <PattiView />}{tab === 'chart' && <ChartView />}{tab === 'history' && <HistoryView />}{tab === 'how-to-play' && <HowToPlayView />}
  </AppScreen>;
}

import { Surface } from '@cladd-ui/react';
import { Activity, ArrowDownRight, ArrowUpRight, CircleDollarSign, UsersRound, WalletCards } from 'lucide-react';

const metrics = [
  { label: 'Total players', value: '—', trend: 'Awaiting API', icon: UsersRound },
  { label: 'Transactions today', value: '—', trend: 'Awaiting API', icon: WalletCards },
  { label: 'Published results', value: '—', trend: 'Awaiting API', icon: Activity },
  { label: 'Wallet volume', value: '—', trend: 'Awaiting API', icon: CircleDollarSign }
];

export function DashboardPage() {
  return <><header className="admin-page-head"><div><span>OVERVIEW</span><h1>Dashboard</h1><p>Operational health and platform activity at a glance.</p></div><div className="admin-live"><i /> System foundation</div></header><section className="admin-metrics">{metrics.map(({ label, value, trend, icon: Icon }) => <Surface level={2} outline className="admin-metric" key={label}><div><span>{label}</span><strong>{value}</strong><small>{trend}</small></div><Icon size={21} /></Surface>)}</section><section className="admin-dashboard-grid"><Surface level={2} outline className="admin-panel"><div className="admin-panel__head"><div><span>PLATFORM ACTIVITY</span><h2>Activity trend</h2></div><select aria-label="Activity period"><option>Last 7 days</option><option>Last 30 days</option></select></div><div className="admin-chart-placeholder"><div className="admin-chart-bars">{[34,52,46,72,62,84,68].map((height,index) => <i style={{ height:`${height}%` }} key={index} />)}</div><span>Analytics will connect to privileged admin APIs.</span></div></Surface><Surface level={2} outline className="admin-panel"><div className="admin-panel__head"><div><span>RECENT EVENTS</span><h2>Operations feed</h2></div></div><div className="admin-event-list"><article><ArrowUpRight size={17} /><span><strong>Results publishing</strong><small>Server workflow placeholder</small></span><b>Ready</b></article><article><ArrowDownRight size={17} /><span><strong>Wallet review</strong><small>Permission boundary prepared</small></span><b>Ready</b></article><article><Activity size={17} /><span><strong>Audit capture</strong><small>Route and data contract prepared</small></span><b>Ready</b></article></div></Surface></section></>;
}

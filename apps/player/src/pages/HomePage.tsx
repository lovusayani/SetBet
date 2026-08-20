import { f7 } from 'framework7-react';
import {
  ArrowDownLeft,
  ArrowRight,
  ArrowUpRight,
  BarChart3,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  CircleDollarSign,
  Crown,
  Gift,
  History,
  Menu,
  MessageCircle,
  ShieldCheck,
  Sparkles,
  Star,
  Trophy,
  WalletCards
} from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { AppScreen } from '../components/navigation/AppScreen';
import { getCurrentUser } from '../services/auth';
import './HomePage.css';

const promos = [
  { eyebrow: 'Weekend Boost', title: 'Earn 2x bonus coins today', icon: Sparkles },
  { eyebrow: 'Lottery Launch', title: 'Play the new daily lottery draw', icon: Crown }
];

const games = [
  { name: 'Golden Wheel', icon: CircleDollarSign },
  { name: 'Diamond Rush', icon: Sparkles },
  { name: 'Royal Dice', icon: Crown },
  { name: 'High Card', icon: Trophy }
];

const winners = [
  ['Payel B.', '₹162,709'],
  ['Rajkumar G.', '₹33,108'],
  ['Rahul A.', '₹2,166'],
  ['Sandip S.', '₹2,045'],
  ['Raj K.', '₹1,449']
];

const liveWinners = [
  ['Payel B.', 'Andar Bahar', '₹19', '4 minutes ago'],
  ['Aman K.', 'Teen Patti', '₹340', '6 minutes ago'],
  ['Priya S.', 'Andar Bahar', '₹85', '9 minutes ago'],
  ['Vikram T.', 'Teen Patti', '₹1,250', '12 minutes ago']
];

const recentResults = [
  { game: 'Golden Wheel', time: 'Today 4:12 PM', amount: '+$128.50', win: true },
  { game: 'Royal Dice', time: 'Today 2:47 PM', amount: '-$40.00', win: false },
  { game: 'Diamond Rush', time: 'Yesterday 9:03 PM', amount: '+$75.00', win: true }
];

function navigate(path: string) {
  f7.views.main?.router.navigate(path);
}

export function HomePage() {
  const [username, setUsername] = useState('Player');
  const [bannerIndex, setBannerIndex] = useState(0);
  const [category, setCategory] = useState<'andar' | 'teen'>('andar');
  const [toast, setToast] = useState('');
  const gameTrack = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let mounted = true;
    getCurrentUser().then(({ user }) => {
      if (mounted && user?.username) setUsername(user.username);
    }).catch(() => undefined);
    return () => { mounted = false; };
  }, []);

  useEffect(() => {
    if (!toast) return;
    const timer = window.setTimeout(() => setToast(''), 2200);
    return () => window.clearTimeout(timer);
  }, [toast]);

  const notify = (message: string) => setToast(message);
  const scrollGames = (direction: number) => gameTrack.current?.scrollBy({ left: direction * 170, behavior: 'smooth' });
  const PromoIcon = promos[bannerIndex].icon;

  return (
    <AppScreen pageName="home" activeDock="home" contentClassName="sb-home sb-home-page">

        <section className="sb-home__welcome sb-glass" aria-label="Account welcome">
          <div><span>Welcome back</span><strong>Hi, {username}</strong></div>
          <button type="button" onClick={() => notify('Rewards are coming soon')}><Star size={15} fill="currentColor" /> Rewards</button>
        </section>

        <div className="sb-home__primary-actions">
          <button className="sb-home__gold-button" type="button" onClick={() => navigate('/wallet/')}><WalletCards size={18} /> Deposit</button>
          <button className="sb-home__glass-button" type="button" onClick={() => notify('Support will be available shortly')}><MessageCircle size={18} /> Support</button>
        </div>

        <section className="sb-home__quick-actions" aria-label="Quick actions">
          {[
            { label: 'Deposit', icon: ArrowDownLeft, action: () => navigate('/wallet/') },
            { label: 'Withdraw', icon: ArrowUpRight, action: () => navigate('/wallet/') },
            { label: 'Results', icon: BarChart3, action: () => navigate('/results/') },
            { label: 'Rewards', icon: Gift, action: () => notify('Rewards are coming soon') }
          ].map(({ label, icon: Icon, action }) => <button type="button" onClick={action} key={label}><span><Icon size={21} /></span>{label}</button>)}
        </section>

        <section className="sb-home__promo" aria-roledescription="carousel" aria-label="Promotions">
          <div className="sb-home__promo-copy"><span>{promos[bannerIndex].eyebrow}</span><strong>{promos[bannerIndex].title}</strong></div>
          <PromoIcon className="sb-home__promo-icon" size={54} strokeWidth={1.25} aria-hidden="true" />
          <button type="button" aria-label="Next promotion" onClick={() => setBannerIndex((bannerIndex + 1) % promos.length)}><ArrowRight size={19} /></button>
          <div className="sb-home__promo-dots" aria-hidden="true">{promos.map((promo, index) => <i className={index === bannerIndex ? 'is-active' : ''} key={promo.eyebrow} />)}</div>
        </section>

        <section className="sb-home__play">
          <div><span>READY TO PLAY?</span><h1>Play Now</h1><p>Start a round and put your instincts to the test.</p></div>
          <button type="button" onClick={() => navigate('/games/')} aria-label="Open games"><ArrowRight size={22} /></button>
          <Crown className="sb-home__play-art" size={108} strokeWidth={1} aria-hidden="true" />
        </section>

        <section className="sb-home__section">
          <div className="sb-home__section-head"><div><span>CURATED FOR YOU</span><h2>Exclusive Games</h2></div><div className="sb-home__arrows"><button type="button" aria-label="Previous games" onClick={() => scrollGames(-1)}><ChevronLeft size={18} /></button><button type="button" aria-label="Next games" onClick={() => scrollGames(1)}><ChevronRight size={18} /></button></div></div>
          <div className="sb-home__game-track" ref={gameTrack}>
            {games.map(({ name, icon: Icon }) => <button type="button" className="sb-home__game" onClick={() => notify(`${name} is coming soon`)} key={name}><span className="sb-home__game-art"><Icon size={42} strokeWidth={1.2} /><i>EXCLUSIVE</i></span><strong>{name}</strong><small>Play now <ArrowRight size={12} /></small></button>)}
          </div>
        </section>

        <div className="sb-home__tabs" role="tablist" aria-label="Game category"><button className={category === 'andar' ? 'is-active' : ''} type="button" role="tab" aria-selected={category === 'andar'} onClick={() => setCategory('andar')}>Andar Bahar</button><button className={category === 'teen' ? 'is-active' : ''} type="button" role="tab" aria-selected={category === 'teen'} onClick={() => setCategory('teen')}>Teen Patti</button></div>

        <section className="sb-home__winners sb-glass">
          <div className="sb-home__section-head"><div><span>LEADERBOARD</span><h2>Today’s Top Winners</h2></div><Trophy size={22} /></div>
          <div className="sb-home__winner-list">{winners.map(([name, amount], index) => <div key={name}><b>{index + 1}</b><span>{name}<small>{category === 'andar' ? 'Andar Bahar' : 'Teen Patti'}</small></span><strong>{amount}</strong></div>)}</div>
        </section>

        <section className="sb-home__section">
          <div className="sb-home__section-head"><div><span>HAPPENING NOW</span><h2>Live Winners</h2></div><i className="sb-home__live-dot" aria-label="Live" /></div>
          <div className="sb-home__live-track">{liveWinners.map(([name, game, amount, time]) => <article className="sb-home__live-card sb-glass" key={`${name}-${amount}`}><div><span>{name.charAt(0)}</span><strong>{name}<small>{game}</small></strong></div><b>{amount}</b><time>{time}</time></article>)}</div>
        </section>

        <section className="sb-home__trust sb-glass"><ShieldCheck size={34} strokeWidth={1.4} /><div><span>SECURE. FAIR. RESPONSIBLE.</span><h2>Why Aureum is India’s Trusted Gaming Destination</h2><p>Built for transparent play, quick support, and a secure experience you can rely on every day.</p><button type="button" onClick={() => notify('Trust and safety details are coming soon')}>Learn more <ArrowRight size={14} /></button></div></section>

        <section className="sb-home__section sb-home__recent">
          <div className="sb-home__section-head"><div><span>YOUR ACTIVITY</span><h2>Recent Results</h2></div><button type="button" onClick={() => navigate('/results/')}>View all</button></div>
          <div className="sb-home__result-list">{recentResults.map(({ game, time, amount, win }) => <article className="sb-glass" key={`${game}-${time}`}><span className={win ? 'is-win' : 'is-loss'}>{win ? <CheckCircle2 size={18} /> : <History size={18} />}</span><strong>{game}<small>{time}</small></strong><b className={win ? 'is-win' : 'is-loss'}>{amount}</b></article>)}</div>
        </section>
      <div className={`sb-home__toast ${toast ? 'is-visible' : ''}`} role="status"><Menu size={15} />{toast}</div>
    </AppScreen>
  );
}

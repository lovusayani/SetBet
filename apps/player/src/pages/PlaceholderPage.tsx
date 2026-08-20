import { Construction } from 'lucide-react';
import { AppScreen } from '../components/navigation/AppScreen';

type PlaceholderPageProps = { title: string };

export function PlaceholderPage({ title }: PlaceholderPageProps) {
  const active = title.toLowerCase() as 'games' | 'results' | 'wallet' | 'profile';
  return (
    <AppScreen pageName={title.toLowerCase()} activeDock={active}>
      <section className="placeholder-card glass-panel">
        <Construction aria-hidden="true" size={32} strokeWidth={1.5} />
        <h2>{title} placeholder</h2>
        <p>This route is ready for the next product implementation phase.</p>
      </section>
    </AppScreen>
  );
}

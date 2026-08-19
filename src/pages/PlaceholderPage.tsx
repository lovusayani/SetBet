import { Page, Navbar, Block } from 'framework7-react';
import { Construction } from 'lucide-react';

type PlaceholderPageProps = { title: string };

export function PlaceholderPage({ title }: PlaceholderPageProps) {
  return (
    <Page name={title.toLowerCase()}>
      <Navbar title={title} large largeTransparent />
      <Block strong inset className="placeholder-card glass-panel">
        <Construction aria-hidden="true" size={32} strokeWidth={1.5} />
        <h2>{title} placeholder</h2>
        <p>This route is ready for the next product implementation phase.</p>
      </Block>
    </Page>
  );
}

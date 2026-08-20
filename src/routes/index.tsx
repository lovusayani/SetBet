import { PlaceholderPage } from '../pages/PlaceholderPage';
import { DesignSystemPreview } from '../pages/DesignSystemPreview';
import { LoginPage } from '../pages/LoginPage';
import { RegistrationPage } from '../pages/RegistrationPage';
import { HomePage } from '../pages/HomePage';
import { KolkataFFPage } from '../pages/KolkataFFPage';
import { ProfilePage } from '../pages/ProfilePage';
import { SettingsPage } from '../pages/SettingsPage';

export const appRoutes = [
  { path: '/', component: () => <HomePage /> },
  { path: '/design-system/', component: () => <DesignSystemPreview /> },
  { path: '/login/', component: () => <LoginPage /> },
  { path: '/registration/', component: () => <RegistrationPage /> },
  { path: '/games/', component: () => <PlaceholderPage title="Games" /> },
  { path: '/results/', component: () => <PlaceholderPage title="Results" /> },
  { path: '/wallet/', component: () => <PlaceholderPage title="Wallet" /> },
  { path: '/profile/', component: () => <ProfilePage /> },
  { path: '/settings/', component: () => <SettingsPage /> },
  { path: '/kolkata-ff/', component: () => <KolkataFFPage tab="results" /> },
  { path: '/kolkata-ff/single/', component: () => <KolkataFFPage tab="single" /> },
  { path: '/kolkata-ff/patti/', component: () => <KolkataFFPage tab="patti" /> },
  { path: '/kolkata-ff/chart/', component: () => <KolkataFFPage tab="chart" /> },
  { path: '/kolkata-ff/history/', component: () => <KolkataFFPage tab="history" /> },
  { path: '/kolkata-ff/how-to-play/', component: () => <KolkataFFPage tab="how-to-play" /> },
  { path: '(.*)', component: () => <PlaceholderPage title="Not found" /> }
];

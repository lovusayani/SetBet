import { PlaceholderPage } from '../pages/PlaceholderPage';
import { DesignSystemPreview } from '../pages/DesignSystemPreview';
import { LoginPage } from '../pages/LoginPage';
import { RegistrationPage } from '../pages/RegistrationPage';

export const appRoutes = [
  { path: '/', component: () => <PlaceholderPage title="Home" /> },
  { path: '/design-system/', component: () => <DesignSystemPreview /> },
  { path: '/login/', component: () => <LoginPage /> },
  { path: '/registration/', component: () => <RegistrationPage /> },
  { path: '/results/', component: () => <PlaceholderPage title="Results" /> },
  { path: '/wallet/', component: () => <PlaceholderPage title="Wallet" /> },
  { path: '/profile/', component: () => <PlaceholderPage title="Profile" /> },
  { path: '/settings/', component: () => <PlaceholderPage title="Settings" /> },
  { path: '(.*)', component: () => <PlaceholderPage title="Not found" /> }
];

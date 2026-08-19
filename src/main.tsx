import { createRoot } from 'react-dom/client';
import Framework7 from 'framework7/lite-bundle';
import Framework7React, { App, View } from 'framework7-react';
import { appRoutes } from './routes';
import './styles/tokens.css';
import './styles/themes.css';
import './styles/glass.css';
import './styles/global.css';
import './styles/design-system.css';
import 'framework7/css/bundle';
import { applyTheme, getInitialTheme } from './utils/theme';

const appParameters = { name: 'SetBet', theme: 'ios', routes: appRoutes };
// Framework7 plugin registration; this is not a React hook.
// eslint-disable-next-line react-hooks/rules-of-hooks
Framework7.use(Framework7React);
applyTheme(getInitialTheme());

createRoot(document.getElementById('app')!).render(
  <App {...appParameters}>
    <View main className="app-view" url="/" browserHistory browserHistorySeparator="" />
  </App>
);

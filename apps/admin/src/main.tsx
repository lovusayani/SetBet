import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { AdminRoot } from './AdminRoot';
import './styles.css';

createRoot(document.getElementById('root')!).render(<StrictMode><AdminRoot /></StrictMode>);

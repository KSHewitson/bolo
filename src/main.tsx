import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { registerSW } from 'virtual:pwa-register';
import { App } from './App';
import { completeDriveAuth } from './lib/drive';
import './styles.css';

registerSW({ immediate: true });

// Must run before anything else reads the URL: picks up the token after Google sign-in.
const authResult = completeDriveAuth();

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App authResult={authResult} />
  </StrictMode>,
);

import {createRoot} from 'react-dom/client';
import App from './App.tsx';
import Landing from './pages/Landing.tsx';
import './index.css';

if (typeof navigator !== 'undefined' && /Android/i.test(navigator.userAgent)) {
  document.documentElement.classList.add('platform-android');
}

(window as unknown as {gm_authFailure?: () => void}).gm_authFailure = () => {
  window.dispatchEvent(new CustomEvent('gmp-quota-exceeded'));
};

const origError = console.error;
console.error = (...args: unknown[]) => {
  origError.apply(console, args);
  const msg = args.map((a) => String(a)).join(' ');
  if (msg.includes('OverQuotaMapError') || msg.includes('QuotaExceededError')) {
    window.dispatchEvent(new CustomEvent('gmp-quota-exceeded'));
  }
};

// Simple routing: show Landing if url contains /landing, otherwise show App
const isLanding = window.location.pathname.includes('/landing');
const content = isLanding ? <Landing /> : <App />;

createRoot(document.getElementById('root')!).render(content);

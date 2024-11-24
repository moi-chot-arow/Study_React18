import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.tsx';
import Router from './routes/Router.tsx';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <h1>React入門</h1>
    <hr />
    <App />
    <hr />
    <p><b><big>SPA test:</big></b> React Router</p>
    <Router />
  </StrictMode>
)
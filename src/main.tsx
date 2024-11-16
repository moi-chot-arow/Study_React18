import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
//import './index.css'
import App from './App.tsx'
import Router from './components/Router'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
    <br />
    <hr />
    <p><b><big>SPA test:</big></b> React Router</p>
    <Router />
    <br />
  </StrictMode>,
)

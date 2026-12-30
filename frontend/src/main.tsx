import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter, HashRouter } from 'react-router-dom';
import '@fontsource/bodoni-moda/400.css';
import '@fontsource/bodoni-moda/400-italic.css';
import '@fontsource/jost/300.css';
import '@fontsource/jost/400.css';
import '@fontsource/jost/500.css';
import '@fontsource/noto-sans-sinhala/sinhala-400.css';
import './styles/variables.css';
import './styles/global.css';
import './styles/pages.css';
import App from './App';

const Router = import.meta.env.MODE === 'preview-file' ? HashRouter : BrowserRouter;
createRoot(document.getElementById('root')!).render(
  <StrictMode><Router><App /></Router></StrictMode>,
);

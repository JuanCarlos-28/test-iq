import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';

import './styles.css';
import { HashRouter } from 'react-router-dom';
import { AutosSegundaManoApp } from './AutosSegundaManoApp';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <HashRouter>
      <AutosSegundaManoApp />
    </HashRouter>
  </StrictMode>
);

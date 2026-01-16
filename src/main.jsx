import React from 'react';
import { createRoot } from 'react-dom/client';
import BioPageEditor from './components/BioPageEditor';
import './styles/editor.css';

const root = createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <BioPageEditor />
  </React.StrictMode>
);

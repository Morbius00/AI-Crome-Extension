import React from 'react';
import ReactDOM from 'react-dom/client';
import ScannerOverlay from './components/ScannerOverlay';

const root = ReactDOM.createRoot(document.getElementById('root') as HTMLElement);

root.render(
  <React.StrictMode>
    <ScannerOverlay />
  </React.StrictMode>
);

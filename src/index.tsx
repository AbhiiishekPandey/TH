import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import App from './App';
import { BrowserRouter } from 'react-router-dom';
import { CuttingQueueProvider } from './context/CuttingQueueContext';
import { CutStockProvider } from './context/CutStockContext';

const root = ReactDOM.createRoot(
  document.getElementById('root') as HTMLElement
);

root.render(
  <React.StrictMode>
    <BrowserRouter>
      <CutStockProvider>
        <CuttingQueueProvider>
          <App />
        </CuttingQueueProvider>
      </CutStockProvider>
    </BrowserRouter>
  </React.StrictMode>
);

import './telemetry/faro';
import React from 'react';
import ReactDOM from 'react-dom/client';
import { FaroSignalsProvider } from 'faro-react-signals';
import { App } from './App';
import './styles.css';

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <FaroSignalsProvider
      attributes={{
        flow: 'checkout',
        routeTemplate: '/checkout',
      }}
    >
      <App />
    </FaroSignalsProvider>
  </React.StrictMode>,
);

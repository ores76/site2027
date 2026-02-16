import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import { AppProvider } from './context/AppContext';
import { TicketProvider } from './context/TicketContext';

const rootElement = document.getElementById('app-container');
if (!rootElement) {
  throw new Error("Could not find root element to mount to");
}

const root = ReactDOM.createRoot(rootElement);
root.render(
  <React.StrictMode>
    <AppProvider>
      <TicketProvider>
        <App />
      </TicketProvider>
    </AppProvider>
  </React.StrictMode>
);
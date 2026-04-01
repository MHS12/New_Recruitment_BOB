// src/index.js
import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter as Router } from 'react-router-dom';
import { Provider } from 'react-redux';
import { PersistGate } from 'redux-persist/integration/react';
import { store, persistor } from './store';
import './index.css';

import App from './app/App';
import LanguageSync from './i18n/LanguageSync';
import SessionManager from './modules/auth/services/SessionManager';
import { PublicClientApplication } from '@azure/msal-browser';
import { MsalProvider } from '@azure/msal-react';
import { msalConfig } from './modules/auth/services/msalConfig';


const root = ReactDOM.createRoot(document.getElementById('root'));

const msalInstance = new PublicClientApplication(msalConfig);

msalInstance.initialize().then(async () => {
  await msalInstance.handleRedirectPromise();

  root.render(
    <Provider store={store}>
      <PersistGate loading={null} persistor={persistor}>
        <MsalProvider instance={msalInstance}>
          <Router>
            <LanguageSync />
            <SessionManager>
              <App />
            </SessionManager>
          </Router>
        </MsalProvider>
      </PersistGate>
    </Provider>
  );
});

import React from 'react';
import ReactDOM from 'react-dom/client';
import { GoogleOAuthProvider } from '@react-oauth/google';
import App from './App.jsx';
import './index.css';

ReactDOM.createRoot(document.getElementById('root')).render(
  <GoogleOAuthProvider clientId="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">
    <App />
  </GoogleOAuthProvider>
);

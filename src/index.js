import './index.css'; // Sekarang akan mengarah ke src/index.css
// src/main.jsx

import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App.jsx';

// Tambahkan baris ini
import './index.css'; 

// ... sisa kode Anda
ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
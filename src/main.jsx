import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom'; // เพิ่ม import นี้เข้ามา
import App from './App.jsx';
import './index.css';

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    {/* นำ BrowserRouter มาครอบที่ไฟล์นี้แทน */}
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </React.StrictMode>,
);
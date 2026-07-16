import React, { useState } from 'react';
import { Routes, Route, Link } from 'react-router-dom'; // ลบ BrowserRouter ออกจาก import
import { Layout, Menu } from 'antd';

import Home from './pages/Home';
import Calculate from './pages/Calculate';
import FetchApi from './pages/FetchApi';
import NotFound from './pages/NotFound';

const { Header, Content, Footer } = Layout;

function App() {
  const [weight, setWeight] = useState(0);
  const [height, setHeight] = useState(0);
  const [result, setResult] = useState(0);

  const navItems = [
    { key: '1', label: <Link to="/">Home</Link> },
    { key: '2', label: <Link to="/calculate">Calculate BMI</Link> },
    { key: '3', label: <Link to="/api">Fetch API</Link> },
  ];

  return (
    // เอา <BrowserRouter> ที่เคยครอบอยู่ออกไป
    <Layout style={{ minHeight: '100vh' }}>
      <Header style={{ display: 'flex', alignItems: 'center' }}>
        <div style={{ color: 'white', fontSize: '20px', marginRight: '20px', fontWeight: 'bold' }}>BMI App</div>
        <Menu theme="dark" mode="horizontal" defaultSelectedKeys={['1']} items={navItems} style={{ flex: 1 }} />
      </Header>
      
      <Content style={{ padding: '20px 50px' }}>
        <div style={{ background: '#fff', padding: 24, minHeight: 380, borderRadius: '8px' }}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route 
              path="/calculate" 
              element={
                <Calculate 
                  weight={weight} setWeight={setWeight}
                  height={height} setHeight={setHeight}
                  result={result} setResult={setResult}
                />
              } 
            />
            <Route path="/api" element={<FetchApi />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </div>
      </Content>
      <Footer style={{ textAlign: 'center' }}>React BMI Application ©2026</Footer>
    </Layout>
  );
}

export default App;
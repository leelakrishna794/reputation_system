import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Register from './pages/Register';
import Login from './pages/Login';
import Reputation from './pages/Reputation';

import { WalletProvider } from './context/WalletContext';

import Dashboard from './pages/Dashboard';
import Verify from './pages/Verify';

function App() {
  return (
    <WalletProvider>
      <Router>
        <Layout>
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/register" element={<Register />} />
            <Route path="/login" element={<Login />} />
            <Route path="/verify" element={<Verify />} />
            <Route path="/reputation" element={<Reputation />} />
          </Routes>
        </Layout>
      </Router>
    </WalletProvider>
  );
}

export default App;

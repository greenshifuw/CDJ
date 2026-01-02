import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import DashboardLayout from './layout/DashboardLayout';
import Dashboard from './pages/Dashboard';
import NewConstat from './pages/NewConstat'; // I will create this next

// Placeholders
const Placeholder = ({ title }) => (
  <div>
    <h1>{title}</h1>
    <div className="card" style={{ marginTop: '2rem', height: '200px', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--color-text-muted)' }}>
      Module en construction
    </div>
  </div>
);

import MyCases from './pages/MyCases';
import Settings from './pages/Settings';

function App() {
  return (
    <Router>
      <DashboardLayout>
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/nouveau" element={<NewConstat />} />
          <Route path="/dossiers" element={<MyCases />} />
          <Route path="/parametres" element={<Settings />} />
        </Routes>
      </DashboardLayout>
    </Router>
  );
}

export default App;

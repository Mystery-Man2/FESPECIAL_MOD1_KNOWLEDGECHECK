import React from 'react';
import { Link } from 'react-router-dom';
import { Routes, Route } from 'react-router-dom';
import AuthButtons from './components/Authbuttons';
import Profile from './components/Profile';
import TaskDashboard from './pages/TaskDashboard';
import TaskCreateEdit from './pages/TaskCreateEdit';
import TaskDetails from './pages/TaskDetails';
import ProtectedRoute from './components/ProtectedRoute';
import Home from './pages/Home';

const App: React.FC = () => {
  return (
    <div style={{ fontFamily: 'Arial, sans-serif', maxWidth: '1200px', margin: '0 auto', padding: '20px' }}>
      <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '10px 0', borderBottom: '1px solid #eee', marginBottom: '20px' }}>
        <nav>
          <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', gap: '15px' }}>
            <li><Link to="/" style={{ textDecoration: 'none', color: '#007bff', fontWeight: 'bold' }}>Home</Link></li>
            <li><Link to="/dashboard" style={{ textDecoration: 'none', color: '#007bff', fontWeight: 'bold' }}>Dashboard</Link></li>
          </ul>
        </nav>
        <AuthButtons />
      </header>
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/profile" element={<ProtectedRoute component={Profile} />} />
          <Route path="/dashboard" element={<ProtectedRoute component={TaskDashboard} />} />
          <Route path="/tasks/new" element={<ProtectedRoute component={TaskCreateEdit} />} />
          <Route path="/tasks/edit/:id" element={<ProtectedRoute component={TaskCreateEdit} />} />
          <Route path="/tasks/:id" element={<ProtectedRoute component={TaskDetails} />} />
        </Routes>
      </main>
    </div>
  );
};

export default App;
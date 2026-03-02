import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate, Outlet, useNavigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import LoginPage from './pages/auth/LoginPage';
import RegisterPage from './pages/auth/RegisterPage';
import FioriShell from './components/layout/FioriShell';
import './index.css';
import BeatCreate from './pages/master/BeatCreate';
import SalesmanCreate from './pages/master/SalesmanCreate';
import CustomerCreate from './pages/master/CustomerCreate';
import PlaceholderPage from './pages/PlaceholderPage';

const ProtectedRoute = () => {
  const { user, loading } = useAuth();
  if (loading) return <div>Loading...</div>;
  if (!user) return <Navigate to="/login" replace />;
  return <Outlet />;
};


const AppLayout = () => {
  return (
    <FioriShell>
      <Outlet />
    </FioriShell>
  );
};

const HomePage = () => {
  const { user } = useAuth();
  const navigate = useNavigate();

  const tiles = [
    { title: 'Purchase Create', icon: '🛒', path: '/purchase/create', role: 'admin' },
    { title: 'Purchase View', icon: '📋', path: '/purchase/view', role: 'admin' },
    { title: 'Bill Entry', icon: '🧾', path: '/sales/bill-entry', role: 'all' },
    { title: 'Bill Update', icon: '📝', path: '/sales/bill-update', role: 'all' },
    { title: 'Credit Entry', icon: '💳', path: '/finance/credit-entry', role: 'admin' },
    { title: 'Debit Entry', icon: '💸', path: '/finance/debit-entry', role: 'all' },
    { title: 'Collection Report', icon: '📊', path: '/finance/collection-report', role: 'all' },
    { title: 'Customer Master', icon: '👥', path: '/master/customer-view', role: 'all' },
    { title: 'Salesman Master', icon: '👨‍💼', path: '/master/salesman-view', role: 'admin' },
    { title: 'Beat Master', icon: '🗺️', path: '/master/beat-view', role: 'admin' },
  ];

  const roleId = Number(user?.roleId);
  const isAdmin = roleId === 0;

  const filteredTiles = tiles.filter(tile => {
    if (tile.role === 'all') return true;
    if (tile.role === 'admin' && isAdmin) return true;
    return false;
  });

  return (
    <div className="container mt-4">
      <div className="row g-3">
        {filteredTiles.map((tile, index) => (
          <div key={index} className="col-6 col-md-4 col-lg-3">
            <div
              className="card h-100 shadow-sm text-decoration-none text-dark border-0 tile-hover"
              onClick={() => navigate(tile.path)}
              style={{ cursor: 'pointer' }}
            >
              <div className="card-body d-flex flex-column text-center align-items-center justify-content-center p-3">
                <div className="h1 text-primary mb-2">{tile.icon}</div>
                <div className="h6 fw-bold mb-1">{tile.title}</div>
                <div className="small text-muted mt-auto">Tap to open</div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function App() {
  return (
    <Router>
      <AuthProvider>
        <Routes>
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />

          <Route element={<ProtectedRoute />}>
            <Route element={<AppLayout />}>
              <Route path="/" element={<HomePage />} />

              {/* Purchase Routes */}
              <Route path="/purchase/create" element={<PlaceholderPage title="Purchase Create" />} />
              <Route path="/purchase/view" element={<PlaceholderPage title="Purchase View/Update" />} />

              {/* Sales Routes */}
              <Route path="/sales/bill-entry" element={<PlaceholderPage title="Bill Entry" />} />
              <Route path="/sales/bill-update" element={<PlaceholderPage title="Bill Update/Display" />} />

              {/* Finance Routes */}
              <Route path="/finance/credit-entry" element={<PlaceholderPage title="Credit Entry" />} />
              <Route path="/finance/debit-entry" element={<PlaceholderPage title="Debit Entry" />} />
              <Route path="/finance/collection-beatwise" element={<PlaceholderPage title="Collection BeatWise" />} />
              <Route path="/finance/collection-report" element={<PlaceholderPage title="Collection Report" />} />

              {/* Master Routes */}
              <Route path="/master/customer-create" element={<CustomerCreate />} />
              <Route path="/master/customer-view" element={<PlaceholderPage title="Customer View/Update" />} />
              <Route path="/master/salesman-create" element={<SalesmanCreate />} />
              <Route path="/master/salesman-view" element={<PlaceholderPage title="Salesman View/Update" />} />
              <Route path="/master/beat-create" element={<BeatCreate />} />
              <Route path="/master/beat-view" element={<PlaceholderPage title="Beat View/Update" />} />

              <Route path="*" element={<Navigate to="/" replace />} />
            </Route>
          </Route>
        </Routes>
      </AuthProvider>
    </Router>
  );
}

export default App;

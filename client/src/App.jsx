import { Routes, Route, Navigate } from 'react-router-dom';
import Navbar from './components/Navbar.jsx';
import ProtectedRoute from './components/ProtectedRoute.jsx';
import Home from './pages/Home.jsx';
import ResourcesList from './pages/ResourcesList.jsx';
import ResourceDetails from './pages/ResourceDetails.jsx';
import AdminLogin from './pages/AdminLogin.jsx';
import AdminDashboard from './pages/AdminDashboard.jsx';
import ResourceFormPage from './pages/ResourceFormPage.jsx';

export default function App() {
  return (
    <>
      <Navbar />
      <Routes>
        {/* public pages */}
        <Route path="/" element={<Home />} />
        <Route path="/resources" element={<ResourcesList />} />
        <Route path="/resources/:id" element={<ResourceDetails />} />

        {/* admin pages */}
        <Route path="/admin/login" element={<AdminLogin />} />
        <Route path="/admin" element={<ProtectedRoute><AdminDashboard /></ProtectedRoute>} />
        <Route path="/admin/resources/new" element={<ProtectedRoute><ResourceFormPage /></ProtectedRoute>} />
        <Route path="/admin/resources/:id/edit" element={<ProtectedRoute><ResourceFormPage /></ProtectedRoute>} />

        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </>
  );
}
<footer className="footer">
  <div className="container">Information is shared for awareness.please confirm details with the official source before acting.<div>
    <p>
</footer>
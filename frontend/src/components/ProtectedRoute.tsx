import { Navigate } from 'react-router-dom';

export default function ProtectedRoute({ children, adminOnly = false }: { children: JSX.Element; adminOnly?: boolean }) {
  const token = localStorage.getItem('pz_token');
  const role = localStorage.getItem('pz_role');
  if (!token) return <Navigate to="/login" replace />;
  if (adminOnly && role !== 'ADMIN') return <Navigate to="/" replace />;
  return children;
}



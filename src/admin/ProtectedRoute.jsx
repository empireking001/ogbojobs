import { Navigate } from "react-router-dom";

export default function ProtectedRoute({ children }) {
  const token = localStorage.getItem("np_admin_token");
  if (!token) return <Navigate to="/np-admin-x7k" replace />;
  return children;
}

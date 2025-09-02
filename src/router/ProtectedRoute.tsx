// src/ProtectedRoute.jsx
import { Navigate } from "react-router-dom";

export default function ProtectedRoute({ isAuthenticated, children }: any) {
  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }
  return children;
}

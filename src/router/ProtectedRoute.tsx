import React, { type JSX } from "react";
import { Navigate } from "react-router-dom";
import { isAuthenticated, getCurrentUser } from "../auth/auth";

interface ProtectedRouteProps {
  children: JSX.Element;
  allowedRoles?: string[];
}

const ProtectedRoute: React.FC<ProtectedRouteProps> = ({
  children,
  allowedRoles,
}) => {
  const authed = isAuthenticated();
  const user = getCurrentUser();

  if (!authed) {
    return <Navigate to="/login" replace />;
  }

  if (allowedRoles && user && !allowedRoles.includes(user.role)) {
    return <Navigate to="/" replace />;
  }

  return children;
};

export default ProtectedRoute;
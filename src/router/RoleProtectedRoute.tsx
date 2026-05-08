import React, { type JSX } from "react";
import { Navigate } from "react-router-dom";
import { getCurrentUser } from "../auth/auth";

interface Props { children: JSX.Element; roles?: string[]; }

const RoleProtectedRoute: React.FC<Props> = ({ children, roles }) => {
  const user = getCurrentUser();
  if (!user) return <Navigate to="/login" replace />;

  if (roles && roles.length > 0 && !roles.includes(user.role)) {
    // можно редиректить на / (или показать 403)
    return <Navigate to="/" replace />;
  }

  return children;
};

export default RoleProtectedRoute;

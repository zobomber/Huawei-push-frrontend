import { Navigate } from "react-router-dom";
import { getCurrentUser } from "../auth/auth";

const RoleBasedRedirect = () => {
  const user = getCurrentUser();

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  switch (user.role) {
    case "Teacher":
      return <Navigate to="/teacher" replace />;
    case "Student":
      return <Navigate to="/student" replace />;
    case "Admin":
      return <Navigate to="/admin" replace />;
    default:
      return <Navigate to="/login" replace />;
  }
};

export default RoleBasedRedirect;

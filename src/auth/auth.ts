export type AuthUser = {
    email: string;
    role: string;
  };
  
  export const isAuthenticated = (): boolean => {
    const token = localStorage.getItem("authToken");
    return !!token;
  };
  
  export const getCurrentUser = (): AuthUser | null => {
    const email = localStorage.getItem("authEmail");
    const role = localStorage.getItem("authRole");
    if (!email || !role) return null;
    return { email, role };
  };
  
  export const logout = () => {
    localStorage.removeItem("authToken");
    localStorage.removeItem("authEmail");
    localStorage.removeItem("authRole");
  };
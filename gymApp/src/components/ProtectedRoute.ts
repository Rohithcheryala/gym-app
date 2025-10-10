// gymApp/src/components/ProtectedRoute.tsx

import { useEffect } from "react";
import { useNavigate } from "react-router-dom";

interface ProtectedRouteProps {
  children: React.ReactNode;
}

const ProtectedRoute = ({ children }: ProtectedRouteProps) => {
  const navigate = useNavigate();
  const token = localStorage.getItem("token");
  
  useEffect(() => {
    if (!token) {
      navigate("/loginPage", { replace: true });
    }
  }, [token, navigate]);
  
  if (!token) {
    return null; // or a loading spinner
  }
  
  return children;
};

export default ProtectedRoute;

// gymApp/src/components/PrivateRoute.tsx
import type { JSX } from "react";
import { Navigate } from "react-router-dom";

type PrivateRouteProps = {
  children: JSX.Element;
};

const PrivateRoute = ({ children }: PrivateRouteProps) => {
  const token = localStorage.getItem("token");

  if (!token) {
    // Not logged in → redirect to login
    return <Navigate to="/loginPage" replace />;
  }

  // Logged in → show the page
  return children;
};

export default PrivateRoute;

// gymApp/src/App.tsx

import { useEffect, useState } from "react";
import { Routes, Route, Navigate, useLocation } from "react-router-dom";
import HeaderBar from "./components/Header";
import DashBoard from "./components/DashBoard";
import Members from "./components/Members";
import Reminders from "./components/Reminders";
import Settings from "./components/Settings";
import LoginPage from "./components/LoginPage";
import ProtectedRoute from "./components/ProtectedRoute";
import PublicRoute from "./components/PublicRoute";

const App = () => {
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(
    !!localStorage.getItem("token")
  );
  const location = useLocation();

  // 🔄 Keep auth state synced with localStorage
  useEffect(() => {
    const checkAuth = () => setIsAuthenticated(!!localStorage.getItem("token"));
    window.addEventListener("storage", checkAuth);
    checkAuth(); // run once on load
    return () => window.removeEventListener("storage", checkAuth);
  }, []);

  // 💡 Hide Header only on login/signup pages
  const hideHeaderRoutes = ["/loginPage"];
  const shouldShowHeader =
    isAuthenticated && !hideHeaderRoutes.includes(location.pathname);

  return (
    <div>
      {/* ✅ Only show header when logged in and not on login/signup routes */}
      {shouldShowHeader && <HeaderBar />}

      <Routes>
        {/* Public route - Login page */}
        <Route
          path="/loginPage"
          element={
            <PublicRoute>
              <LoginPage Authenticated={setIsAuthenticated} />
            </PublicRoute>
          }
        />

        {/* Protected routes */}
        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <DashBoard />
            </ProtectedRoute>
          }
        />
        <Route
          path="/members"
          element={
            <ProtectedRoute>
              <Members />
            </ProtectedRoute>
          }
        />
        <Route
          path="/reminders"
          element={
            <ProtectedRoute>
              <Reminders />
            </ProtectedRoute>
          }
        />
        <Route
          path="/settings"
          element={
            <ProtectedRoute>
              <Settings />
            </ProtectedRoute>
          }
        />

        {/* Default route */}
        <Route
          path="/"
          element={
            isAuthenticated ? (
              <Navigate to="/dashboard" replace />
            ) : (
              <Navigate to="/loginPage" replace />
            )
          }
        />

        {/* Catch all */}
        <Route
          path="*"
          element={
            isAuthenticated ? (
              <Navigate to="/dashboard" replace />
            ) : (
              <Navigate to="/loginPage" replace />
            )
          }
        />
      </Routes>
    </div>
  );
};

export default App;

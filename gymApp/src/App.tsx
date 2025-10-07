// gymApp/src/App.tsx

import { Routes, Route, Navigate } from "react-router-dom";
import HeaderBar from "./components/Header";
import DashBoard from "./components/DashBoard";
import Members from "./components/Members";
import Reminders from "./components/Reminders";
import Settings from "./components/Settings";
import LoginPage from "./components/LoginPage";

const App = () => {
  return (
    <div>
      <HeaderBar />
      {/* Routes for navigate */}
      <Routes>
        <Route path="/" element={<Navigate to="/dashboard" replace/>}/>
        <Route path="/loginPage" element={<LoginPage />} />
        <Route path="/dashboard" element={<DashBoard />} />
        <Route path="/members" element={<Members />} />
        <Route path="/reminders" element={<Reminders />} />
        <Route path="/settings" element={<Settings />} />
      </Routes>
    </div>
  );
};

export default App;

import {  Routes, Route, Navigate } from "react-router-dom";
import Login from "./pages/Login";
import ProtectedRoute from "./components/ProtectedRoute";
import AppLayout from "./layout/AppLayout";
import Dashboard from "./pages/Dashboard";
import Attendance from "./pages/Attendance";
import ComingSoon from "./pages/ComingSoon";
import { NAV_PATHS } from "./data/navigation";

const BUILT = ["/dashboard", "/attendance"];

function App() {
  return (
    
      <Routes>
        <Route path="/login" element={<Login />} />

        {/* One protected layout: sidebar and top bar stay, the page changes */}
        <Route element={<ProtectedRoute><AppLayout /></ProtectedRoute>}>
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/attendance" element={<Attendance />} />
          {NAV_PATHS.filter((item) => !BUILT.includes(item.to)).map((item) => (
            <Route key={item.to} path={item.to} element={<ComingSoon title={item.label} />} />
          ))}
        </Route>

        <Route path="*" element={<Navigate to="/dashboard" replace />} />
      </Routes>
   
  );
}

export default App;

import { useEffect, useState } from "react";
import { Outlet } from "react-router-dom";
import Sidebar from "../components/Sidebar";
import Topbar from "../components/Topbar";
import "../css/layout.css";

const isMobile = () => window.matchMedia("(max-width: 860px)").matches;

function readTheme() {
  try {
    return localStorage.getItem("djm-theme") || "dark";
  } catch {
    return "dark";
  }
}

function AppLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(() => !isMobile());
  const [theme, setTheme] = useState(readTheme);

  useEffect(() => {
    try {
      localStorage.setItem("djm-theme", theme);
    } catch {
      // storage unavailable: the theme just won't be remembered
    }
  }, [theme]);

  return (
    <div className={`erp ${theme} ${sidebarOpen ? "sidebar-open" : ""}`}>
      <Sidebar onNavigate={() => isMobile() && setSidebarOpen(false)} />
      <button type="button" className="backdrop" aria-label="Close menu" onClick={() => setSidebarOpen(false)} />
      <div className="main">
        <Topbar
          onToggleSidebar={() => setSidebarOpen((open) => !open)}
          onToggleTheme={() => setTheme((t) => (t === "dark" ? "light" : "dark"))}
        />
        <main className="content">
          <Outlet />
        </main>
      </div>
    </div>
  );
}

export default AppLayout;

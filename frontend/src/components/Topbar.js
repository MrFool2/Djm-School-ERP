import { useEffect, useRef, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { NAV_PATHS } from "../data/navigation";
import Icon from "./Icon";

function Topbar({ onToggleSidebar, onToggleTheme }) {
  const { profile } = useAuth();
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const [query, setQuery] = useState("");
  const searchRef = useRef(null);
  const title = NAV_PATHS.find((item) => item.to === pathname)?.label || "";

  // Ctrl+K / Cmd+K focuses the search box
  useEffect(() => {
    function handleKey(event) {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        searchRef.current?.focus();
      }
    }
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, []);

  const matches = query.trim()
    ? NAV_PATHS.filter((item) => item.label.toLowerCase().includes(query.trim().toLowerCase()))
    : [];

  function goTo(path) {
    setQuery("");
    navigate(path);
  }

  return (
    <header className="topbar">
      <button type="button" className="icon-button" onClick={onToggleSidebar}
        aria-label="Toggle sidebar" aria-controls="sidebar">
        <Icon name="panel" />
      </button>
      <span className="topbar-title">{title}</span>

      <form className="search" role="search"
        onSubmit={(event) => { event.preventDefault(); if (matches[0]) goTo(matches[0].to); }}>
        <Icon name="search" size={16} />
        <input ref={searchRef} value={query} placeholder="Search pages..." aria-label="Search pages"
          onChange={(event) => setQuery(event.target.value)} />
        <kbd>Ctrl K</kbd>
        {query.trim() && (
          <ul className="search-results">
            {matches.map((item) => (
              <li key={item.to}>
                <button type="button" onClick={() => goTo(item.to)}>{item.label}</button>
              </li>
            ))}
            {!matches.length && <li className="muted">No pages found</li>}
          </ul>
        )}
      </form>

      <button type="button" className="icon-button" onClick={onToggleTheme} aria-label="Toggle light or dark theme">
        <Icon name="sun" />
      </button>
      <button type="button" className="icon-button" onClick={() => navigate("/notifications")} aria-label="Notifications">
        <Icon name="bell" />
      </button>
      <span className="avatar" title={profile.email || ""}>
        {(profile.email || "U").slice(0, 2).toUpperCase()}
      </span>
    </header>
  );
}

export default Topbar;

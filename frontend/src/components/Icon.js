const PATHS = {
  home: "M4 11l8-7 8 7v9h-5v-6H9v6H4z",
  calendar: "M4 6h16v14H4zM4 10h16M8 3v5M16 3v5",
  ticket: "M3 7h18v4a2 2 0 000 4v3H3v-3a2 2 0 000-4z",
  megaphone: "M4 10v4h3l9 5V5l-9 5zM19 9v6",
  bell: "M6 16V11a6 6 0 0112 0v5l2 2H4zM10 21h4",
  file: "M6 3h9l4 4v14H6zM9 12h7M9 16h7",
  spark: "M12 3l2 7 7 2-7 2-2 7-2-7-7-2 7-2z",
  users: "M9 11a3 3 0 100-6 3 3 0 000 6zM3 20a6 6 0 0112 0M16 5a3 3 0 010 6M18 14a6 6 0 013 6",
  cap: "M2 9l10-5 10 5-10 5zM6 11v5c3 3 9 3 12 0v-5",
  book: "M3 5h7l2 2 2-2h7v14h-7l-2 2-2-2H3zM12 7v14",
  check: "M5 5h14v16H5zM9 3v4M15 3v4M9 14l2 2 4-4",
  clipboard: "M8 4h8v4H8zM8 6H5v15h14V6h-3M9 13h6M9 17h6",
  rupee: "M7 5h10M7 9h10M7 5c8 0 8 8 0 8l7 7",
  logout: "M10 4H5v16h5M15 8l4 4-4 4M19 12H9",
  panel: "M4 4h16v16H4zM9 4v16",
  search: "M11 18a7 7 0 100-14 7 7 0 000 14zM16 16l5 5",
  sun: "M12 16a4 4 0 100-8 4 4 0 000 8zM12 2v2M12 20v2M2 12h2M20 12h2M5 5l1.5 1.5M17.5 17.5L19 19M19 5l-1.5 1.5M6.5 17.5L5 19",
  clock: "M12 21a9 9 0 100-18 9 9 0 000 18zM12 7v5l3 2",
};

function Icon({ name, size = 18 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor"
      strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={PATHS[name]} />
    </svg>
  );
}

export default Icon;

export const NAV_SECTIONS = [
  {
    title: null,
    items: [
      { to: "/dashboard", label: "Dashboard", icon: "home" },
      { to: "/calendar", label: "Calendar", icon: "calendar" },
      { to: "/events", label: "Events", icon: "ticket" },
      { to: "/announcements", label: "Announcements", icon: "megaphone" },
      { to: "/notifications", label: "Notifications", icon: "bell" },
      { to: "/articles", label: "Articles", icon: "file" },
      { to: "/assistant", label: "AI Assistant", icon: "spark" },
    ],
  },
  {
    title: "Academics",
    items: [
      { to: "/students", label: "Students", icon: "users" },
      { to: "/staff", label: "Staff", icon: "cap" },
      { to: "/academics", label: "Academics", icon: "book" },
      { to: "/attendance", label: "Attendance", icon: "check" },
      { to: "/exams", label: "Exams", icon: "clipboard" },
    ],
  },
  {
    title: "Management",
    items: [
      { to: "/library", label: "Library", icon: "book" },
      { to: "/finance", label: "Finance", icon: "rupee" },
    ],
  },
];

export const NAV_PATHS = NAV_SECTIONS.flatMap((section) => section.items);

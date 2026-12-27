// The only file that knows where data comes from.
// Later, replace these bodies with authenticated calls to Django.
import * as mock from "../data/mockData";

const keyFor = (group, date) => `djm-attendance:${group}:${date}`;

/** Local date as YYYY-MM-DD (toISOString would give the UTC date). */
export function todayString() {
  const now = new Date();
  const pad = (n) => String(n).padStart(2, "0");
  return `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}`;
}

export const getClasses = () => mock.classes;

export function getPeople(type, classId) {
  return type === "staff" ? mock.staff : mock.students.filter((s) => s.classId === classId);
}

export function loadAttendance(group, date) {
  try {
    return JSON.parse(localStorage.getItem(keyFor(group, date))) || {};
  } catch {
    return {};
  }
}

/** Returns false if the browser refused to store the data. */
export function saveAttendance(group, date, marks) {
  try {
    localStorage.setItem(keyFor(group, date), JSON.stringify(marks));
    return true;
  } catch {
    return false;
  }
}

export function getDashboard() {
  const today = todayString();
  const groups = ["staff", ...mock.classes.map((c) => c.id)];
  const marks = groups.flatMap((g) => Object.values(loadAttendance(g, today)));
  const present = marks.filter((m) => m === "P" || m === "L").length;

  return {
    totalStudents: mock.students.length,
    totalStaff: mock.staff.length,
    feeThisMonth: mock.feeTrend[mock.feeTrend.length - 1].value,
    attendanceToday: marks.length ? `${Math.round((present / marks.length) * 100)}%` : "Not marked",
    markedCount: marks.length,
    activities: mock.activities,
    events: mock.events,
    feeTrend: mock.feeTrend,
    attendanceTrend: mock.attendanceTrend,
  };
}

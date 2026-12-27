// Made-up sample data. Replace through services/schoolService.js when APIs exist.
export const staff = [
  { id: "T001", name: "Anita Verma", detail: "Vice Principal" },
  { id: "T002", name: "Rahul Mehta", detail: "Administrator" },
  { id: "T003", name: "Neha Iyer", detail: "Mathematics Teacher" },
];

export const students = [
  { id: "S001", name: "Aarav Sample", detail: "Roll no. 1", classId: "5-A" },
  { id: "S002", name: "Diya Sample", detail: "Roll no. 2", classId: "5-A" },
  { id: "S003", name: "Kabir Sample", detail: "Roll no. 1", classId: "6-A" },
];

export const classes = [
  { id: "5-A", label: "Class 5 - A" },
  { id: "6-A", label: "Class 6 - A" },
];

export const activities = [
  { id: 1, icon: "cap", text: "Staff added: Anita Verma (Vice Principal)", daysAgo: 15 },
  { id: 2, icon: "rupee", text: "Fee payment received: ₹9,000 (Aarav Sample)", daysAgo: 16 },
  { id: 3, icon: "users", text: "New admission: Kabir Sample", daysAgo: 17 },
  { id: 4, icon: "users", text: "New admission: Diya Sample", daysAgo: 18 },
  { id: 5, icon: "users", text: "New admission: Aarav Sample", daysAgo: 170 },
];

export const events = [
  { id: 1, title: "Annual Sports Day", startsAt: "2027-01-15T09:00:00+05:30" },
  { id: 2, title: "Parent-Teacher Meeting", startsAt: "2027-01-23T11:00:00+05:30" },
];

export const feeTrend = [
  { label: "Jul", value: 4000 }, { label: "Aug", value: 7000 },
  { label: "Sep", value: 5500 }, { label: "Oct", value: 8000 },
  { label: "Nov", value: 6500 }, { label: "Dec", value: 9000 },
];

export const attendanceTrend = [
  { label: "Mon", value: 92 }, { label: "Tue", value: 88 },
  { label: "Wed", value: 95 }, { label: "Thu", value: 90 },
  { label: "Fri", value: 84 }, { label: "Sat", value: 79 },
];

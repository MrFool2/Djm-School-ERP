import StatCard from "../components/StatCard";
import BarChart from "../components/BarChart";
import Icon from "../components/Icon";
import { getDashboard } from "../services/schoolService";
import "../css/dashboard.css";

const compactRupees = (amount) => `₹${(amount / 1000).toFixed(1)}K`;

const formatDate = (iso) =>
  new Intl.DateTimeFormat("en-IN", {
    day: "numeric", month: "short", year: "numeric",
    hour: "numeric", minute: "2-digit", timeZone: "Asia/Kolkata",
  }).format(new Date(iso));

function Dashboard() {
  const data = getDashboard();

  return (
    <>
      <h1>Dashboard</h1>
      <p className="subtitle">Welcome to DJM Global Academy (sample data)</p>

      <section className="stats">
        <StatCard label="Total Students" value={data.totalStudents} icon="users" />
        <StatCard label="Total Staff" value={data.totalStaff} icon="cap" />
        <StatCard label="Fee Collected" value={compactRupees(data.feeThisMonth)} note="This month" icon="rupee" />
        <StatCard label="Attendance Today" value={data.attendanceToday}
          note={data.markedCount ? `${data.markedCount} people marked` : null} icon="check" />
      </section>

      <div className="panels">
        <section className="card">
          <h2>Recent Activity</h2>
          <ul className="list">
            {data.activities.map((a) => (
              <li key={a.id}>
                <span className="list-icon"><Icon name={a.icon} size={15} /></span>
                <div>
                  <p>{a.text}</p>
                  <small className="muted"><Icon name="clock" size={12} /> {a.daysAgo} days ago</small>
                </div>
              </li>
            ))}
          </ul>
        </section>

        <section className="card">
          <h2>Upcoming Events</h2>
          <ul className="list">
            {data.events.map((e) => (
              <li key={e.id} className="event">
                <p>{e.title}</p>
                <time className="pill" dateTime={e.startsAt}>{formatDate(e.startsAt)}</time>
              </li>
            ))}
          </ul>
        </section>

        <section className="card">
          <h2>Fee Collection Trend</h2>
          <BarChart data={data.feeTrend} format={compactRupees} />
        </section>

        <section className="card">
          <h2>Attendance Trend</h2>
          <BarChart data={data.attendanceTrend} format={(v) => `${v}%`} />
        </section>
      </div>
    </>
  );
}

export default Dashboard;

import { useState } from "react";
import {
  getClasses, getPeople, loadAttendance, saveAttendance, todayString,
} from "../services/schoolService";
import "../css/attendance.css";

const STATUSES = [
  { code: "P", label: "Present" },
  { code: "A", label: "Absent" },
  { code: "L", label: "Late" },
  { code: "H", label: "Half day" },
  { code: "OL", label: "On leave" },
];

function Attendance() {
  const classList = getClasses();
  const [type, setType] = useState("students");
  const [classId, setClassId] = useState(classList[0].id);
  const [date, setDate] = useState(todayString);
  const group = type === "staff" ? "staff" : classId;
  const [marks, setMarks] = useState(() => loadAttendance(group, date));
  const [dirty, setDirty] = useState(false);
  const [message, setMessage] = useState("");

  const people = getPeople(type, classId);
  const markedCount = people.filter((p) => marks[p.id]).length;

  // Changing the tab, class or date loads that record, after warning about unsaved work
  function changeView(next) {
    if (dirty && !window.confirm("Discard unsaved attendance?")) return;
    const nextType = next.type ?? type;
    const nextClass = next.classId ?? classId;
    const nextDate = next.date ?? date;
    setType(nextType);
    setClassId(nextClass);
    setDate(nextDate);
    setMarks(loadAttendance(nextType === "staff" ? "staff" : nextClass, nextDate));
    setDirty(false);
    setMessage("");
  }

  function update(nextMarks) {
    setMarks(nextMarks);
    setDirty(true);
    setMessage("");
  }

  const markAll = (code) => update(Object.fromEntries(people.map((p) => [p.id, code])));

  function handleSave() {
    if (!saveAttendance(group, date, marks)) {
      setMessage("Could not save in this browser.");
      return;
    }
    setDirty(false);
    const left = people.length - markedCount;
    setMessage(left ? `Saved. ${left} still not marked.` : "Attendance saved.");
  }

  return (
    <>
      <h1>Attendance</h1>
      <p className="subtitle">View and mark attendance across classes (saved only in this browser for now)</p>

      <div className="tabs">
        {["students", "staff"].map((t) => (
          <button key={t} type="button" aria-pressed={type === t}
            onClick={() => t !== type && changeView({ type: t })}>
            {t === "students" ? "Students" : "Staff"}
          </button>
        ))}
      </div>

      <div className="toolbar">
        <input type="date" className="control" aria-label="Attendance date" value={date} max={todayString()}
          onChange={(e) => e.target.value && changeView({ date: e.target.value })} />
        {type === "students" && (
          <select className="control" aria-label="Class" value={classId}
            onChange={(e) => changeView({ classId: e.target.value })}>
            {classList.map((c) => <option key={c.id} value={c.id}>{c.label}</option>)}
          </select>
        )}
        {STATUSES.map((s) => (
          <button key={s.code} type="button" className={`bulk status-${s.code}`}
            title={`Mark all ${s.label}`} onClick={() => markAll(s.code)}>
            All {s.code}
          </button>
        ))}
        <button type="button" className="save" onClick={handleSave} disabled={!dirty}>
          Save Attendance
        </button>
      </div>

      <div className="summary">
        {STATUSES.map((s) => {
          const count = people.filter((p) => marks[p.id] === s.code).length;
          return count ? (
            <span key={s.code} className={`pill status-${s.code}`}>{s.label}: {count}</span>
          ) : null;
        })}
        <span className="pill">Marked: {markedCount}/{people.length}</span>
        <span role="status" className="muted">{message}</span>
      </div>

      <section className="card">
        <div className="row row-head">
          <span>{type === "staff" ? "Staff" : "Student"}</span>
          <span>Status</span>
        </div>
        {people.map((person) => (
          <div className="row" key={person.id}>
            <div>
              <p>{person.name}</p>
              <small className="muted">{person.detail}</small>
            </div>
            <div className="choices" role="group" aria-label={`Status for ${person.name}`}>
              {STATUSES.map((s) => (
                <button key={s.code} type="button" title={s.label}
                  className={`choice status-${s.code}`} aria-pressed={marks[person.id] === s.code}
                  onClick={() => update({ ...marks, [person.id]: s.code })}>
                  {s.code}
                </button>
              ))}
            </div>
          </div>
        ))}
        {!people.length && <p className="empty muted">No one in this list yet.</p>}
      </section>
    </>
  );
}

export default Attendance;

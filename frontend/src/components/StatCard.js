import Icon from "./Icon";

function StatCard({ label, value, note, icon }) {
  return (
    <article className="card stat-card">
      <div>
        <p>{label}</p>
        <strong>{value}</strong>
        {note && <small>{note}</small>}
      </div>
      <span className="stat-icon"><Icon name={icon} /></span>
    </article>
  );
}

export default StatCard;

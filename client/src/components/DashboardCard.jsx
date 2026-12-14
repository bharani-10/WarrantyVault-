export default function DashboardCard({ title, value, icon: Icon, tone }) {
  return (
    <article className="dashboard-card">
      <div><span className="card-label">{title}</span><strong className="card-value">{value}</strong></div>
      {Icon && <span className={`card-icon ${tone || ''}`}><Icon size={20} /></span>}
    </article>
  );
}

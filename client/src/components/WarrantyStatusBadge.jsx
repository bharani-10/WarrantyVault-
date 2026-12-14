export default function WarrantyStatusBadge({ status }) {
  const className = status === 'Active' ? 'success' : status === 'Expiring Soon' ? 'warning' : 'danger';
  return <span className={`status-badge ${className}`}>{status || 'Unknown'}</span>;
}

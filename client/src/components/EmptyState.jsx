export default function EmptyState({ title = 'Nothing here yet', text = 'No records match this view.' }) {
  return <div className="empty-state"><strong>{title}</strong><span>{text}</span></div>;
}

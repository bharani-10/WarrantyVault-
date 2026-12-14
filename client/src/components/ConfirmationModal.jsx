export default function ConfirmationModal({ open, title, text, onConfirm, onCancel }) {
  if (!open) return null;
  return (
    <div className="modal-backdrop" role="presentation">
      <div className="modal" role="dialog" aria-modal="true">
        <h3>{title}</h3><p>{text}</p>
        <div className="modal-actions"><button className="btn secondary" onClick={onCancel}>Cancel</button><button className="btn danger" onClick={onConfirm}>Delete</button></div>
      </div>
    </div>
  );
}

import './EmptyState.css';

function EmptyState({ 
  icon = '📭',
  title = 'No Data',
  message = 'There is no data to display',
  action = null
}) {
  return (
    <div className="empty-state">
      <div className="empty-icon">{icon}</div>
      <h3 className="empty-title">{title}</h3>
      <p className="empty-message">{message}</p>
      {action && <div className="empty-action">{action}</div>}
    </div>
  );
}

export default EmptyState;

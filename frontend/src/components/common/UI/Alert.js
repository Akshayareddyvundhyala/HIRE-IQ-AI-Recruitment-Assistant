import './Alert.css';

function Alert({ 
  type = 'info',
  title = null,
  message,
  dismissible = false,
  onDismiss,
  className = ''
}) {
  const icons = {
    success: '✓',
    error: '✕',
    warning: '⚠',
    info: 'ℹ'
  };

  return (
    <div className={`alert alert-${type} ${className}`}>
      <div className="alert-icon">{icons[type]}</div>
      <div className="alert-content">
        {title && <h4 className="alert-title">{title}</h4>}
        <p className="alert-message">{message}</p>
      </div>
      {dismissible && (
        <button className="alert-close" onClick={onDismiss}>×</button>
      )}
    </div>
  );
}

export default Alert;

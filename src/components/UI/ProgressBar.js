import './ProgressBar.css';

function ProgressBar({ 
  value = 0, 
  max = 100,
  showLabel = true,
  variant = 'primary',
  size = 'medium',
  className = ''
}) {
  const percentage = Math.min(Math.max((value / max) * 100, 0), 100);

  return (
    <div className={`progress-bar-wrapper ${className}`}>
      <div className={`progress-bar progress-${size}`}>
        <div 
          className={`progress-fill progress-${variant}`}
          style={{ width: `${percentage}%` }}
        >
          {showLabel && <span className="progress-label">{Math.round(percentage)}%</span>}
        </div>
      </div>
    </div>
  );
}

export default ProgressBar;

import './Badge.css';

function Badge({ 
  children, 
  variant = 'primary',
  size = 'medium',
  rounded = false,
  className = '' 
}) {
  return (
    <span className={`badge badge-${variant} badge-${size} ${rounded ? 'badge-rounded' : ''} ${className}`}>
      {children}
    </span>
  );
}

export default Badge;

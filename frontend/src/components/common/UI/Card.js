import './Card.css';

function Card({ 
  children, 
  title = null, 
  subtitle = null,
  footer = null,
  hover = true,
  className = '' 
}) {
  return (
    <div className={`card ${hover ? 'card-hover' : ''} ${className}`}>
      {(title || subtitle) && (
        <div className="card-header">
          {title && <h3 className="card-title">{title}</h3>}
          {subtitle && <p className="card-subtitle">{subtitle}</p>}
        </div>
      )}
      <div className="card-body">
        {children}
      </div>
      {footer && (
        <div className="card-footer">
          {footer}
        </div>
      )}
    </div>
  );
}

export default Card;

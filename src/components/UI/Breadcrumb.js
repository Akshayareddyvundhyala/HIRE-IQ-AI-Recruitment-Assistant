import { useNavigate } from 'react-router-dom';
import './Breadcrumb.css';

function Breadcrumb({ items = [], className = '' }) {
  const navigate = useNavigate();

  return (
    <nav className={`breadcrumb ${className}`}>
      {items.map((item, index) => (
        <div key={index} className="breadcrumb-item">
          {index > 0 && <span className="breadcrumb-separator">/</span>}
          {item.path ? (
            <button 
              className="breadcrumb-link"
              onClick={() => navigate(item.path)}
            >
              {item.label}
            </button>
          ) : (
            <span className="breadcrumb-current">{item.label}</span>
          )}
        </div>
      ))}
    </nav>
  );
}

export default Breadcrumb;

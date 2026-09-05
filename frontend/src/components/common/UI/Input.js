import './Input.css';

function Input({ 
  type = 'text',
  label = null,
  placeholder = '',
  value,
  onChange,
  error = null,
  icon = null,
  disabled = false,
  fullWidth = true,
  className = ''
}) {
  return (
    <div className={`input-wrapper ${fullWidth ? 'input-full' : ''} ${className}`}>
      {label && <label className="input-label">{label}</label>}
      <div className="input-container">
        {icon && <span className="input-icon">{icon}</span>}
        <input
          type={type}
          className={`input ${icon ? 'input-with-icon' : ''} ${error ? 'input-error' : ''}`}
          placeholder={placeholder}
          value={value}
          onChange={onChange}
          disabled={disabled}
        />
      </div>
      {error && <span className="input-error-text">{error}</span>}
    </div>
  );
}

export default Input;

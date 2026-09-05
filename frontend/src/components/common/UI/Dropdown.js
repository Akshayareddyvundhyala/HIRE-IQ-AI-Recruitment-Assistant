import { useState, useRef, useEffect } from 'react';
import './Dropdown.css';

function Dropdown({ 
  label = null,
  options = [],
  value,
  onChange,
  placeholder = 'Select an option',
  disabled = false,
  error = null,
  fullWidth = true,
  className = ''
}) {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const selectedOption = options.find(opt => opt.value === value);

  return (
    <div className={`dropdown-wrapper ${fullWidth ? 'dropdown-full' : ''} ${className}`} ref={dropdownRef}>
      {label && <label className="dropdown-label">{label}</label>}
      <div 
        className={`dropdown ${isOpen ? 'dropdown-open' : ''} ${error ? 'dropdown-error' : ''} ${disabled ? 'dropdown-disabled' : ''}`}
        onClick={() => !disabled && setIsOpen(!isOpen)}
      >
        <span className={`dropdown-value ${!selectedOption ? 'dropdown-placeholder' : ''}`}>
          {selectedOption ? selectedOption.label : placeholder}
        </span>
        <span className="dropdown-arrow">▼</span>
      </div>
      {isOpen && !disabled && (
        <div className="dropdown-menu">
          {options.map((option) => (
            <div
              key={option.value}
              className={`dropdown-item ${option.value === value ? 'dropdown-item-selected' : ''}`}
              onClick={() => {
                onChange(option.value);
                setIsOpen(false);
              }}
            >
              {option.label}
            </div>
          ))}
        </div>
      )}
      {error && <span className="dropdown-error-text">{error}</span>}
    </div>
  );
}

export default Dropdown;

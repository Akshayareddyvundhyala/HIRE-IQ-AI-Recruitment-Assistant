import React from 'react';
import './Button.css';

/**
 * Button Component
 * Reusable button component with customizable props
 * @param {Object} props - Component props
 * @param {Function} props.onClick - Click handler function
 * @param {string} props.text - Button text
 * @param {string} props.type - Button type (primary, secondary, etc.)
 */
function Button({ onClick, text, type = 'primary' }) {
  return (
    <button className={`btn btn-${type}`} onClick={onClick}>
      {text}
    </button>
  );
}

export default Button;

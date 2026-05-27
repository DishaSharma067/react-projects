import { useState } from "react";

export const formStyles = `
  .form-field {
    margin-bottom: 1.1rem;
    width: 100%;
  }
  .form-field label {
    display: block;
    font-size: 12px;
    color: #333;

    font-weight: 500;
    letter-spacing: 0.02em;
    margin-bottom: 7px;
  }
  .form-field input {
    width: 100%;
    padding: 11px 15px;
    border: 1px solid #e0e0e8;
    border-radius: 10px;
    font-size: 13.5px;
    font-family: inherit;
    color: #1a1a2e;
    background: #fff;
    outline: none;
    transition: border-color .15s, box-shadow .15s;
    box-sizing: border-box;
  }
  .form-field input:focus {
    border-color: #534AB7;
    box-shadow: 0 0 0 3px rgba(83,74,183,0.10);
  }
  .form-field input:disabled {
    background: #f5f5f8;
    color: #aaa;
    cursor: not-allowed;
  }
  .form-field input.input-error {
    border-color: #e74c3c;
    box-shadow: 0 0 0 3px rgba(231,76,60,0.10);
  }
  .form-field .field-error {
    font-size: 11.5px;
    color: #c0392b;
    margin-top: 5px;
  }
  .form-field .field-hint {
    font-size: 11.5px;
    color: #999;
    margin-top: 5px;
  }
  .form-btn {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 8px;
    padding: 11px 20px;
    border: none;
    border-radius: 10px;
    font-size: 14px;
    font-weight: 500;
    font-family: inherit;
    cursor: pointer;
    transition: opacity .15s, transform .1s;
    width: 100%;
  }
  .form-btn:active { transform: scale(0.98); }
  .form-btn:disabled { opacity: .55; cursor: not-allowed; transform: none; }
  .form-btn.btn-primary {
    background: linear-gradient(120deg, #534AB7 0%, #D4537E 100%);
    color: #fff;
  }
  .form-btn.btn-primary:hover:not(:disabled) { opacity: .9; }
  .form-btn.btn-outline {
    background: #fff;
    color: #333;
    border: 1px solid #e0e0e8;
  }
  .form-btn.btn-outline:hover:not(:disabled) { background: #f7f7fc; border-color: #c8c8d8; }
  .form-divider {
    display: flex;
    align-items: center;
    gap: 10px;
    margin: 0.25rem 0;
    font-size: 11.5px;
    color: #aaa;
    letter-spacing: 0.05em;
  }
  .form-divider::before, .form-divider::after {
    content: '';
    flex: 1;
    height: 1px;
    background: #eee;
  }
  .form-checkbox-row {
    display: flex;
    align-items: center;
    gap: 7px;
    font-size: 12.5px;
    color: #666;
    cursor: pointer;
    user-select: none;
  }
  .form-checkbox-row input[type="checkbox"] {
    width: 14px;
    height: 14px;
    accent-color: #534AB7;
    cursor: pointer;
    flex-shrink: 0;
  }
  .form-alert {
    font-size: 12px;
    padding: 9px 13px;
    border-radius: 8px;
    margin-bottom: 0.85rem;
    line-height: 1.5;
  }
  .form-alert.alert-error   { color: #c0392b; background: #fdf0ef; border: 1px solid #f5c6c2; }
  .form-alert.alert-success { color: #1a7a4a; background: #edfaf3; border: 1px solid #b7e8cf; }
  .form-alert.alert-info    { color: #1a5fa8; background: #eaf3fd; border: 1px solid #b3d4f5; }
`;

let injected = false;
export function injectFormStyles() {
  if (injected || typeof document === "undefined") return;
  const tag = document.createElement("style");
  tag.textContent = formStyles;
  document.head.appendChild(tag);
  injected = true;
}

/** Label + input with optional error and hint */
export function FormField({
  id,
  label,
  type = "text",
  value,
  onChange,
  placeholder,
  disabled = false,
  error,
  hint,
  autoComplete,
}) {
  injectFormStyles();
  return (
    <div className="form-field">
      {label && <label htmlFor={id}>{label}</label>}
      <input
        id={id}
        type={type}
        value={value}
        onChange={(e) => onChange?.(e.target.value)}
        placeholder={placeholder}
        disabled={disabled}
        autoComplete={autoComplete}
        className={error ? "input-error" : ""}
      />
      {error && <p className="field-error">{error}</p>}
      {!error && hint && <p className="field-hint">{hint}</p>}
    </div>
  );
}

/** primary | outline button */
export function FormButton({
  children,
  onClick,
  variant = "primary",
  disabled = false,
  loading = false,
  loadingText = "Loading…",
}) {
  injectFormStyles();
  return (
    <button
      type="button"
      className={`form-btn btn-${variant}`}
      onClick={onClick}
      disabled={disabled || loading}
    >
      {loading ? loadingText : children}
    </button>
  );
}

/** Horizontal OR divider */
export function FormDivider({ label = "OR" }) {
  injectFormStyles();
  return <div className="form-divider">{label}</div>;
}

/** Checkbox with label */
export function FormCheckbox({ id, label, checked, onChange }) {
  injectFormStyles();
  return (
    <label className="form-checkbox-row" htmlFor={id}>
      <input
        id={id}
        type="checkbox"
        checked={checked}
        onChange={(e) => onChange?.(e.target.checked)}
      />
      {label}
    </label>
  );
}

/** Error / success / info alert banner */
export function FormAlert({ message, variant = "error" }) {
  injectFormStyles();
  if (!message) return null;
  return <div className={`form-alert alert-${variant}`}>{message}</div>;
}

/** Form wrapper — submits on Enter key */
export function Form({ children, onSubmit, className, style }) {
  const handleKeyDown = (e) => {
    if (e.key === "Enter" && e.target.tagName !== "TEXTAREA") {
      e.preventDefault();
      onSubmit?.();
    }
  };
  return (
    <div role="form" className={className} style={style} onKeyDown={handleKeyDown}>
      {children}
    </div>
  );
}
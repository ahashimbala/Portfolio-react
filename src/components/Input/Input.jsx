import { useId } from "react";
import "./Input.css";

const Input = ({
  as = "input",
  label,
  type = "text",
  placeholder,
  value = "",
  onChange,
  error,
  disabled = false,
  id,
  name,
  rows = 5,
  onBlur,
  classNames = {},
}) => {
  const isTextarea = as === "textarea";
  const generatedId = useId();
  const controlId = id || generatedId;
  const errorId = `${controlId}-error`;
  const controlClassName = classNames.control
    ? `input-control-custom ${classNames.control}`
    : "";

  const controlProps = {
    id: controlId,
    name,
    placeholder,
    value,
    onChange: (event) => onChange(event.target.value),
    onBlur,
    disabled,
    "aria-invalid": Boolean(error),
    "aria-describedby": errorId,
    className: controlClassName,
  };

  return (
    <div className={`input-group ${classNames.wrapper !== undefined ? "input-wrapper-custom" : ""} ${classNames.label ? "input-label-custom" : ""} ${classNames.error ? "input-error-custom" : ""} ${classNames.wrapper || ""}`}>
      {label && (
        <label htmlFor={controlId} className={classNames.label || "input-label"}>
          {label}
        </label>
      )}

      {isTextarea ? (
        <textarea {...controlProps} rows={rows} />
      ) : (
        <input {...controlProps} type={type} />
      )}

      {error && (
        <p
          id={errorId}
          aria-live="polite"
          aria-atomic="true"
          className={error
            ? `input-error ${classNames.error ? "input-error-custom" : ""} ${classNames.error || ""}`
            : "sr-only"}
        >
          {error || ""}
        </p>
      )}
    </div>
  );
};

export default Input;

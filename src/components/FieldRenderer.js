import React from "react";

const FieldRenderer = ({ field, value, onChange, error }) => {
  const id = field.name;

  const handleChange = (e) => {
    onChange(field.name, e.target.value);
  };

  const handleArrayChange = (index, newValue) => {
    const newArray = [...(value || [])];
    newArray[index] = newValue;
    onChange(field.name, newArray);
  };

  const addItem = () => {
    const newArray = [...(value || []), ""];
    onChange(field.name, newArray);
  };

  const removeItem = (index) => {
    const newArray = value.filter((_, i) => i !== index);
    onChange(field.name, newArray);
  };

  switch (field.type) {
    case "text":
    case "number":
      return (
        <div style={{ marginBottom: "15px" }}>
          <label htmlFor={id}>{field.label}</label><br />
          <input
            id={id}
            type={field.type}
            value={value || ""}
            onChange={handleChange}
            aria-required={field.validate?.some(v => v.name === "required")}
            aria-invalid={!!error}
          />
          {error && <div style={{ color: "red" }} role="alert">{error}</div>}
        </div>
      );

    case "select":
      return (
        <div style={{ marginBottom: "15px" }}>
          <label htmlFor={id}>{field.label}</label><br />
          <select
            id={id}
            value={value || ""}
            onChange={handleChange}
            aria-required={field.validate?.some(v => v.name === "required")}
            aria-invalid={!!error}
          >
            <option value="">Select</option>
            {field.options.map((option, index) => (
              <option key={index} value={option}>
                {option}
              </option>
            ))}
          </select>
          {error && <div style={{ color: "red" }} role="alert">{error}</div>}
        </div>
      );

    case "object":
      return (
        <fieldset style={{ marginBottom: "15px" }}>
          <legend>{field.label}</legend>
          {field.fields.map((subField) => (
            <FieldRenderer
              key={subField.name}
              field={subField}
              value={value ? value[subField.name] : ""}
              error={error ? error[subField.name] : null}
              onChange={(name, val) => {
                const updatedObject = {
                  ...(value || {}),
                  [subField.name]: val
                };
                onChange(field.name, updatedObject);
              }}
            />
          ))}
        </fieldset>
      );

    case "array":
      return (
        <div style={{ marginBottom: "15px" }}>
          <label>{field.label}</label><br />
          {(value || []).map((item, index) => (
            <div key={index} style={{ marginBottom: "8px" }}>
              <input
                type="text"
                value={item}
                onChange={(e) => handleArrayChange(index, e.target.value)}
                aria-label={`${field.label} ${index + 1}`}
              />
              <button type="button" onClick={() => removeItem(index)}>
                Remove
              </button>
            </div>
          ))}
          <button type="button" onClick={addItem}>
            Add Phone
          </button>
          {error && <div style={{ color: "red" }} role="alert">{error}</div>}
        </div>
      );

    default:
      return null;
  }
};

export default FieldRenderer;

import React, { useState, useEffect } from "react";
import FieldRenderer from "./FieldRenderer";
import { validators } from "./validators";

const STORAGE_KEY = "dynamicFormData";

const FormRenderer = ({ schema }) => {
  const [formData, setFormData] = useState(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved ? JSON.parse(saved) : {};
  });

  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(formData));
  }, [formData]);

  const setNestedValue = (obj, path, value) => {
    const keys = path.split(".");
    const lastKey = keys.pop();
    const newObj = { ...obj };
    let temp = newObj;
    keys.forEach((key) => {
      temp[key] = temp[key] || {};
      temp = temp[key];
    });
    temp[lastKey] = value;
    return newObj;
  };

  const handleChange = (name, value) => {
    setFormData((prev) => setNestedValue(prev, name, value));
  };

  const validateField = async (field, value) => {
    if (!field.validate) return null;
    for (let rule of field.validate) {
      const validator = validators[rule.name || rule];
      const arg = rule.arg;
      const error =
        validator.length > 1
          ? await validator(value, arg)
          : await validator(value);
      if (error) return error;
    }
    return null;
  };

  const validateFieldsRecursively = async (fields, data) => {
    let errors = {};
    for (let field of fields) {
      if (field.type === "object") {
        const nestedErrors = await validateFieldsRecursively(
          field.fields,
          data[field.name] || {}
        );
        if (Object.keys(nestedErrors).length > 0) {
          errors[field.name] = nestedErrors;
        }
      } else {
        const error = await validateField(field, data[field.name]);
        if (error) errors[field.name] = error;
      }
    }
    return errors;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    const newErrors = await validateFieldsRecursively(
      schema.fields,
      formData
    );
    setErrors(newErrors);
    setLoading(false);

    if (Object.keys(newErrors).length === 0) {
      console.log("Submitted Data:", formData);
      alert("Form submitted successfully!");
      localStorage.removeItem(STORAGE_KEY);
    }
  };

  return (
    <form onSubmit={handleSubmit} aria-label="Dynamic Form">
      {schema.fields.map((field) => (
        <FieldRenderer
          key={field.name}
          field={field}
          value={formData[field.name]}
          error={errors[field.name]}
          onChange={handleChange}
        />
      ))}
      <button type="submit" disabled={loading}>
        {loading ? "Validating..." : "Submit"}
      </button>
    </form>
  );
};

export default FormRenderer;

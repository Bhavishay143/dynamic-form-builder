import React, { useState } from "react";
import FieldRenderer from "../src/components/FieldRenderer";

export default {
  title: "Dynamic Form/FieldRenderer",
  component: FieldRenderer,
};

export const TextField = () => {
  const [value, setValue] = useState("");
  const field = {
    name: "fullName",
    label: "Full Name",
    type: "text",
    validate: ["required"],
  };

  return (
    <FieldRenderer
      field={field}
      value={value}
      onChange={setValue}
      error={value === "" ? "This field is required" : ""}
    />
  );
};

export const SelectField = () => {
  const [value, setValue] = useState("");
  const field = {
    name: "country",
    label: "Country",
    type: "select",
    options: ["India", "USA", "UK"],
  };

  return (
    <FieldRenderer
      field={field}
      value={value}
      onChange={setValue}
      error=""
    />
  );
};

export const RepeatField = () => {
  const [value, setValue] = useState([]);
  const field = {
    name: "phoneNumbers",
    label: "Phone Numbers",
    type: "repeat",
    fields: [
      {
        name: "phone",
        label: "Phone Number",
        type: "text",
        validate: ["required"],
      },
    ],
  };

  return (
    <FieldRenderer
      field={field}
      value={value}
      onChange={setValue}
      error=""
    />
  );
};

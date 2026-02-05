import React from "react";
import FormRenderer from "./components/FormRenderer";
import formSchema from "./schemas/formSchema";

function App() {
  return (
    <div style={{ padding: "20px" }}>
      <h1>Dynamic Form Builder</h1>
      <FormRenderer schema={formSchema} />
    </div>
  );
}

export default App;

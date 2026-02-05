const formSchema = {
  fields: [
    {
      name: "username",
      label: "Username",
      type: "text",
      placeholder: "Enter username",
      validate: [
        { name: "required" },
        { name: "minLength", arg: 3 },
        { name: "asyncUnique" }
      ]
    },
    {
      name: "fullName",
      label: "Full Name",
      type: "text",
      placeholder: "Enter your full name",
      validate: [{ name: "required" }]
    },
    {
      name: "age",
      label: "Age",
      type: "number",
      placeholder: "Enter your age",
      validate: [{ name: "required" }]
    },
    {
      name: "country",
      label: "Country",
      type: "select",
      options: ["India", "USA", "UK", "Canada"],
      validate: [{ name: "required" }]
    },
    {
      name: "address",
      label: "Address",
      type: "object",
      fields: [
        {
          name: "street",
          label: "Street",
          type: "text",
          validate: [{ name: "required" }]
        },
        {
          name: "city",
          label: "City",
          type: "text",
          validate: [{ name: "required" }]
        },
        {
          name: "pincode",
          label: "Pincode",
          type: "text",
          validate: [{ name: "required" }]
        }
      ]
    },
    {
      name: "phoneNumbers",
      label: "Phone Numbers",
      type: "array",
      validate: [{ name: "required" }]
    }
  ]
};

export default formSchema;

export const validators = {
  required: (value) => {
    if (!value || (Array.isArray(value) && value.length === 0)) {
      return "This field is required";
    }
    return null;
  },

  minLength: (value, length = 3) => {
    if (value && value.length < length) {
      return `Minimum length is ${length}`;
    }
    return null;
  },

  asyncUnique: async (value) => {
    if (!value) return null;
    // Simulated API call
    return new Promise((resolve) => {
      setTimeout(() => {
        if (value.toLowerCase() === "admin") {
          resolve("This value is already taken");
        } else {
          resolve(null);
        }
      }, 800);
    });
  }
};

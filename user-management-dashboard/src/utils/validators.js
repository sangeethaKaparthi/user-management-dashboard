export const validateForm = (form) => {
  const errors = {};

  if (!form.firstName.trim()) {
    errors.firstName = "First Name is required";
  }

  if (!form.lastName.trim()) {
    errors.lastName = "Last Name is required";
  }

  if (!form.email.trim()) {
    errors.email = "Email is required";
  } else if (!/\S+@\S+\.\S+/.test(form.email)) {
    errors.email = "Invalid Email";
  }

  if (!form.department.trim()) {
    errors.department = "Department is required";
  }

  return errors;
};
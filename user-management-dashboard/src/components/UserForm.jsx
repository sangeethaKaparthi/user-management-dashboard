import { useState, useEffect } from "react";
import { validateForm } from "../utils/validators";

function UserForm({ onAddUser, onUpdateUser, editingUser }) {
  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    email: "",
    department: "",
  });
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (editingUser) {
      setForm(editingUser);
    } else {
      setForm({
        firstName: "",
        lastName: "",
        email: "",
        department: "",
      });
    }
  }, [editingUser]);

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
  e.preventDefault();

  const validationErrors = validateForm(form);

  if (Object.keys(validationErrors).length > 0) {
    setErrors(validationErrors);
    return;
  }

  setErrors({});

  if (editingUser) {
    onUpdateUser(form);
  } else {
    onAddUser(form);
  }

  setForm({
    firstName: "",
    lastName: "",
    email: "",
    department: "",
  });
};


  return (
    <form onSubmit={handleSubmit}>
      <input
        name="firstName"
        placeholder="First Name"
        value={form.firstName}
        onChange={handleChange}
      />

      {errors.firstName && (
        <p style={{ color: "red" }}>
        {errors.firstName}
        </p>
      )}

      <input
        name="lastName"
        placeholder="Last Name"
        value={form.lastName}
        onChange={handleChange}
      />
      {errors.lastName && (
        <p style={{ color: "red" }}>
        {errors.lastName}
        </p>
      )}

      <input
        name="email"
        placeholder="Email"
        value={form.email}
        onChange={handleChange}
      />


      {errors.email && (
        <p style={{ color: "red" }}>
        {errors.email}
        </p>
      )}

      <input
        name="department"
        placeholder="Department"
        value={form.department}
        onChange={handleChange}
      />
      {errors.department && (
        <p style={{ color: "red" }}>
        {errors.department}
        </p>
      )}

      <button type="submit">
        {editingUser ? "Update User" : "Add User"}
      </button>
    </form>
  );
}

export default UserForm;
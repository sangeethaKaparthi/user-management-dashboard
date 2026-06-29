import { useState, useEffect } from "react";
import { getUsers } from "./api/userService";
import UserTable from "./components/UserTable";
import SearchBar from "./components/SearchBar";
import Pagination from "./components/Pagination";
import UserForm from "./components/UserForm";
import { createUser } from "./api/userService";
import { updateUser } from "./api/userService";
import { deleteUser } from "./api/userService";
import FilterPopup from "./components/FilterPopup";
import { FaUsers } from "react-icons/fa";
import { Toaster, toast } from "react-hot-toast";

import "./styles/style.css";

function App() {
  const [users, setUsers] = useState([]);
  const [error, setError] = useState("");
  const [searchTerm, setSearchTerm] = useState("");
  const [sortField, setSortField] = useState("");
  const [sortOrder, setSortOrder] = useState("asc");
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(5);
  const [editingUser, setEditingUser] = useState(null);
  const [departmentFilter, setDepartmentFilter] = useState("All");
  const [loading, setLoading] = useState(true);




  useEffect(() => {
  const fetchUsers = async () => {
    setLoading(true);

    try {
      const response = await getUsers();

      const departments = ["IT", "HR", "Sales", "Engineering"];

      const mappedUsers = response.data.map((user, index) => {
        const names = user.name.split(" ");

        return {
          id: user.id,
          firstName: names[0],
          lastName: names.slice(1).join(" "),
          email: user.email,
          department: departments[index % departments.length],
        };
      });

      setUsers(mappedUsers);
    } catch (err) {
      setError("Failed to fetch users");
    } finally {
      setLoading(false);
    }
  };

  fetchUsers();
}, []);

      const filteredUsers = users.filter((user) => {
  const matchesSearch =
    user.firstName.toLowerCase().includes(searchTerm.toLowerCase()) ||
    user.lastName.toLowerCase().includes(searchTerm.toLowerCase()) ||
    user.email.toLowerCase().includes(searchTerm.toLowerCase());

  const matchesDepartment =
    departmentFilter === "All" ||
    user.department === departmentFilter;

  return matchesSearch && matchesDepartment;
});

  const sortedUsers = [...filteredUsers].sort((a, b) => {
  if (!sortField) return 0;

  const valueA = a[sortField].toLowerCase();
  const valueB = b[sortField].toLowerCase();

  return sortOrder === "asc"
    ? valueA.localeCompare(valueB)
    : valueB.localeCompare(valueA);
});
  const startIndex = (currentPage - 1) * pageSize;
const endIndex = startIndex + pageSize;

const paginatedUsers = sortedUsers.slice(startIndex, endIndex);
  const handleAddUser = async (newUser) => {
  try {
    const response = await createUser(newUser);

    setUsers((prevUsers) => [
      ...prevUsers,
      {
        id: prevUsers.length + 1,
        ...response.data,
      },
    ]);
    toast.success("User added successfully 🎉");
  } catch (error) {
    console.log(error);
  }
};
  const handleUpdateUser = async (updatedUser) => {
  try {
    await updateUser(updatedUser.id, updatedUser);

    setUsers(
      users.map((user) =>
        user.id === updatedUser.id ? updatedUser : user
      )
    );
    toast.success("User updated successfully ✏️");

    setEditingUser(null);
  } catch (error) {
    console.log(error);
  }
};
   const handleDelete = async (id) => {
  const confirmDelete = window.confirm(
    "Are you sure you want to delete this user?"
  );

  if (!confirmDelete) return;

  try {
    await deleteUser(id);

    setUsers(users.filter((user) => user.id !== id));
    toast.success("User deleted successfully 🗑️");
  } catch (error) {
    console.log(error);
  }
};
  if (loading) {
  return (
    <div className="loader-container">
      <div className="loader"></div>
    </div>
  );
}

  return (
    <div className="container">
      <Toaster
        position="top-center"
        reverseOrder={false}
      />
      <h1>👥 User Management Dashboard </h1>
      <SearchBar
        searchTerm={searchTerm}
        setSearchTerm={setSearchTerm}
      />
       <FilterPopup
          departmentFilter={departmentFilter}
          setDepartmentFilter={setDepartmentFilter}
      />

      {error && <p>{error}</p>}

      <UserForm
        onAddUser={handleAddUser}
        onUpdateUser={handleUpdateUser}
        editingUser={editingUser}
      />


      {paginatedUsers.length === 0 ? (
        <h3>No users found.</h3>
      ) : (
        <UserTable
          users={paginatedUsers}
          onEdit={setEditingUser}
          onDelete={handleDelete}
        />
      )}

      <Pagination
        currentPage={currentPage}
        setCurrentPage={setCurrentPage}
        pageSize={pageSize}
        setPageSize={setPageSize}
        totalUsers={sortedUsers.length}
      />
    </div>
  );
}

export default App;
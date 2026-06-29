# 👥 User Management Dashboard

A responsive User Management Dashboard built with **React.js** that allows administrators to perform complete CRUD (Create, Read, Update, Delete) operations on users using the JSONPlaceholder REST API.

---

## Features

- Fetch users from REST API
- Search users by First Name, Last Name, and Email
- Filter users by Department
- Sort users
- Pagination with page size selection
- Add new users
- Edit existing users
- Delete users with confirmation
- Form validation
- Loading spinner
- Error handling
- Responsive design
- Toast notifications for Add, Update, and Delete actions

---

## Tech Stack

- React.js
- JavaScript (ES6+)
- Axios
- React Hooks
- React Hot Toast
- React Icons
- HTML5
- CSS3

---

## Installation

Clone the repository

```bash
git clone <your-github-repository-url>
```

Navigate to the project

```bash
cd user-management-dashboard
```

Install dependencies

```bash
npm install
```

Start the development server

```bash
npm run dev
```

The application will run at:

```
http://localhost:5173
```

---

## API Used

JSONPlaceholder

```
https://jsonplaceholder.typicode.com/users
```

HTTP Methods Used

- GET
- POST
- PUT
- DELETE

---

## Folder Structure

```text
src/
│
├── api/
│   └── userService.js
│
├── components/
│   ├── FilterPopup.jsx
│   ├── Pagination.jsx
│   ├── SearchBar.jsx
│   ├── UserForm.jsx
│   └── UserTable.jsx
│
├── styles/
│   └── style.css
│
├── utils/
│   └── validators.js
│
├── App.jsx
└── main.jsx
```

---

## Functionalities

### User Management

- View Users
- Add User
- Edit User
- Delete User

### Search & Filter

- Search by First Name
- Search by Last Name
- Search by Email
- Filter by Department

### Pagination

- Previous / Next navigation
- Page size selection

### Validation

- Required field validation
- Email validation

### User Experience

- Loading Spinner
- Toast Notifications
- Confirmation before Delete
- Responsive Design

---

## Engineering Assumptions

The JSONPlaceholder API returns a single **name** field.

To meet the project requirements:

- The **name** field is split into **First Name** and **Last Name**.
- Since the API does not provide a **Department**, departments are assigned programmatically from a predefined list (IT, HR, Sales, Engineering).

These assumptions allow the dashboard to display the required fields while using the mock API.

---

## Challenges Faced

### 1. JSONPlaceholder is a mock API

POST, PUT, and DELETE requests are simulated and do not permanently modify the server data.

**Solution**

The application updates the local React state after successful API responses so that users immediately see the changes.

---

### 2. Missing First Name, Last Name, and Department

The API only returns a full name.

**Solution**

The full name is split into First Name and Last Name, and departments are assigned locally.

---

### 3. Responsive Table

Large tables can overflow on smaller screens.

**Solution**

Used responsive CSS with horizontal scrolling and media queries.




##  Author

**Sangeetha Kaparthi**

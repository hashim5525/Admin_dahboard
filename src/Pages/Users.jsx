import { useState } from "react";
import usersData from "../data/users";

function Users() {
  const [users, setUsers] = useState(usersData);
  const [search, setSearch] = useState("");

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [role, setRole] = useState("");

  const [editId, setEditId] = useState(null);

  // Delete User
  function deleteUser(id) {
    const updatedUsers = users.filter((user) => user.id !== id);
    setUsers(updatedUsers);
  }

  // Add User
  function addUser(e) {
    e.preventDefault();

    const newUser = {
      id: users.length + 1,
      name: name,
      email: email,
      role: role,
    };

    setUsers([...users, newUser]);

    setName("");
    setEmail("");
    setRole("");
  }

  // Edit User
  function editUser(user) {
    setName(user.name);
    setEmail(user.email);
    setRole(user.role);
    setEditId(user.id);
  }

  // Update User
  function updateUser(e) {
    e.preventDefault();

    const updatedUsers = users.map((user) => {
      if (user.id === editId) {
        return {
          ...user,
          name: name,
          email: email,
          role: role,
        };
      }

      return user;
    });

    setUsers(updatedUsers);

    setEditId(null);
    setName("");
    setEmail("");
    setRole("");
  }

  return (
    <div>
      <h1>Users</h1>

      {/* Add / Update Form */}
      <form onSubmit={editId ? updateUser : addUser}>
        <input
          type="text"
          placeholder="Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          type="text"
          placeholder="Role"
          value={role}
          onChange={(e) => setRole(e.target.value)}
        />

        <button type="submit">
          {editId ? "Update User" : "Add User"}
        </button>
      </form>

      {/* Search */}
      <input
        type="text"
        placeholder="Search User..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      {/* Table */}
      <table className="user-table">
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Email</th>
            <th>Role</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>
          {users
            .filter((user) =>
              user.name.toLowerCase().includes(search.toLowerCase())
            )
            .map((user) => (
              <tr key={user.id}>
                <td>{user.id}</td>
                <td>{user.name}</td>
                <td>{user.email}</td>
                <td>{user.role}</td>

                <td>
                  <button onClick={() => editUser(user)}>
                    Edit
                  </button>

                  <button onClick={() => deleteUser(user.id)}>
                    Delete
                  </button>
                </td>
              </tr>
            ))}
        </tbody>
      </table>
    </div>
  );
}

export default Users;
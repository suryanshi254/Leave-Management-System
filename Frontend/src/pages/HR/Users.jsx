import { useEffect, useState } from "react";
import DashboardLayout from "../../layouts/DashboardLayout";
// import {getEmployees,deleteEmployee,} from "../../services/hrService";
import {getEmployees,deleteEmployee,createEmployee,updateEmployee,} from "../../services/hrService";
import "./Users.css";

function Users() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showAddModal, setShowAddModal] = useState(false);
  const [isEditMode, setIsEditMode] = useState(false);
const [selectedUserId, setSelectedUserId] = useState(null);

const [newUser, setNewUser] = useState({
  name: "",
  email: "",
  password: "",
  role: "Employee",
});

  const fetchEmployees = async () => {
    try {

        const data = await getEmployees();

        setUsers(
            data.filter(user => user.isActive)
        );

    }
    catch (error) {

        console.error(error);

        alert("Unable to load employees.");

    }
    finally {

        setLoading(false);

    }
};

  useEffect(() => {
    fetchEmployees();
  }, []);

  const handleDelete = async (userId) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this employee?"
    );

    if (!confirmDelete) return;

    try {
      await deleteEmployee(userId);

      alert("Employee deactivated successfully.");

      fetchEmployees();
    } catch (error) {
      console.error(error);
      alert(error.response?.data || "Unable to delete employee.");
    }
  };

  const handleEdit = (user) => {

  setIsEditMode(true);

  setSelectedUserId(user.userId);

  setNewUser({
    name: user.name,
    email: user.email,
    password: "",
    role: user.role,
    isActive: user.isActive,
  });

  setShowAddModal(true);
};

const handleAdd = () => {
  setShowAddModal(true);
};
const handleSaveUser = async () => {

  if (!newUser.name || !newUser.email) {
    alert("Please fill all fields.");
    return;
  }

  try {

    if (isEditMode) {

      await updateEmployee(selectedUserId, {
        name: newUser.name,
        email: newUser.email,
        isActive: newUser.isActive,
      });

      alert("Employee updated successfully.");

    } else {

      await createEmployee(newUser);

      alert("Employee added successfully.");

    }

    setShowAddModal(false);

    setIsEditMode(false);

    setSelectedUserId(null);

    setNewUser({
      name: "",
      email: "",
      password: "",
      role: "Employee",
      isActive: true,
    });

    fetchEmployees();

  } catch (error) {

    console.error(error);

    alert(error.response?.data || "Operation failed.");

  }

};
  return (
    <DashboardLayout>
      <div className="users-container">

        <div className="users-header">
          <h1>Users Management</h1>

          <button
            className="add-user-btn"
            onClick={handleAdd}
          >
            Add User
          </button>
        </div>

        {loading ? (
          <p>Loading...</p>
        ) : (
          <table className="users-table">

            <thead>

              <tr>
                <th>Name</th>
                <th>Email</th>
                <th>Role</th>
                <th>Available</th>
                <th>Used</th>
                <th>Status</th>
                <th>Action</th>
              </tr>

            </thead>

            <tbody>

              {users.length === 0 ? (
                <tr>
                  <td colSpan="7">
                    No employees found.
                  </td>
                </tr>
              ) : (
                users.map((user) => (

                  <tr key={user.userId}>

                    <td>{user.name}</td>

                    <td>{user.email}</td>

                    <td>{user.role}</td>

                    <td>{user.availableLeaves}</td>

                    <td>{user.usedLeaves}</td>

                    <td>
                      <span
                        className={`status ${
                          user.isActive ? "active" : "inactive"
                        }`}
                      >
                        {user.isActive ? "Active" : "Inactive"}
                      </span>
                    </td>

                    <td>

                      <button
                        className="edit-btn"
                        onClick={() => handleEdit(user)}
                      >
                        Edit
                      </button>

                      <button
                        className="delete-btn"
                        onClick={() =>
                          handleDelete(user.userId)
                        }
                      >
                        Deactivate
                      </button>

                    </td>

                  </tr>

                ))
              )}

            </tbody>

          </table>
        )}

      </div>
      {showAddModal && (
  <div className="modal-overlay">

    <div className="modal">

      <h2>
  {isEditMode ? "Edit Employee" : "Add Employee"}
</h2>

      <input
        type="text"
        placeholder="Name"
        value={newUser.name}
        onChange={(e) =>
          setNewUser({
            ...newUser,
            name: e.target.value,
          })
        }
      />

      <input
        type="email"
        placeholder="Email"
        value={newUser.email}
        onChange={(e) =>
          setNewUser({
            ...newUser,
            email: e.target.value,
          })
        }
      />
      {isEditMode && (
  <select
    value={newUser.isActive ? "true" : "false"}
    onChange={(e) =>
      setNewUser({
        ...newUser,
        isActive: e.target.value === "true",
      })
    }
  >
    <option value="true">Active</option>
    <option value="false">Inactive</option>
  </select>
)}


 {!isEditMode && (
  <input
    type="password"
    placeholder="Password"
    value={newUser.password}
    onChange={(e) =>
      setNewUser({
        ...newUser,
        password: e.target.value,
      })
    }
  />
)};


{!isEditMode && (
  <select
    value={newUser.role}
    onChange={(e) =>
      setNewUser({
        ...newUser,
        role: e.target.value,
      })
    }
  >
    <option>Employee</option>
    <option>Manager</option>
    <option>HR</option>
  </select>
)}

      <div className="modal-buttons">

        <button
          onClick={() => setShowAddModal(false)}
        >
          Cancel
        </button>

        <button
          onClick={handleSaveUser}
        >
          Save
        </button>

      </div>

    </div>

  </div>
)}
    </DashboardLayout>
  );
}

export default Users;
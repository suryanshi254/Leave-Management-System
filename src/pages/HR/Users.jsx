import DashboardLayout from "../../layouts/DashboardLayout";
import "./Users.css";

function Users() {

  const users = [
    {
      id: 1,
      name: "Rahul Sharma",
      department: "Engineering",
      role: "Employee",
      manager: "Amit Verma",
      status: "Active",
    },
    {
      id: 2,
      name: "Anjali Singh",
      department: "HR",
      role: "Manager",
      manager: "Priya Mehta",
      status: "Active",
    },
    {
      id: 3,
      name: "Vikas Kumar",
      department: "Finance",
      role: "Employee",
      manager: "Anjali Singh",
      status: "Inactive",
    },
  ];

  return (
    <DashboardLayout>

      <div className="users-container">

        <div className="users-header">
          <h1>Users Management</h1>

          <button className="add-user-btn">
            Add User
          </button>
        </div>

        <table className="users-table">

          <thead>

            <tr>
              <th>Name</th>
              <th>Department</th>
              <th>Role</th>
              <th>Manager</th>
              <th>Status</th>
              <th>Action</th>
            </tr>

          </thead>

          <tbody>

            {users.map((user) => (

              <tr key={user.id}>

                <td>{user.name}</td>

                <td>{user.department}</td>

                <td>{user.role}</td>

                <td>{user.manager}</td>

                <td>
                  <span
                    className={`status ${user.status.toLowerCase()}`}
                  >
                    {user.status}
                  </span>
                </td>

                <td>

                  <button className="edit-btn">
                    Edit
                  </button>

                </td>

              </tr>

            ))}

          </tbody>

        </table>

      </div>

    </DashboardLayout>
  );
}

export default Users;
import DashboardLayout from "../../layouts/DashboardLayout";
import "./TeamCalendar.css";

function TeamCalendar() {

    const leaveCalendar = [
        {
            id: 1,
            employee: "Rahul Sharma",
            department: "Engineering",
            leaveType: "Casual",
            from: "10 Jul 2026",
            to: "12 Jul 2026",
            status: "Approved"
        },
        {
            id: 2,
            employee: "Anjali Singh",
            department: "HR",
            leaveType: "Sick",
            from: "15 Jul 2026",
            to: "15 Jul 2026",
            status: "Pending"
        },
        {
            id: 3,
            employee: "Vikas Kumar",
            department: "Finance",
            leaveType: "Annual",
            from: "20 Jul 2026",
            to: "22 Jul 2026",
            status: "Approved"
        }
    ];

    return (

        <DashboardLayout>

            <div className="calendar-container">

                <div className="calendar-header">

                    <h1>Team Leave Calendar</h1>

                    <button className="calendar-btn">
                        Export Calendar
                    </button>

                </div>

                <table className="calendar-table">

                    <thead>

                        <tr>

                            <th>Employee</th>
                            <th>Department</th>
                            <th>Leave Type</th>
                            <th>From</th>
                            <th>To</th>
                            <th>Status</th>

                        </tr>

                    </thead>

                    <tbody>

                        {leaveCalendar.map((leave) => (

                            <tr key={leave.id}>

                                <td>{leave.employee}</td>

                                <td>{leave.department}</td>

                                <td>{leave.leaveType}</td>

                                <td>{leave.from}</td>

                                <td>{leave.to}</td>

                                <td>

                                    <span
                                        className={`status ${leave.status.toLowerCase()}`}
                                    >
                                        {leave.status}
                                    </span>

                                </td>

                            </tr>

                        ))}

                    </tbody>

                </table>

            </div>

        </DashboardLayout>

    );

}

export default TeamCalendar;
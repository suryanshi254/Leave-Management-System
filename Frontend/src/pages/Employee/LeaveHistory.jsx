import DashboardLayout from "../../layouts/DashboardLayout";
import "./LeaveHistory.css";

function LeaveHistory() {

    const leaveHistory = [
        {
            id: 1,
            type: "Casual",
            startDate: "02 Jul 2026",
            endDate: "03 Jul 2026",
            days: 2,
            status: "Approved"
        },
        {
            id: 2,
            type: "Sick",
            startDate: "08 Jul 2026",
            endDate: "08 Jul 2026",
            days: 1,
            status: "Pending"
        },
        {
            id: 3,
            type: "Annual",
            startDate: "20 Jul 2026",
            endDate: "22 Jul 2026",
            days: 3,
            status: "Rejected"
        }
    ];

    return (

        <DashboardLayout>

            <div className="history-container">

                <h1>Leave History</h1>

                <table className="history-table">

                    <thead>

                        <tr>
                            <th>Leave Type</th>
                            <th>Start Date</th>
                            <th>End Date</th>
                            <th>No. of Days</th>
                            <th>Status</th>
                        </tr>

                    </thead>

                    <tbody>

                        {leaveHistory.map((leave) => (

                            <tr key={leave.id}>

                                <td>{leave.type}</td>

                                <td>{leave.startDate}</td>

                                <td>{leave.endDate}</td>

                                <td>{leave.days}</td>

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

export default LeaveHistory;
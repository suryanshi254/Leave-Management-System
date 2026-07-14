import DashboardLayout from "../../layouts/DashboardLayout";
import "./Approvals.css";

const Approvals = () => {

    const requests = [

        {
            id: 1,
            employee: "Rahul Sharma",
            leaveType: "Casual",
            from: "10 Jul 2026",
            to: "12 Jul 2026",
            days: 2,
            reason: "Family Function",
            status: "Pending"
        },

        {
            id: 2,
            employee: "Anjali Singh",
            leaveType: "Sick",
            from: "15 Jul 2026",
            to: "15 Jul 2026",
            days: 1,
            reason: "Medical Appointment",
            status: "Pending"
        },

        {
            id: 3,
            employee: "Vikas Kumar",
            leaveType: "Annual",
            from: "20 Jul 2026",
            to: "22 Jul 2026",
            days: 3,
            reason: "Vacation",
            status: "Pending"
        }

    ];
    const handleApprove = (employee) => {
        alert(`${employee}'s leave approved`);
    };

    const handleReject = (employee) => {
        alert(`${employee}'s leave rejected`);
    };

    return (
        <DashboardLayout>
            <div className="approval-container">

                <h1>Leave Approvals</h1>

                <table className="approval-table">

                    <thead>

                        <tr>

                            <th>Employee</th>
                            <th>Leave Type</th>
                            <th>From</th>
                            <th>To</th>
                            <th>Days</th>
                            <th>Reason</th>
                            <th>Status</th>
                            <th>Action</th>

                        </tr>

                    </thead>

                    <tbody>

                        {requests.map((request) => (

                            <tr key={request.id}>

                                <td>{request.employee}</td>

                                <td>{request.leaveType}</td>

                                <td>{request.from}</td>

                                <td>{request.to}</td>

                                <td>{request.days}</td>

                                <td>{request.reason}</td>

                                <td>

                                    <span className="pending-status">
                                        {request.status}
                                    </span>

                                </td>

                                <td>

                                    <button
                                        className="approve-btn"
                                        onClick={() => handleApprove(request.employee)}
                                    >
                                        Approve
                                    </button>

                                    <button
                                        className="reject-btn"
                                        onClick={() => handleReject(request.employee)}
                                    >
                                        Reject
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

export default Approvals;
import { useEffect, useState } from "react";
import DashboardLayout from "../../layouts/DashboardLayout";
import { getTeamCalendar } from "../../services/managerService";
import "./TeamCalendar.css";

function TeamCalendar() {

    const [leaveCalendar, setLeaveCalendar] = useState([]);
    const [loading, setLoading] = useState(true);

    const fetchCalendar = async () => {
        try {
            const data = await getTeamCalendar();
            setLeaveCalendar(data);
        }
        catch (error) {
            console.error(error);
            alert("Unable to load team calendar.");
        }
        finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchCalendar();
    }, []);

    return (

        <DashboardLayout>

            <div className="calendar-container">

                <div className="calendar-header">

                    <h1>Team Leave Calendar</h1>

                </div>

                {loading ? (
                    <p>Loading...</p>
                ) : (

                    <table className="calendar-table">

                        <thead>

                            <tr>

                                <th>Employee</th>
                                <th>Leave Type</th>
                                <th>From</th>
                                <th>To</th>
                                <th>Status</th>

                            </tr>

                        </thead>

                        <tbody>

                            {leaveCalendar.length === 0 ? (

                                <tr>
                                    <td colSpan="5">
                                        No approved leaves found.
                                    </td>
                                </tr>

                            ) : (

                                leaveCalendar.map((leave, index) => (

                                    <tr key={index}>

                                        <td>{leave.employeeName}</td>

                                        <td>{leave.leaveType}</td>

                                        <td>{leave.startDate}</td>

                                        <td>{leave.endDate}</td>

                                        <td>

                                            <span
                                                className={`status ${leave.status.toLowerCase()}`}
                                            >
                                                {leave.status}
                                            </span>

                                        </td>

                                    </tr>

                                ))

                            )}

                        </tbody>

                    </table>

                )}

            </div>

        </DashboardLayout>

    );
}

export default TeamCalendar;
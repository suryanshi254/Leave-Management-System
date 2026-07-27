import { useEffect, useState } from "react";
import DashboardLayout from "../../layouts/DashboardLayout";
import { getReport } from "../../services/reportService";
import "./Reports.css";

function Reports() {

    const [report, setReport] = useState(null);
    const [loading, setLoading] = useState(true);

    const fetchReport = async () => {
        try {

            const data = await getReport();

            setReport(data);

        } catch (error) {

            console.error(error);

            alert("Unable to load report.");

        } finally {

            setLoading(false);

        }
    };

    useEffect(() => {
        fetchReport();
    }, []);

    if (loading) {
        return (
            <DashboardLayout>
                <h2>Loading...</h2>
            </DashboardLayout>
        );
    }

    return (

        <DashboardLayout>

            <div className="reports-container">

                <h1>Reports Dashboard</h1>

                <div className="report-grid">

                    <div className="card">
                        <h3>Total Employees</h3>
                        <h2>{report.totalEmployees}</h2>
                    </div>

                    <div className="card">
                        <h3>Active Employees</h3>
                        <h2>{report.activeEmployees}</h2>
                    </div>

                    <div className="card">
                        <h3>Inactive Employees</h3>
                        <h2>{report.inactiveEmployees}</h2>
                    </div>

                    <div className="card">
                        <h3>Pending Requests</h3>
                        <h2>{report.pendingRequests}</h2>
                    </div>

                    <div className="card">
                        <h3>Approved Requests</h3>
                        <h2>{report.approvedRequests}</h2>
                    </div>

                    <div className="card">
                        <h3>Rejected Requests</h3>
                        <h2>{report.rejectedRequests}</h2>
                    </div>

                    <div className="card">
                        <h3>Total Holidays</h3>
                        <h2>{report.totalHolidays}</h2>
                    </div>

                    <div className="card">
                        <h3>Annual Leaves</h3>
                        <h2>{report.annualLeaves}</h2>
                    </div>

                </div>

            </div>

        </DashboardLayout>

    );

}

export default Reports;
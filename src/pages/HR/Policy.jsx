import { useState } from "react";
import DashboardLayout from "../../layouts/DashboardLayout";
import "./Policy.css";

function Policy() {

    const [policy, setPolicy] = useState({
        annualQuota: 10,
        q1: 4,
        q2: 2,
        q3: 2,
        q4: 2,
        advanceLeave: "No",
        expiry: "No",
        minimumDays: 2
    });

    const handleChange = (e) => {

        setPolicy({

            ...policy,

            [e.target.name]: e.target.value

        });

    };

    const handleSubmit = (e) => {

        e.preventDefault();

        alert("Leave Policy Saved Successfully!");

        console.log(policy);

    };

    return (

        <DashboardLayout>

            <div className="policy-container">

                <h1>Leave Policy Configuration</h1>

                <form
                    className="policy-form"
                    onSubmit={handleSubmit}
                >

                    <div className="form-group">

                        <label>Annual Leave Quota</label>

                        <input
                            type="number"
                            name="annualQuota"
                            value={policy.annualQuota}
                            onChange={handleChange}
                        />

                    </div>

                    <div className="quarter-grid">

                        <div className="form-group">

                            <label>Quarter 1</label>

                            <input
                                type="number"
                                name="q1"
                                value={policy.q1}
                                onChange={handleChange}
                            />

                        </div>

                        <div className="form-group">

                            <label>Quarter 2</label>

                            <input
                                type="number"
                                name="q2"
                                value={policy.q2}
                                onChange={handleChange}
                            />

                        </div>

                        <div className="form-group">

                            <label>Quarter 3</label>

                            <input
                                type="number"
                                name="q3"
                                value={policy.q3}
                                onChange={handleChange}
                            />

                        </div>

                        <div className="form-group">

                            <label>Quarter 4</label>

                            <input
                                type="number"
                                name="q4"
                                value={policy.q4}
                                onChange={handleChange}
                            />

                        </div>

                    </div>

                    <div className="form-group">

                        <label>Advance Leave Allowed</label>

                        <select
                            name="advanceLeave"
                            value={policy.advanceLeave}
                            onChange={handleChange}
                        >
                            <option>Yes</option>
                            <option>No</option>
                        </select>

                    </div>

                    <div className="form-group">

                        <label>Quarter-wise Expiry</label>

                        <select
                            name="expiry"
                            value={policy.expiry}
                            onChange={handleChange}
                        >
                            <option>Yes</option>
                            <option>No</option>
                        </select>

                    </div>

                    <div className="form-group">

                        <label>Minimum Days Before Applying</label>

                        <input
                            type="number"
                            name="minimumDays"
                            value={policy.minimumDays}
                            onChange={handleChange}
                        />

                    </div>

                    <button
                        type="submit"
                        className="save-btn"
                    >
                        Save Policy
                    </button>

                </form>

            </div>

        </DashboardLayout>

    );

}

export default Policy;
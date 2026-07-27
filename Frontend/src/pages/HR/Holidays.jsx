import { useEffect, useState } from "react";
import DashboardLayout from "../../layouts/DashboardLayout";
import {
  getHolidays,
  addHoliday,
  deleteHoliday,
} from "../../services/holidayService";
import "./Holidays.css";

function Holidays() {
  const [holidays, setHolidays] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);

  const [holiday, setHoliday] = useState({
    holidayName: "",
    holidayDate: "",
  });

  const fetchHolidays = async () => {
    try {
      const data = await getHolidays();
      setHolidays(data);
    } catch (error) {
      console.error(error);
      alert("Unable to load holidays.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchHolidays();
  }, []);

  const handleAddHoliday = async () => {
    if (!holiday.holidayName || !holiday.holidayDate) {
      alert("Please fill all fields.");
      return;
    }

    try {
      await addHoliday(holiday);

      alert("Holiday added successfully.");

      setHoliday({
        holidayName: "",
        holidayDate: "",
      });

      setShowModal(false);

      fetchHolidays();
    } catch (error) {
      console.error(error);
      alert(error.response?.data || "Unable to add holiday.");
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this holiday?")) return;

    try {
      await deleteHoliday(id);

      alert("Holiday deleted successfully.");

      fetchHolidays();
    } catch (error) {
      console.error(error);
      alert(error.response?.data || "Unable to delete holiday.");
    }
  };

  return (
    <DashboardLayout>
      <div className="holidays-container">
        <div className="holidays-header">
          <h1>Holiday Management</h1>

          <button
            className="add-btn"
            onClick={() => setShowModal(true)}
          >
            Add Holiday
          </button>
        </div>

        {loading ? (
          <p>Loading...</p>
        ) : (
          <table className="holiday-table">
            <thead>
              <tr>
                <th>Holiday Name</th>
                <th>Date</th>
                <th>Action</th>
              </tr>
            </thead>

            <tbody>
              {holidays.length === 0 ? (
                <tr>
                  <td colSpan="3">No holidays found.</td>
                </tr>
              ) : (
                holidays.map((item) => (
                  <tr key={item.holidayId}>
                    <td>{item.holidayName}</td>

                    <td>{item.holidayDate}</td>

                    <td>
                      <button
                        className="delete-btn"
                        onClick={() =>
                          handleDelete(item.holidayId)
                        }
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        )}

        {showModal && (
          <div className="modal-overlay">
            <div className="modal">
              <h2>Add Holiday</h2>

              <input
                type="text"
                placeholder="Holiday Name"
                value={holiday.holidayName}
                onChange={(e) =>
                  setHoliday({
                    ...holiday,
                    holidayName: e.target.value,
                  })
                }
              />

              <input
                type="date"
                value={holiday.holidayDate}
                onChange={(e) =>
                  setHoliday({
                    ...holiday,
                    holidayDate: e.target.value,
                  })
                }
              />

              <div className="modal-buttons">
                <button onClick={() => setShowModal(false)}>
                  Cancel
                </button>

                <button onClick={handleAddHoliday}>
                  Save
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </DashboardLayout>
  );
}

export default Holidays;
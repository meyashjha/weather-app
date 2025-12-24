import { useState, useEffect } from "react";
import axios from "axios";

const StoredData = ({ refresh }) => {
  const [records, setRecords] = useState([]);

  useEffect(() => {
    fetchRecords();
  }, [refresh]);

  const fetchRecords = async () => {
    try {
      const response = await axios.get("http://localhost:5000/api/weather");
      setRecords(response.data.data || []);
    } catch (error) {
      console.error("Error fetching records:", error);
    }
  };

  const formatDate = (dateStr) => {
    return new Date(dateStr).toLocaleDateString();
  };

  return (
    <div>
      <h3>Stored Weather Records</h3>
      {records.length === 0 ? (
        <p>No records found</p>
      ) : (
        <table style={{ width: "100%", borderCollapse: "collapse" }}>
          <thead>
            <tr style={{ background: "#f0f0f0" }}>
              <th style={{ border: "1px solid #ddd", padding: "8px" }}>Location</th>
              <th style={{ border: "1px solid #ddd", padding: "8px" }}>Start Date</th>
              <th style={{ border: "1px solid #ddd", padding: "8px" }}>End Date</th>
              <th style={{ border: "1px solid #ddd", padding: "8px" }}>Temperature (°C)</th>
            </tr>
          </thead>
          <tbody>
            {records.map((record) => (
              <tr key={record._id}>
                <td style={{ border: "1px solid #ddd", padding: "8px" }}>{record.location}</td>
                <td style={{ border: "1px solid #ddd", padding: "8px" }}>{formatDate(record.startDate)}</td>
                <td style={{ border: "1px solid #ddd", padding: "8px" }}>{formatDate(record.endDate)}</td>
                <td style={{ border: "1px solid #ddd", padding: "8px" }}>{record.temperature}°C</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
};

export default StoredData;
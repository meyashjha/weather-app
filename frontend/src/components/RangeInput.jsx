import { useState } from "react";
import axios from "axios";
import { getCoordinatesByLocation, getForecast } from "../utils/weatherServices";
import StoredData from "./StoredData";

const RangeInput = () => {
  const [location, setLocation] = useState("");
  const [startDate, setStartDate] = useState("");
  const [message, setMessage] = useState("");
  const [refresh, setRefresh] = useState(0);

  const getEndDate = (start) => {
    if (!start) return "";
    const date = new Date(start);
    date.setDate(date.getDate() + 5);
    return date.toISOString().split("T")[0];
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!location || !startDate) {
      setMessage("Please enter location and start date");
      return;
    }

    setMessage("");

    try {
      // Get coordinates for location
      const coords = await getCoordinatesByLocation(location);
      
      // Get forecast data
      const forecast = await getForecast(coords.lat, coords.lon);
      
      // Calculate average temperature from forecast
      const temps = forecast.list.slice(0, 8).map((item) => item.main.temp);
      const avgTemp = (temps.reduce((a, b) => a + b, 0) / temps.length).toFixed(2);

      const endDate = getEndDate(startDate);

      // POST to backend
      await axios.post("http://localhost:5000/api/weather", {
        location,
        start_date: startDate,
        end_date: endDate,
        temperature: avgTemp,
      });

      setMessage("Record saved successfully!");
      setLocation("");
      setStartDate("");
      setRefresh((prev) => prev + 1);
    } catch (error) {
      setMessage(error.message || "Error saving record");
    }
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>Weather Range Input</h2>
      <form onSubmit={handleSubmit} style={{ marginBottom: "20px" }}>
        <div style={{ marginBottom: "10px" }}>
          <label>Location: </label>
          <input
            type="text"
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            placeholder="Enter city name"
            style={{ padding: "5px", marginLeft: "10px" }}
          />
        </div>
        <div style={{ marginBottom: "10px" }}>
          <label>Start Date: </label>
          <input
            type="date"
            value={startDate}
            onChange={(e) => setStartDate(e.target.value)}
            style={{ padding: "5px", marginLeft: "10px" }}
          />
        </div>
        <div style={{ marginBottom: "10px" }}>
          <label>End Date: </label>
          <input
            type="date"
            value={getEndDate(startDate)}
            disabled
            style={{ padding: "5px", marginLeft: "10px", background: "#eee" }}
          />
          <span style={{ marginLeft: "10px", color: "#666" }}>(Auto: 5 days after start)</span>
        </div>
        <button type="submit"  className="text-blue-500 cursor-pointer">
          [Get Weather & Save Record]
        </button>
      </form>
      {message && <p style={{ color: message.includes("success") ? "green" : "red" }}>{message}</p>}
      <hr />
      <StoredData refresh={refresh} />
    </div>
  );
};

export default RangeInput;
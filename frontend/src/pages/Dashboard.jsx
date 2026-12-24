import { useEffect, useState } from "react";
import { getEvents } from "../services/event.service";
import { getRegistrations } from "../services/registration.service";

export default function Dashboard() {
  const [stats, setStats] = useState({ events: 0, registrations: 0 });

  useEffect(() => {
    Promise.all([getEvents(), getRegistrations()])
      .then(([eventsData, regData]) => {
        setStats({ events: eventsData.length, registrations: regData.length });
      })
      .catch(console.error);
  }, []);

  return (
    <div>
      <h2>Dashboard Overview</h2>
      <div style={{ display: "flex", gap: "20px", marginTop: "16px" }}>
        <div
          style={{
            padding: "20px",
            border: "1px solid #cbd5e1",
            borderRadius: "8px",
            minWidth: "180px",
          }}
        >
          <h3>Total Events</h3>
          <p style={{ fontSize: "28px", fontWeight: "bold" }}>{stats.events}</p>
        </div>
        <div
          style={{
            padding: "20px",
            border: "1px solid #cbd5e1",
            borderRadius: "8px",
            minWidth: "180px",
          }}
        >
          <h3>Total Registrations</h3>
          <p style={{ fontSize: "28px", fontWeight: "bold" }}>
            {stats.registrations}
          </p>
        </div>
      </div>
    </div>
  );
}

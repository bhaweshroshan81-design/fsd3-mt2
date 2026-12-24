import { useEffect, useState } from "react";
import { getRegistrations } from "../services/registration.service";

export default function Registrations() {
  const [registrations, setRegistrations] = useState([]);

  useEffect(() => {
    getRegistrations().then(setRegistrations).catch(console.error);
  }, []);

  return (
    <div>
      <h2>Registered Students ({registrations.length})</h2>
      {registrations.length === 0 ? (
        <p>No students registered yet.</p>
      ) : (
        <table
          border="1"
          cellPadding="8"
          style={{ width: "100%", borderCollapse: "collapse" }}
        >
          <thead>
            <tr>
              <th>Student Name</th>
              <th>Roll Number</th>
              <th>Email</th>
              <th>Department</th>
              <th>Selected Event</th>
            </tr>
          </thead>
          <tbody>
            {registrations.map((reg) => (
              <tr key={reg._id}>
                <td>{reg.studentName}</td>
                <td>{reg.rollNumber}</td>
                <td>{reg.email}</td>
                <td>{reg.department}</td>
                <td>
                  {reg.eventId
                    ? `${reg.eventId.title} (${reg.eventId.venue})`
                    : "Event Deleted"}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

import { useState } from "react";
import Navbar from "./components/Navbar";
import Dashboard from "./pages/Dashboard";
import Events from "./pages/Events";
import RegistrationForm from "./components/RegistrationForm";
import Registrations from "./pages/Registrations";

export default function App() {
  const [activeTab, setActiveTab] = useState("dashboard");

  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        fontFamily: "sans-serif",
      }}
    >
      <Navbar activeTab={activeTab} setActiveTab={setActiveTab} />

      <main style={{ flex: 1, padding: "24px" }}>
        {activeTab === "dashboard" && <Dashboard />}
        {activeTab === "events" && <Events />}
        {activeTab === "register" && (
          <RegistrationForm
            onRegistered={() => setActiveTab("registrations")}
          />
        )}
        {activeTab === "registrations" && <Registrations />}
      </main>

      <footer
        style={{
          textAlign: "center",
          padding: "14px",
          background: "#f1f5f9",
          borderTop: "1px solid #cbd5e1",
        }}
      >
        Developed by: <strong>BHAWESH RAUSHAN</strong> | Roll Number:{" "}
        <strong>2500320100399</strong>
      </footer>
    </div>
  );
}

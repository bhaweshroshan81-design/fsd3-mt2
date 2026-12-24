export default function Navbar({ activeTab, setActiveTab }) {
  const navItems = [
    { id: "dashboard", label: "Dashboard" },
    { id: "events", label: "Manage Events" },
    { id: "register", label: "Student Registration" },
    { id: "registrations", label: "View Registrations" },
  ];

  return (
    <nav
      style={{
        display: "flex",
        gap: "12px",
        padding: "14px 20px",
        background: "#1e293b",
        color: "#fff",
      }}
    >
      <strong style={{ marginRight: "auto" }}>Campus Event System</strong>
      {navItems.map((item) => (
        <button
          key={item.id}
          onClick={() => setActiveTab(item.id)}
          style={{
            padding: "6px 12px",
            cursor: "pointer",
            background: activeTab === item.id ? "#3b82f6" : "transparent",
            color: "#fff",
            border: "1px solid #475569",
            borderRadius: "4px",
          }}
        >
          {item.label}
        </button>
      ))}
    </nav>
  );
}

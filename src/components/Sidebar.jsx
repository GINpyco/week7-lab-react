export default function Sidebar() {
  return (
    <aside
      style={{
        backgroundColor: "#f4f4f4",
        padding: "20px",
        width: "250px",
        minHeight: "100vh",
        borderRight: "1px solid #ddd",
        position: "fixed",
        top: 0,
        left: 0,
        overflowY: "auto",
      }}
    >
      <h2 style={{ marginTop: "40px", color: "#333" }}>Quick Links</h2>
      <nav>
        <ul style={{ listStyle: "none", padding: 0 }}>
          <li style={{ margin: "15px 0" }}>
            <a href="#" style={{ color: "#0066cc", textDecoration: "none" }}>
              Home
            </a>
          </li>
          <li style={{ margin: "15px 0" }}>
            <a href="#" style={{ color: "#0066cc", textDecoration: "none" }}>
              About Us
            </a>
          </li>
          <li style={{ margin: "15px 0" }}>
            <a href="#" style={{ color: "#0066cc", textDecoration: "none" }}>
              Courses
            </a>
          </li>
          <li style={{ margin: "15px 0" }}>
            <a href="#" style={{ color: "#0066cc", textDecoration: "none" }}>
              Contact
            </a>
          </li>
          <li style={{ margin: "15px 0" }}>
            <a href="#" style={{ color: "#0066cc", textDecoration: "none" }}>
              Register Now
            </a>
          </li>
        </ul>
      </nav>
    </aside>
  );
}
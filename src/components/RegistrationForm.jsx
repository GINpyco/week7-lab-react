export default function RegistrationForm() {
  function handleSubmit(e) {
    e.preventDefault();

    const formData = new FormData(e.target);
    const name = formData.get("name");
    const email = formData.get("email");

    alert(`Submitted: ${name} — ${email}`);
  }

  return (
    <section style={{ maxWidth: "500px", margin: "0 auto", padding: "2rem" }}>
      <h2 style={{ textAlign: "center" }}>Register Now</h2>

      <form onSubmit={handleSubmit} style={{ display: "grid", gap: "1rem" }}>
        <div>
          <label>
            Full Name:<br />
            <input
              type="text"
              name="name"
              required
              style={{ width: "100%", padding: "0.5rem", fontSize: "1rem" }}
            />
          </label>
        </div>

        <div>
          <label>
            Email:<br />
            <input
              type="email"
              name="email"
              required
              style={{ width: "100%", padding: "0.5rem", fontSize: "1rem" }}
            />
          </label>
        </div>

        <button
          type="submit"
          style={{
            padding: "0.8rem",
            fontSize: "1.1rem",
            backgroundColor: "#0066cc",
            color: "white",
            border: "none",
            cursor: "pointer",
          }}
        >
          Submit Registration
        </button>
      </form>
    </section>
  );
}

export default function Home({ isDark = true, fn }) {

  const themeStyle = {
    background: isDark ? "#121212" : "#f5f5f5",
    color: isDark ? "#ffffff" : "#222222",
    minHeight: "100vh",
    padding: "30px",
    fontFamily: "Arial, sans-serif",
    transition: "all 0.3s ease",
  };

  const cardStyle = {
    background: isDark ? "#242424" : "#ffffff",
    padding: "25px",
    borderRadius: "12px",
    boxShadow: isDark
      ? "0 4px 12px rgba(0,0,0,0.4)"
      : "0 4px 12px rgba(0,0,0,0.08)",
  };

  const buttonStyle = {
    background: isDark ? "#ffffff" : "#222222",
    color: isDark ? "#222222" : "#ffffff",
    border: "none",
    padding: "12px 20px",
    borderRadius: "8px",
    cursor: "pointer",
    fontWeight: "bold",
  };

  return (
    <div style={themeStyle}>
      <nav style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        marginBottom: "60px",
      }}>
        <h2>ThemeApp</h2>

        <button style={buttonStyle} onClick={fn}>
          {isDark ? "☀️ Light Mode" : "🌙 Dark Mode"}
        </button>
      </nav>

      <section style={{
        textAlign: "center",
        margin: "70px auto",
        maxWidth: "650px",
      }}>
        <h1 style={{ fontSize: "42px" }}>
          Welcome to ThemeApp
        </h1>

        <p style={{
          fontSize: "18px",
          opacity: 0.7,
          lineHeight: "1.7",
        }}>
          Experience a simple and beautiful interface
          with dynamic light and dark themes.
        </p>

        <button style={{
          ...buttonStyle,
          marginTop: "20px",
          background: "#6366f1",
          color: "#ffffff",
        }}>
          Get Started
        </button>
      </section>

      <section style={{
        display: "flex",
        gap: "20px",
        justifyContent: "center",
        flexWrap: "wrap",
      }}>
        {["Easy to Use", "Modern Design", "Dynamic Theme"].map(
          (item, index) => (
            <div key={index} style={{
              ...cardStyle,
              width: "220px",
            }}>
              <h3>{item}</h3>
              <p style={{ opacity: 0.7 }}>
                Enjoy a clean and responsive user experience.
              </p>
            </div>
          )
        )}
      </section>

      <footer style={{
        textAlign: "center",
        marginTop: "80px",
        opacity: 0.6,
      }}>
        © 2026 ThemeApp. All rights reserved.
      </footer>
    </div>
  );
}

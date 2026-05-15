function App() {
  return (
    <div style={{ fontFamily: "Arial", background: "#f4f4f4" }}>
      
      {/* Navbar */}
      <nav
        style={{
          backgroundColor: "#0f172a",
          color: "white",
          padding: "15px 40px",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <h2>Vm2r</h2>

        <div style={{ display: "flex", gap: "20px" }}>
          <p>Home</p>
          <p>About</p>
          <p>Services</p>
          <p>Contact</p>
        </div>
      </nav>

      {/* Hero Section */}
      <section
        style={{
          textAlign: "center",
          padding: "100px 20px",
          background:
            "linear-gradient(to right, #2563eb, #7c3aed)",
          color: "white",
        }}
      >
        <h1 style={{ fontSize: "55px" }}>
          Build Modern Websites 🚀
        </h1>

        <p style={{ fontSize: "20px", marginTop: "20px" }}>
          Create responsive and beautiful React applications.
        </p>

        <button
          style={{
            marginTop: "30px",
            padding: "12px 25px",
            border: "none",
            borderRadius: "8px",
            backgroundColor: "white",
            color: "#2563eb",
            fontWeight: "bold",
            cursor: "pointer",
          }}
        >
          Get Started
        </button>
      </section>

      {/* Cards */}
      <section
        style={{
          display: "flex",
          justifyContent: "center",
          gap: "25px",
          padding: "60px 20px",
          flexWrap: "wrap",
        }}
      >
        {["Web Design", "React Development", "UI/UX Design"].map(
          (item, index) => (
            <div
              key={index}
              style={{
                backgroundColor: "white",
                width: "280px",
                padding: "25px",
                borderRadius: "15px",
                boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
                textAlign: "center",
              }}
            >
              <h2>{item}</h2>

              <p style={{ marginTop: "10px", color: "gray" }}>
                Modern and responsive solutions for your projects.
              </p>
            </div>
          )
        )}
      </section>

      {/* About Section */}
      <section
        style={{
          textAlign: "center",
          padding: "70px 20px",
          backgroundColor: "white",
        }}
      >
        <h1>About Us</h1>

        <p
          style={{
            maxWidth: "700px",
            margin: "20px auto",
            color: "gray",
            lineHeight: "30px",
          }}
        >
          We help students and developers build modern web applications
          using React JS with clean UI and responsive design.
        </p>
      </section>

      {/* Footer */}
      <footer
        style={{
          backgroundColor: "#0f172a",
          color: "white",
          textAlign: "center",
          padding: "20px",
        }}
      >
        <p>© 2026 TechVerse. All Rights Reserved.</p>
      </footer>
    </div>
  );
}

export default App;
// src/App.jsx
import Home from "./pages/Home";

function App() {
  return (
    <div>
      {/* Navbar */}
      <nav style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        padding: "16px",
        backgroundColor: "#1976d2",
        color: "white"
      }}>
        <h1>ByteCart 🛒</h1>
        <div>
          <a href="#" style={{ margin: "0 8px", color: "white", textDecoration: "none" }}>Home</a>
          <a href="#" style={{ margin: "0 8px", color: "white", textDecoration: "none" }}>Cart</a>
          <a href="#" style={{ margin: "0 8px", color: "white", textDecoration: "none" }}>Wishlist</a>
        </div>
      </nav>

      {/* Main content */}
      <main style={{ padding: "16px" }}>
        <Home />
      </main>
    </div>
  );
}

export default App;

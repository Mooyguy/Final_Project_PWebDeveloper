import { Link } from "react-router-dom";
import logo from "../assets/stone.svg";

const theme = {
  blue: "#1E3A8A", // deep blue
};

export default function Header() {
  return (
    <header style={{ padding: "1rem", background: theme.blue, color: "white" }}>
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: "1rem",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "0.75rem" }}>
          <img src={logo} alt="The Stone Church logo" style={{ height: 120 }} />
          <h1 style={{ margin: 0, color: "white" }}>
            The Stone Church Winnipeg
          </h1>
        </div>
        <nav style={{ display: "flex", gap: "1rem" }}>
          <Link to="/" style={{ color: "white" }}>
            Home
          </Link>
          <Link to="/sermons" style={{ color: "white" }}>
            Sermons
          </Link>
          <Link to="/giving" style={{ color: "white" }}>
            Giving
          </Link>
          <Link to="/events" style={{ color: "white" }}>
            Events
          </Link>
          <Link to="/register" style={{ color: "white", fontWeight: 600 }}>
            Membership
          </Link>
          <Link to="/members" style={{ color: "white" }}>
            Members
          </Link>
          <Link to="/location" style={{ color: "white" }}>
            Location
          </Link>
        </nav>
      </div>
    </header>
  );
}

import { Route, Routes } from "react-router-dom";
import Home from "./pages/Home";
import Sermons from "./pages/Sermons";
import Giving from "./pages/Giving";
import Events from "./pages/Events";
import Register from "./components/Register";
import Members from "./pages/Members";
import Header from "./components/Header";
import Footer from "./components/Footer";
import Location from "./pages/Location";

export default function App() {
  return (
    <div>
      <Header />

      <main style={{ padding: "1rem" }}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/sermons" element={<Sermons />} />
          <Route path="/giving" element={<Giving />} />
          <Route path="/events" element={<Events />} />
          <Route path="/register" element={<Register />} />
          <Route path="/members" element={<Members />} />
          <Route path="/location" element={<Location />} />
        </Routes>
      </main>

      <Footer />
    </div>
  );
}

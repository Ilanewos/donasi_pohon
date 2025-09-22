import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import Start from "./components/start";
import Section from "./components/section";
import PohonDetail from "./components/pohondetail";
import DonasiForm from "./components/donasiform";
import DonasiList from "./components/donasilist";
import { useState } from "react";
import "./App.css"; // ✅ ganti dari App.test ke App.css

function App() {
const [donasi, setDonasi] = useState([]);

return (
    <Router>
    <div>
        <Routes>
          {/* Halaman Utama */}
        <Route
            path="/"
            element={
            <div>
                <Start />
                <div className="section-container">
                <div className="section-box">
                    <img src="/images/pohon.jpg" alt="Pohon" className="section-img" />
                    <Section
                    title={<Link to="/pohon">Pohon</Link>}
                    content="Mari kita lestarikan pohon untuk bumi yang lebih hijau dan sehat."
                    />
                </div>
                <div className="section-box">
                    <img src="/images/donasi.jpg" alt="Donasi" className="section-img" />
                    <Section
                    title={<Link to="/donasi">Donasi Sekarang</Link>}
                    content="Bantu kami menanam pohon dengan berdonasi sekarang juga!"
                    />
                </div>
                <div className="section-box">
                    <img src="/images/donasimu.jpg" alt="Donasimu" className="section-img" />
                    <Section
                    title={<Link to="/donasimu">Donasimu</Link>}
                    content="Setiap donasi yang kamu berikan akan digunakan untuk menanam pohon baru."
                    />
                </div>
                </div>
            </div>
            }
        />

          {/* Halaman Detail Pohon */}
        <Route path="/pohon" element={<PohonDetail />} />

          {/* Halaman Form Donasi */}
        <Route
            path="/donasi"
            element={<DonasiForm donasi={donasi} setDonasi={setDonasi} />}
        />

          {/* Halaman Daftar Donasi */}
        <Route
            path="/donasimu"
            element={<DonasiList donasi={donasi} setDonasi={setDonasi} />}
        />
        </Routes>
    </div>
    </Router>
);
}

export default App;

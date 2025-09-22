import React, { useState, useEffect } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import "./donasiform.css";

function DonasiForm({ donasi, setDonasi }) {
  const [formData, setFormData] = useState({
    id: null,
    namaUser: "",
    namaPohon: "",
    lokasi: "",
  });

  const navigate = useNavigate();
  const location = useLocation();

  // ⬅️ jika masuk dari edit, isi formData dengan data donasi yang dipilih
  useEffect(() => {
    if (location.state) {
      setFormData(location.state);
    }
  }, [location.state]);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (formData.id === null) {
      // CREATE
      await fetch("http://localhost:5000/api/donasi", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          namaUser: formData.namaUser,
          namaPohon: formData.namaPohon,
          lokasi: formData.lokasi,
        }),
      });
    } else {
      // UPDATE
      await fetch(`http://localhost:5000/api/donasi/${formData.id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });
    }

    setFormData({ id: null, namaUser: "", namaPohon: "", lokasi: "" });
    navigate("/donasimu");
  };

  return (
    <div className="donasi-form-container">
      <h1>🌱 {formData.id ? "Edit Donasi Pohon" : "Form Donasi Pohon"}</h1>
      <form onSubmit={handleSubmit} className="donasi-form">
        <div className="form-group">
          <label>Nama User</label>
          <input
            type="text"
            name="namaUser"
            value={formData.namaUser}
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-group">
          <label>Nama Pohon</label>
          <input
            type="text"
            name="namaPohon"
            value={formData.namaPohon}
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-group">
          <label>Lokasi</label>
          <input
            type="text"
            name="lokasi"
            value={formData.lokasi}
            onChange={handleChange}
            required
          />
        </div>

        <button type="submit" className="btn-submit">
          {formData.id ? "Update Donasi" : "Simpan Donasi"}
        </button>
      </form>

      <div className="back-link">
        <Link to="/">← Kembali ke Beranda</Link>
      </div>
    </div>
  );
}

export default DonasiForm;

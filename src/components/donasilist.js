import React, { useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import "./donasilist.css";

function DonasiList({ donasi, setDonasi }) {
  const navigate = useNavigate();

  // ambil data dari backend
  useEffect(() => {
    fetch("http://localhost:5000/api/donasi")
      .then((res) => res.json())
      .then((data) => setDonasi(data))
      .catch((err) => console.error("Error fetch:", err));
  }, [setDonasi]);

  const handleDelete = async (id) => {
    if (window.confirm("Apa anda akan menghapus donasi ini?")) {
      await fetch(`http://localhost:5000/api/donasi/${id}`, {
        method: "DELETE",
      });
      setDonasi(donasi.filter((d) => d.id !== id));
    }
  };

  const handleEdit = (donasiItem) => {
    navigate("/donasi", { state: donasiItem });
  };

  const handleKirim = async (id) => {
    await fetch(`http://localhost:5000/api/donasi/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status: "dikirim" }),
    });
    alert("Donasi dengan ID " + id + " sudah dikirim ke database!");
  };

  return (
    <div className="donasi-list-container">
      <h1>🌳 Daftar Donasimu</h1>

      {donasi.length === 0 ? (
        <p className="empty-text">Belum ada donasi yang masuk.</p>
      ) : (
        donasi.map((item) => (
          <div key={item.id} className="donasi-card">
            <div className="donasi-info">
              <p><strong>Nama:</strong> {item.namaUser}</p>
              <p><strong>Pohon:</strong> {item.namaPohon}</p>
              <p><strong>Lokasi:</strong> {item.lokasi}</p>
            </div>
            <div className="donasi-actions">
              <button onClick={() => handleEdit(item)} className="btn edit">Edit</button>
              <button onClick={() => handleDelete(item.id)} className="btn delete">Hapus</button>
              <button onClick={() => handleKirim(item.id)} className="btn send">Kirim</button>
            </div>
          </div>
        ))
      )}

      <div className="back-link">
        <Link to="/">← Kembali ke Beranda</Link>
      </div>
    </div>
  );
}

export default DonasiList;

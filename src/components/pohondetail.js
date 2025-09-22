import React from "react";
import { Link } from "react-router-dom";


function PohonDetail() {
  return (
    <div style={{ padding: "20px", maxWidth: "800px", margin: "auto" }}>
      <h1 style={{ textAlign: "center" }}>Kenapa Kita Harus Menanam Pohon?</h1>
      <p style={{ fontSize: "18px", lineHeight: "1.6", marginTop: "20px" }}>
        Pohon memiliki peran yang sangat penting bagi kehidupan kita. 
        Mereka menghasilkan oksigen yang kita hirup setiap hari, 
        menyerap karbon dioksida untuk mengurangi pemanasan global, 
        serta menjaga keseimbangan ekosistem.
      </p>
      <p style={{ fontSize: "18px", lineHeight: "1.6" }}>
        Selain itu, pohon juga memberikan keteduhan, mencegah banjir, 
        dan menjadi rumah bagi berbagai jenis satwa. 
        Dengan menanam pohon, kita ikut menjaga bumi agar tetap sehat dan hijau 
        untuk generasi mendatang.
      </p>
      <div style={{ marginTop: "30px", textAlign: "center" }}>
        <Link
          to="/"
          style={{
            padding: "10px 20px",
            backgroundColor: "#4CAF50",
            color: "white",
            borderRadius: "8px",
            textDecoration: "none",
          }}
        >
          Kembali ke Beranda
        </Link>
      </div>
    </div>
  );
}

export default PohonDetail;

"use client";

export default function Hero() {
  return (
    <section className="hero">
      <div>
        <h1 className="hero-title">Portal Lelang Komoditas Terintegrasi</h1>

        <p className="hero-sub">
          Pantau dan ikuti lelang komoditas seperti gula, arang, kelapa, dan
          beras dalam satu dashboard modern.
        </p>

        <div className="hero-search-wrap">
          <div className="hero-input">
            <i className="fas fa-search"></i>
            <input
              type="text"
              defaultValue="" 
              placeholder="Cari lelang berdasarkan nama, ID, atau komoditas..."
            />
          </div>

          <select className="hero-select" defaultValue="Semua Komoditas">
            <option>Semua Komoditas</option>
            <option>Gula</option>
            <option>Arang</option>
            <option>Kelapa</option>
            <option>Beras</option>
          </select>
        </div>

        <div className="hero-note">
          Anda login sebagai <b>Buyer</b>. Gunakan menu <b>Buyer</b> atau{" "}
          <b>Seller</b>.
        </div>
      </div>
    </section>
  );
}

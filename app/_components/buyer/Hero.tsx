import StatsCard from "./StatsCard";

export default function Hero() {
  return (
    <div className="create-auction-hero">
      <div className="hero-content">
        <div className="hero-icon">
          <i className="fas fa-bullhorn"></i>
        </div>
        <div className="hero-text">
          <h2>Buat Lelang Komoditas Anda</h2>
          <p>
            Dapatkan penawaran terbaik dari seller terpercaya untuk kebutuhan
            komoditas bisnis Anda. Proses cepat, transparan, dan efisien.
          </p>

          <div className="hero-stats">
            <StatsCard icon="fa-users" number="250+" text="Seller Aktif" />
            <StatsCard
              icon="fa-handshake"
              number="1,500+"
              text="Transaksi Sukses"
            />
            <StatsCard
              icon="fa-clock"
              number="24 Jam"
              text="Rata-rata Respon"
            />
          </div>

          <label className="btn-create-auction" htmlFor="toggleForm">
            <i className="fas fa-plus-circle"></i> Mulai Buat Lelang Sekarang
          </label>
        </div>
      </div>
    </div>
  );
}

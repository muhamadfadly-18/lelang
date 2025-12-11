export default function AuctionForm() {
  return (
    <div className="form-section">
      <div className="form-header">
        <h2>
          <i className="fas fa-edit"></i> Form Lelang Baru
        </h2>
        <label
          className="btn-close-form"
          htmlFor="toggleForm"
          aria-label="Tutup form"
        >
          <i className="fas fa-times"></i>
        </label>
      </div>

      <form id="auctionForm" method="post" encType="multipart/form-data">
        <div className="form-grid">
          {/* Kategori */}
          <div className="form-group">
            <label htmlFor="category">
              <i className="fas fa-tag"></i> Kategori Komoditas
            </label>
            <select id="category" name="category" required>
              <option value="">Pilih Kategori</option>
              <option value="Gula">🍬 Gula</option>
              <option value="Arang">🔥 Arang</option>
              <option value="Kelapa">🥥 Kelapa</option>
              <option value="Beras">🌾 Beras</option>
            </select>
          </div>

          {/* QTY */}
          <div className="form-group">
            <label htmlFor="qty">
              <i className="fas fa-cubes"></i> Jumlah (QTY)
            </label>
            <input
              type="number"
              id="qty"
              name="qty"
              min="1"
              placeholder="Contoh: 50"
              required
            />
          </div>

          {/* Nama Lelang */}
          <div className="form-group full-width">
            <label htmlFor="itemName">
              <i className="fas fa-file-signature"></i> Nama Lelang
            </label>
            <input
              type="text"
              id="itemName"
              name="name"
              placeholder="Contoh: Pengadaan Gula Kristal Putih 50 Ton"
              required
            />
          </div>

          {/* Tanggal */}
          <div className="form-group">
            <label htmlFor="startDate">
              <i className="fas fa-calendar-alt"></i> Tanggal Mulai
            </label>
            <input
              type="datetime-local"
              id="startDate"
              name="start_date"
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="endDate">
              <i className="fas fa-calendar-check"></i> Tanggal Selesai
            </label>
            <input
              type="datetime-local"
              id="endDate"
              name="end_date"
              required
            />
          </div>

          {/* Upload Foto */}
          <div className="form-group full-width">
            <label>
              <i className="fas fa-image"></i> Upload Foto Komoditas (Opsional)
            </label>
            <label className="file-upload-area" htmlFor="photo">
              <i className="fas fa-cloud-upload-alt"></i>
              <p>
                <strong>Klik untuk upload</strong> atau pilih file dari
                perangkat
              </p>
              <small>PNG, JPG maksimal 5MB</small>
            </label>
            <input
              type="file"
              id="photo"
              name="photo"
              accept="image/*"
              style={{ display: "none" }}
            />
          </div>

          {/* Deskripsi */}
          <div className="form-group full-width">
            <label htmlFor="description">
              <i className="fas fa-align-left"></i> Deskripsi
            </label>
            <textarea
              id="description"
              name="description"
              placeholder="Jelaskan spesifikasi dan persyaratan komoditas yang Anda butuhkan..."
              required
            ></textarea>
          </div>

          {/* Buttons */}
          <div className="form-actions">
            <label
              className="btn btn-secondary"
              htmlFor="toggleForm"
              style={{ cursor: "pointer" }}
            >
              <i className="fas fa-times"></i> Batal
            </label>
            <button type="submit" className="btn">
              <i className="fas fa-paper-plane"></i> Publikasikan Lelang
            </button>
          </div>
        </div>
      </form>
    </div>
  );
}

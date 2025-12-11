"use client";
import { useState } from "react";

export default function Modal({ open, onClose, auction }: any) {
  const [qty, setQty] = useState("");
  const [desc, setDesc] = useState("");
  const [file, setFile] = useState<File | null>(null);

  if (!open || !auction) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log({
      auctionId: auction.id,
      qty,
      desc,
      file,
    });
    alert("Penawaran dikirim!");
    onClose();
  };

  return (
    <div className="modal-overlay">
      <div className="modal">
        <button className="modal-close" onClick={onClose}>
          &times;
        </button>

        <h3 className="modal-title">{auction.title} 50 Ton</h3>
        <div className="modal-sub">ID Lelang: {auction.id}</div>
        <div className="modal-sub">Status: Aktif</div>

        <hr className="modal-divider" />

        <div className="modal-row">
          <span className="label">Kategori</span>: {auction.category}
        </div>
        <div className="modal-row">
          <span className="label">Volume</span>: 50 Ton
        </div>
        <div className="modal-row">
          <span className="label">Tanggal Mulai</span>: {auction.startDate}
        </div>
        <div className="modal-row">
          <span className="label">Tanggal Selesai</span>: {auction.endDate}
        </div>
        <div className="modal-row">
          <span className="label">Total Penawaran</span>: {auction.bids}{" "}
          penawaran
        </div>

        <hr className="modal-divider" />

        <div className="modal-row">
          <span className="label">Deskripsi</span>: {auction.description}
        </div>

        {/* FORM IKUT LELANG */}
        <details className="join">
          <summary className="join-btn">
            <i className="fas fa-hand-paper" aria-hidden="true"></i>
            <span className="labels">
              <span className="when-closed">Ikuti Lelang Ini</span>
              <span className="when-open">Batalkan</span>
            </span>
          </summary>

          <form className="form" onSubmit={handleSubmit}>
            <div className="form-group">
              <label htmlFor={`qty-${auction.id}`}>Jumlah (QTY)</label>
              <input
                id={`qty-${auction.id}`}
                type="number"
                min="1"
                required
                placeholder="Contoh: 10.000 kg"
                value={qty}
                onChange={(e) => setQty(e.target.value)}
              />
            </div>

            <div className="form-group">
              <label htmlFor={`desc-${auction.id}`}>Deskripsi Penawaran</label>
              <textarea
                id={`desc-${auction.id}`}
                required
                placeholder="Tuliskan detail penawaran Anda (grade, kualitas, incoterm, tempo pembayaran, dll)"
                value={desc}
                onChange={(e) => setDesc(e.target.value)}
              />
            </div>
            <div className="form-group">
              <label htmlFor={`file-${auction.id}`}>
                Upload Dokumen / Foto Pendukung (opsional)
              </label>
              <input
                id={`file-${auction.id}`}
                type="file"
                accept="image/*,.pdf"
                style={{ display: "none" }}
                onChange={(e) => setFile(e.target.files?.[0] || null)}
              />
              <label
                htmlFor={`file-${auction.id}`}
                style={{
                  display: "inline-block",
                  padding: "8px 16px",
                  backgroundColor: "#a8a8a8ff",
                  color: "#fff",
                  borderRadius: "4px",
                  cursor: "pointer",
                }}
              >
                Choose File
              </label>
              {file && <span style={{ marginLeft: "10px" }}>{file.name}</span>}
            </div>

            <button className="submit" type="submit">
              <i className="fas fa-paper-plane" aria-hidden="true"></i> Kirim
              Penawaran
            </button>
          </form>
        </details>
      </div>
    </div>
  );
}

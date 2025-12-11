"use client";

import { useState } from "react";
import Modal from "./modals/AuctionModal";

interface Props {
  id: string;
  title: string;
  info: string;
  image: string;
}

export default function AuctionCard({ id, title, info, image }: Props) {
  const [open, setOpen] = useState(false);

  return (
    <>
      <article className="auction-card">
        <div className="auction-img-wrap">
          <img src={image} alt={title} className="auction-img" />
          <div className="auction-pill">
            <i className="fas fa-bullhorn"></i> Lelang Terbuka
          </div>
        </div>

        <div className="auction-body">
          <div className="auction-id">ID: {id}</div>
          <div className="auction-title">{title}</div>
          <div className="auction-info">{info}</div>

          <button className="btn" onClick={() => setOpen(true)}>
            <i className="fas fa-hand-paper"></i> Ikuti Lelang
          </button>
        </div>
      </article>

      {/* MODAL */}
      <Modal open={open} onClose={() => setOpen(false)}>
        <h3 className="modal-title">{title}</h3>
        <div className="modal-sub">ID Lelang: {id}</div>
        <div className="modal-sub">Status: Aktif</div>
        <hr className="modal-divider" />

        <div className="modal-row">
          <span className="label">Kategori</span>: {info}
        </div>

        <hr className="modal-divider" />

        <form className="form">
          <div className="form-group">
            <label>Jumlah (QTY)</label>
            <input
              type="number"
              min="1"
              required
              placeholder="Contoh: 10.000 kg"
            />
          </div>

          <div className="form-group">
            <label>Deskripsi Penawaran</label>
            <textarea required placeholder="Isi penawaran Anda"></textarea>
          </div>

          <div className="form-group">
            <label>Upload Dokumen / Foto (opsional)</label>
            <input type="file" accept="image/*,.pdf" />
          </div>

          <button className="btn-submit" type="submit">
            <i className="fas fa-paper-plane"></i> Kirim Penawaran
          </button>
        </form>
      </Modal>
    </>
  );
}

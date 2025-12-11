"use client";

import { useState } from "react";
import Modal from "./modals/AuctionModal";
import { formatDate } from "@/app/_lib/formatDate";

interface Props {
  id: string;
  title: string;
  qty: string;
  date: string;
  status: "waiting" | "selected" | "rejected";
  image: string;
}

export default function HistoryCard({
  id,
  title,
  qty,
  date,
  status,
  image,
}: Props) {
  const [open, setOpen] = useState(false);

  const statusClass = {
    waiting: "status-waiting",
    selected: "status-selected",
    rejected: "status-rejected",
  }[status];

  const statusIcon = {
    waiting: "fa-clock",
    selected: "fa-check-circle",
    rejected: "fa-times-circle",
  }[status];

  const statusText = {
    waiting: "Menunggu",
    selected: "Terpilih",
    rejected: "Tidak Terpilih",
  }[status];

  return (
    <>
      <article className="history-card">
        <div className="history-img-wrap">
          <img src={image} alt={title} className="history-img" />
          <div className={`history-status-pill ${statusClass}`}>
            <i className={`fas ${statusIcon}`}></i> {statusText}
          </div>
        </div>

        <div className="history-body">
          <div className="history-title">{title}</div>
          <div className="history-meta">ID Lelang: {id}</div>
          <div className="history-meta">
            Tanggal Penawaran: {formatDate(date)}
          </div>
        </div>

        <div className="history-footer">
          <div className="qty-label">
            QTY: <strong>{qty}</strong>
          </div>

          <button className="detail-btn" onClick={() => setOpen(true)}>
            <i className="fas fa-eye"></i> Detail
          </button>
        </div>
      </article>

      {/* MODAL */}
      <Modal open={open} onClose={() => setOpen(false)}>
        <h3 className="modal-title">{title}</h3>
        <div className="modal-sub">ID Lelang: {id}</div>
        <div className="modal-sub">QTY: {qty}</div>
        <div className="modal-sub">Tanggal: {formatDate(date)}</div>

        <hr className="modal-divider" />
        <p className="modal-note">Detail penawaran Anda</p>
      </Modal>
    </>
  );
}

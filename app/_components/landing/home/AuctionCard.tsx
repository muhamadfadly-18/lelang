"use client";

import onOpenModal from "@/app/_components/landing/home/modals/modal";

export default function AuctionCard({
  image,
  id,
  title,
  category,
  startDate,
  endDate,
  description,
  bids,
  onOpenModal, 
}: any) {
  return (
    <article className="auction-card">
      <div className="auction-image-wrap">
        <img src={image} alt={title} className="auction-image" />
        <div className="auction-status-pill status-active-pill">
          <i className="fas fa-circle"></i>Aktif
        </div>
      </div>

      <div className="auction-body">
        <div className="auction-id">ID Lelang: {id}</div>
        <div className="auction-title">{title}</div>
        <div className="auction-category">
          <i className="fas fa-tags"></i> {category}
        </div>

        <div className="auction-dates">
          <i className="fas fa-calendar-alt date-icon"></i>
          <div className="date-group">
            <span className="date-pair">
              <span className="date-label">Mulai</span>
              <span className="date-value">{startDate}</span>
            </span>
            <span className="date-sep">—</span>
            <span className="date-pair">
              <span className="date-label">Selesai</span>
              <span className="date-value">{endDate}</span>
            </span>
          </div>
        </div>

        <div className="auction-description">{description}</div>
      </div>

      <div className="auction-footer">
        <div className="auction-meta">
          <div className="chip">
            <i className="fas fa-gavel"></i>
            {bids} penawaran
          </div>
        </div>

        {/* BUKAN LINK LAGI — ganti tombol */}
        <button className="btn-detail" onClick={() => onOpenModal()}>
          Detail <i className="fas fa-arrow-right"></i>
        </button>
      </div>
    </article>
  );
}

"use client";
import { useState } from "react";
import AuctionCard from "./AuctionCard";
import Modal from "../home/modals/modal"; // sesuaikan path

export default function AuctionList() {
  const [openModal, setOpenModal] = useState(false);
  const [selectedAuction, setSelectedAuction] = useState<any>(null); // buat modal dinamis

  const auctions = [
    {
      image: "/icon/gula.jpg",
      id: "LE-GL001",
      title: "Gula Kristal Putih",
      category: "Gula",
      startDate: "10-11-2025",
      endDate: "12-11-2025",
      description:
        "Pengadaan gula kristal putih premium untuk distribusi nasional.",
      bids: 24,
    },
    {
      image: "/icon/arang.jpg",
      id: "LE-AR001",
      title: "Arang Batok Kelapa",
      category: "Arang",
      startDate: "09-11-2025",
      endDate: "11-11-2025",
      description: "Arang batok kelapa untuk pasar ekspor.",
      bids: 15,
    },
  ];

  const handleOpenModal = (auction: any) => {
    setSelectedAuction(auction);
    setOpenModal(true);
  };

  const handleCloseModal = () => {
    setOpenModal(false);
    setSelectedAuction(null);
  };

  return (
    <section className="auctions-container">
      <div className="auctions-header">
        <div>
          <div className="auctions-title">Daftar Lelang Komoditas</div>
          <div className="auctions-sub">
            Klik <b>Detail</b> untuk melihat informasi dan mengirim penawaran.
          </div>
        </div>
      </div>

      <div className="auctions-grid">
        {auctions.map((a) => (
          <AuctionCard
            key={a.id}
            {...a}
            onOpenModal={() => handleOpenModal(a)} // <-- kirim function
          />
        ))}
      </div>

      {selectedAuction && (
        <Modal
          open={openModal}
          onClose={handleCloseModal}
          auction={selectedAuction}
        />
      )}
    </section>
  );
}

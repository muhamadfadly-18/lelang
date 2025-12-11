"use client";

import { useEffect, useState } from "react";
import Hero from "@/app/_components/buyer/Hero";
import AuctionForm from "@/app/_components/buyer/AuctionForm";
import AuctionTable from "@/app/_components/buyer/AuctionTable";
import { fetchBuyerAuctions } from "@/app/_services/auctionService";
import Navbar from "@/app/_components/landing/Navbar";

// Definisikan tipe auction
interface Auction {
  id: string;
  name: string;
  qty: string;
  start: string;
  end: string;
  status: string;
  image: string;
}

export default function BuyerPage() {
  const [auctions, setAuctions] = useState<Auction[]>([]); // <-- tipe di sini

  useEffect(() => {
    fetchBuyerAuctions().then((data) => setAuctions(data));
  }, []);

  return (
    <div>
      <Navbar />
      <div className="container">
        <h1>Dashboard Buyer</h1>
        <div className="subtitle">
          Buat lelang dan kelola penawaran dari <b>Seller</b>. Kolom <b>Aksi</b>{" "}
          digunakan untuk melihat & memilih penawaran.
        </div>

        <input type="checkbox" id="toggleForm" className="toggle-checkbox" />

        <Hero />
        <AuctionForm />
        <AuctionTable auctions={auctions} offers={{}} />
      </div>
    </div>
  );
}

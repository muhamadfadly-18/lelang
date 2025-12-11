"use client";

import { useEffect, useState } from "react";
import AuctionCard from "@/app/_components/seller/AuctionCard";
import HistoryCard from "@/app/_components/seller/HistoryCard";
import {
  getOpenAuctions,
  getAuctionHistory,
} from "@/app/_services/auctionService";
import type { Auction, History } from "@/app/_services/auctionService";
import Navbar from "@/app/_components/landing/Navbar";

export default function SellerPage() {
  const [auctions, setAuctions] = useState<Auction[]>([]);
  const [history, setHistory] = useState<History[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function load() {
      const openAuctions: Auction[] = await getOpenAuctions();
      const historyData: History[] = await getAuctionHistory();

      setAuctions(openAuctions);
      setHistory(historyData);
      setLoading(false);
    }
    load();
  }, []);

  if (loading) return <div>Loading...</div>;

  return (
    <div>
        <Navbar />
      <div className="container">
        <h1>Dashboard Seller</h1>
         <div className="subtitle">
        1) Lelang terbuka, 2) Proses mengikuti lelang, 3) Selesai mengikuti
        lelang.
      </div>

        <div className="history-wrap">
          <h2>Lelang Terbuka</h2>
          <div className="cards">
            {auctions.map((a) => (
              <AuctionCard key={a.id} {...a} />
            ))}
          </div>
        </div>

        <div className="history-wrap">
          <h2>Proses Mengikuti Lelang</h2>
          <div className="history-grid">
            {history
              .filter((h) => h.status === "waiting")
              .map((h) => (
                <HistoryCard key={h.id} {...h} />
              ))}
          </div>
        </div>

        <div className="history-wrap">
          <h2>Selesai Mengikuti Lelang</h2>
          <div className="history-grid">
            {history
              .filter((h) => h.status !== "waiting")
              .map((h) => (
                <HistoryCard key={h.id} {...h} />
              ))}
          </div>
        </div>
      </div>
    </div>
  );
}

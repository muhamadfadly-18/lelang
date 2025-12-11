"use client";

import { formatDate } from "@/app/_lib/formatDate";
import AuctionModal from "./modal/AuctionModal";

interface Auction {
  id: string;
  name: string;
  qty: string;
  start: string;
  end: string;
  status: string;
  image: string;
}

interface Offer {
  id: string;
  name: string;
  price: string;
  qty: string;
  status: string;
  type: "seller" | "buyer";
}

interface Props {
  auctions: Auction[];
  offers: Record<string, Offer[]>; // key = auction.id
}

export default function AuctionTable({ auctions, offers }: Props) {
  return (
    <div className="table-wrap">
      <h2>Daftar Lelang Buyer</h2>
      <table aria-describedby="desc-table">
        <caption
          id="desc-table"
          style={{
            textAlign: "left",
            padding: ".4rem 0",
            color: "#6b7280",
            fontSize: ".72rem",
          }}
        >
          Contoh data. Klik <em>Kelola Penawaran</em> untuk membuka modal.
        </caption>
        <thead>
          <tr>
            <th>ID</th>
            <th>Foto</th>
            <th>Nama Lelang</th>
            <th>QTY</th>
            <th>Mulai</th>
            <th>Selesai</th>
            <th>Status</th>
            <th>Aksi</th>
          </tr>
        </thead>
        <tbody>
          {auctions.map((a) => (
            <tr key={a.id}>
              <td>{a.id}</td>
              <td>
                <img src={a.image} alt={a.name} className="auction-img-thumb" />
              </td>
              <td>{a.name}</td>
              <td>{a.qty}</td>
              <td>{formatDate(a.start)}</td>
              <td>{formatDate(a.end)}</td>
              <td>
                <span
                  className={`status-badge ${
                    a.status === "Aktif" ? "status-active" : ""
                  }`}
                >
                  {a.status}
                </span>
              </td>
              <td>
                <a className="btn-sm-table" href={`#offers-${a.id}`}>
                  <i className="fas fa-users"></i> Kelola Penawaran
                </a>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* Render modals */}
      {auctions.map((a) => (
        <AuctionModal
          key={`modal-${a.id}`}
          auctionId={a.id}
          auctionName={a.name}
          offers={offers[a.id] || []}
        />
      ))}
    </div>
  );
}

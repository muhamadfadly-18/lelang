"use client";

interface Offer {
  id: string;
  name: string;
  price: string;
  qty: string;
  status: string;
  type: "seller" | "buyer";
}

interface AuctionModalProps {
  auctionId: string;
  auctionName: string;
  offers: Offer[];
}

export default function AuctionModal({
  auctionId,
  auctionName,
  offers,
}: AuctionModalProps) {
  return (
    <div
      className="modal-overlay"
      id={`offers-${auctionId}`}
      role="dialog"
      aria-labelledby={`offers-ttl-${auctionId}`}
    >
      <div className="modal">
        <a href="#" className="modal-close" aria-label="Tutup">
          &times;
        </a>
        <div className="modal-title" id={`offers-ttl-${auctionId}`}>
          Penawaran untuk {auctionName}
        </div>
        <div className="modal-sub">ID Lelang: {auctionId}</div>
        <form action="#" method="post">
          <table className="offers-table">
            <thead>
              <tr>
                <th>Pilih</th>
                <th>Sumber</th>
                <th>Nama</th>
                <th>Harga/Unit</th>
                <th>QTY</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {offers.map((o) => (
                <tr key={o.id}>
                  <td>
                    <input
                      type="radio"
                      id={o.id}
                      name="winner_id"
                      value={o.id}
                      required
                    />
                  </td>
                  <td>
                    <span className={`badge-offer badge-${o.type}`}>
                      {o.type === "seller" ? "Seller" : "Buyer"}
                    </span>
                  </td>
                  <td>
                    <label htmlFor={o.id}>{o.name}</label>
                  </td>
                  <td>{o.price}</td>
                  <td>{o.qty}</td>
                  <td>
                    <span
                      className={`badge-offer ${
                        o.status === "Menunggu" ? "badge-pending-offer" : ""
                      }`}
                    >
                      {o.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          <div className="modal-actions">
            <div className="modal-note">
              Pilih satu penawaran sebagai pemenang. Status lain akan diatur di
              backend Anda.
            </div>
            <button type="submit" className="btn-save">
              <i className="fas fa-check-circle"></i> Simpan Pilihan
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

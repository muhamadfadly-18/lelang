// app/_services/auctionService.ts
'use client';
// import { fetcher } from "@/app/_lib/fetcher";
// Dummy fetch untuk daftar lelang buyer
export const fetchBuyerAuctions = async () => {
    return [
        {
            id: "LE-GL001",
            name: "Gula Kristal Putih 50 Ton",
            qty: "50 Ton",
            start: "2025-11-10T00:00",
            end: "2025-11-12T00:00",
            status: "Aktif",
            image: "/icon/gula.jpg",
        },
        {
            id: "LE-AR001",
            name: "Arang Batok Kelapa 20 Ton",
            qty: "20 Ton",
            start: "2025-11-09T00:00",
            end: "2025-11-11T00:00",
            status: "Aktif",
            image: "/icon/arang.jpg",
        },
    ];
};

// Dummy fetch untuk penawaran per lelang
export const fetchAuctionOffers = (auctionId: string) => {
    const dummyOffers: Record<string, any[]> = {
        "LE-GL001": [
            {
                id: "OF-001",
                name: "PT Sumber Gula Nusantara",
                price: "Rp 9.300",
                qty: "20 Ton",
                status: "Menunggu",
                type: "seller",
            },
            {
                id: "OF-002",
                name: "CV Niaga Manis",
                price: "Rp 9.450",
                qty: "15 Ton",
                status: "Menunggu",
                type: "seller",
            },
        ],
        "LE-AR001": [
            {
                id: "OF-003",
                name: "PT Arang Sejahtera",
                price: "Rp 1.200",
                qty: "10 Ton",
                status: "Menunggu",
                type: "seller",
            },
        ],
    };

    return dummyOffers[auctionId] || [];
};




// export interface Auction {
//   id: string;
//   title: string;
//   info: string;
//   image: string;
// }

// export interface History {
//   id: string;
//   title: string;
//   qty: string;
//   date: string;
//   status: "waiting" | "selected" | "rejected";
//   image: string;
// }

// const API_URL = "/api/auctions";

// export async function getOpenAuctions(): Promise<Auction[]> {
//   return fetcher<Auction[]>(`${API_URL}/open`);
// }

// export async function getAuctionHistory(): Promise<History[]> {
//   return fetcher<History[]>(`${API_URL}/history`);
// }


export interface Auction {
  id: string;
  title: string;
  info: string;
  image: string;
}

export interface History {
  id: string;
  title: string;
  qty: string;
  date: string;
  status: "waiting" | "selected" | "rejected";
  image: string;
}

export async function getOpenAuctions(): Promise<Auction[]> {
  // Dummy data
  return [
    {
      id: "LE-GL001",
      title: "Gula Kristal Putih 50 Ton",
      info: "Pengadaan gula kristal putih premium untuk distribusi nasional.",
      image: "/icon/gula.jpg",
    },
    {
      id: "LE-AR001",
      title: "Arang Batok Kelapa 20 Ton",
      info: "Arang batok kelapa untuk pasar ekspor (hookah & BBQ).",
      image: "/icon/arang.jpg",
    },
    {
      id: "LE-KL001",
      title: "Kelapa Tua Kupas 30.000 Butir",
      info: "Kebutuhan pabrik santan & VCO, pengiriman bertahap.",
      image: "/icon/kelapa.jpeg",
    },
    {
      id: "LE-BR001",
      title: "Beras Premium 100 Ton",
      info: "Beras premium broken rendah untuk jaringan retail modern.",
      image:
        "https://images.pexels.com/photos/4110251/pexels-photo-4110251.jpeg?auto=compress&cs=tinysrgb&w=800",
    },
  ];
}

export async function getAuctionHistory(): Promise<History[]> {
  // Dummy data
  return [
    {
      id: "ON-001",
      title: "Gula Kristal Putih 50 Ton",
      qty: "10 Ton",
      date: "2025-11-10",
      status: "waiting",
      image: "/icon/gula.jpg",
    },
    {
      id: "ON-002",
      title: "Arang Batok Kelapa 20 Ton",
      qty: "8 Ton",
      date: "2025-11-11",
      status: "waiting",
      image: "/icon/arang.jpg",
    },
    {
      id: "ON-003",
      title: "Kelapa Tua Kupas 30.000 Butir",
      qty: "15.000 Butir",
      date: "2025-11-11",
      status: "waiting",
      image: "/icon/kelapa.jpeg",
    },
    {
      id: "FN-001",
      title: "Arang Batok Kelapa 20 Ton",
      qty: "12 Ton",
      date: "2025-11-05",
      status: "selected",
      image: "/icon/arang.jpg",
    },
    {
      id: "FN-002",
      title: "Beras Premium 100 Ton",
      qty: "20 Ton",
      date: "2025-11-02",
      status: "rejected",
      image:
        "https://images.pexels.com/photos/4110251/pexels-photo-4110251.jpeg?auto=compress&cs=tinysrgb&w=800",
    },
  ];
}

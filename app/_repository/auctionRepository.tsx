// Dummy data buyer auctions
export const getBuyerAuctions = async () => {
    return [
        {
            id: "LE-GL001",
            name: "Gula Kristal Putih 50 Ton",
            qty: "50 Ton",
            start: "2025-11-10",
            end: "2025-11-12",
            status: "Aktif",
            image: "/icon/gula.jpg",
        },
        {
            id: "LE-AR001",
            name: "Arang Batok Kelapa 20 Ton",
            qty: "20 Ton",
            start: "2025-11-09",
            end: "2025-11-11",
            status: "Aktif",
            image: "/icon/arang.jpg",
        },
    ];
};

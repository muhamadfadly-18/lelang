"use client";

import Link from "next/link";

export default function Navbar() {
  return (
    <header className="navbar">
      <div className="brand">
        <Link className="brand-logo" href="/">
          <i className="fas fa-gavel"></i>
        </Link>
        <Link className="brand-name" href="/">
          Sistem Lelang Komoditas
        </Link>
      </div>

      <div className="nav-actions">
        <Link href="/">
          <i className="fas fa-home"></i> Beranda
        </Link>
        <Link href="/page/register" className="primary">
          <i className="fas fa-user-plus"></i> Daftar
        </Link>
      </div>
    </header>
  );
}

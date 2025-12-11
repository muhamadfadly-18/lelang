"use client";

import Link from "next/link";
import { useState } from "react";
import { usePathname } from "next/navigation";

export default function Navbar() {
  const pathname = usePathname(); // ambil path sekarang
  const [role] = useState("seller"); // dummy role

  const isActive = (path: string) => pathname === path;

  return (
    <header className="navbar-main">
      <div className="nav-main-left">
        <Link className="nav-main-logo-icon" href="/">
          <i className="fas fa-gavel"></i>
        </Link>
        <Link className="nav-main-logo-text" href="/">
          Sistem Lelang Komoditas
        </Link>
      </div>

      <nav className="nav-main-menu">
        <Link href="/" className={isActive("/") ? "active" : ""}>
          Lelang
        </Link>
        {role === "buyer" && (
          <Link
            href="/page/buyer"
            className={isActive("/page/buyer") ? "active" : ""}
          >
            Buyer
          </Link>
        )}
        {role === "seller" && (
          <Link
            href="/page/seller"
            className={isActive("/page/seller") ? "active" : ""}
          >
            Seller
          </Link>
        )}
      </nav>

      <div className="nav-main-actions">
        {role === "buyer" && (
          <span className="user-pill">
            <i className="fas fa-user-circle"></i> Buyer
          </span>
        )}
        {role === "seller" && (
          <span className="user-pill">
            <i className="fas fa-user-circle"></i> Seller
          </span>
        )}

        <Link className="btn-sm hover:no-underline" href="/page/login">
          <i className="fas fa-sign-out-alt"></i> Logout
        </Link>
      </div>
    </header>
  );
}

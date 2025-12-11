"use client";

import Link from "next/link";

export default function LoginForm() {
  return (
    <div className="left">
      <h1 className="title">Masuk</h1>
      <p className="subtitle">
        Gunakan akun Anda untuk mengakses dashboard Buyer atau Seller.
      </p>

      <form>
        <div className="row">
          <div>
            <label htmlFor="email">Email</label>
            <input type="email" id="email" name="email" />
          </div>

          <div>
            <label htmlFor="password">Kata Sandi</label>
            <input type="password" id="password" name="password" />
          </div>
        </div>

        <div className="helper">
          <label className="remember">
            <input type="checkbox" /> Ingat saya
          </label>
          <a style={{ opacity: 0.55, pointerEvents: "none" }}>Lupa sandi?</a>
        </div>

        <div className="role-actions">
          <Link href="/buyer" className="btn buyer">
            <i className="fas fa-user-check"></i> Masuk sebagai Buyer
          </Link>

          <Link href="/seller" className="btn seller">
            <i className="fas fa-truck"></i> Masuk sebagai Seller
          </Link>
        </div>

        <p className="meta">
          Belum punya akun? <Link href="/page/register">Daftar sekarang</Link>
        </p>
      </form>
    </div>
  );
}

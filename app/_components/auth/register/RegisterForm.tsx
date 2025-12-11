"use client";

import Link from "next/link";

export default function RegisterForm() {
  return (
    <div className="left">
      <h1 id="title-register" className="title">
        Daftar Akun
      </h1>
      <p className="subtitle">
        Buat akun baru sebagai <b>Buyer</b> atau <b>Seller</b>. (Tanpa
        JavaScript)
      </p>

      <form action="#" method="get" noValidate>
        <div className="grid-2">
          <div>
            <label htmlFor="fullname">Nama Lengkap</label>
            <input
              id="fullname"
              name="fullname"
              type="text"
              placeholder="Nama lengkap"
            />
          </div>

          <div>
            <label htmlFor="company">Perusahaan (opsional)</label>
            <input
              id="company"
              name="company"
              type="text"
              placeholder="PT/CV …"
            />
          </div>
        </div>

        <div className="grid-2">
          <div>
            <label htmlFor="email">Email</label>
            <input
              id="email"
              name="email"
              type="email"
              placeholder="nama@email.com"
            />
          </div>

          <div>
            <label htmlFor="phone">No. Telepon</label>
            <input
              id="phone"
              name="phone"
              type="tel"
              pattern="[0-9+ ]{6,}"
              placeholder="+62 …"
            />
          </div>
        </div>

        <div className="grid-2">
          <div>
            <label htmlFor="password">Kata Sandi</label>
            <input
              id="password"
              name="password"
              type="password"
            
              placeholder="Min. 6 karakter"
            />
            <div className="note">Minimal 6 karakter.</div>
          </div>

          <div>
            <label htmlFor="password2">Konfirmasi Kata Sandi</label>
            <input
              id="password2"
              name="password_confirmation"
              type="password"
            
              placeholder="Ulangi kata sandi"
            />
            <div className="note">Pastikan sama dengan kolom kata sandi.</div>
          </div>
        </div>

        <div className="actions">
          <Link href="/buyer" className="btn buyer">
            <i className="fas fa-user-check"></i> Daftar sebagai Buyer
          </Link>

          <Link href="/seller" className="btn seller">
            <i className="fas fa-truck"></i> Daftar sebagai Seller
          </Link>
        </div>

        <p className="meta">
          Sudah punya akun? <Link href="/page/login">Masuk di sini</Link>
        </p>
      </form>
    </div>
  );
}

"use client";

import Navbar from "@/app/_components/auth/Navbar";
import LoginForm from "@/app/_components/auth/login/LoginForm";
import FeatureBullet from "@/app/_components/auth/FeatureBullet";

export default function LoginPage() {
  return (
    <div className="page-login">
      <Navbar />

      <div className="login">
        <main className="wrap">
          <section className="card">
            <LoginForm />

            <aside className="right">
              <h3>Selamat datang kembali!</h3>

              <FeatureBullet text="Dashboard terintegrasi untuk memantau & mengikuti lelang." />
              <FeatureBullet text="Tanpa JavaScript — tombol diarahkan oleh Next.js Router." />
              <FeatureBullet text="Nanti bisa diganti API login POST." />

              <p className="hint">
                Tip: Ubah ke endpoint backend misalnya <code>/api/login</code>.
              </p>
            </aside>
          </section>
        </main>
      </div>
    </div>
  );
}

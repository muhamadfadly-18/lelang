"use client";

import Navbar from "@/app/_components/auth/Navbar";
import RegisterForm from "@/app/_components/auth/register/RegisterForm";
import FeatureBullet from "@/app/_components/auth/FeatureBullet";

export default function RegisterPage() {
  return (
    <div>
      <Navbar />

      <div className="login">
        <main className="wrap">
          <section className="card" aria-labelledby="title-register">
            <RegisterForm />

            <aside className="right">
              <h3>Keuntungan Bergabung</h3>

              <div className="checklist">
                <FeatureBullet text="Buyer: buat lelang & kelola penawaran dengan mudah." />
                <FeatureBullet text="Seller: ikuti lelang & kirim penawaran yang kompetitif." />
                <FeatureBullet text="Desain konsisten dengan halaman index/buyer/seller/admin Anda." />
                <FeatureBullet text="Siap diintegrasikan ke backend kapan saja." />
              </div>
            </aside>
          </section>
        </main>
      </div>
    </div>
  );
}

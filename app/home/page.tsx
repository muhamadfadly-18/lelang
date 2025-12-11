import Hero from "@/app/_components/landing/home/Hero";
import AuctionList from "@/app/_components/landing/home/AuctionList";
import SliderControls from "@/app/_components/landing/home/SliderControls";
import Navbar from "../_components/landing/Navbar";
import Modal from "../_components/landing/home/modals/modal";

export default function HomePage() {
  return (
    <div>
      <Navbar />
      <main className="page-wrap">
        <Hero />
        <AuctionList />
        <SliderControls />
      </main>
      <Modal />
    </div>
  );
}

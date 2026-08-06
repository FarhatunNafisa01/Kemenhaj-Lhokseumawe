import HeroCarousel from "../components/HeroCarousel";
import ServiceCards from "../components/ServiceCards";
import BiayaHajiTable from "../components/BiayaHajiTable";

export default function Beranda({ onSelectLayanan }) {
  return (
    <div className="space-y-12">
      <HeroCarousel />
      <div id="layanan">
        <ServiceCards onSelect={onSelectLayanan} />
      </div>
      <div id="biaya">
        <BiayaHajiTable />
      </div>
    </div>
  );
}
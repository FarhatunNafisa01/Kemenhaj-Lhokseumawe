import { ArrowRight } from "lucide-react";
import DomeMotif from "./DomeMotif";
import { LAYANAN } from "../data/layanan";

export default function ServiceCards({ onSelect }) {
  return (
    <div>
      <div className="mb-5">
        <h3 className="font-display font-bold text-xl text-kabah-black mb-1">Standar Pelayanan</h3>
        <p className="text-sm text-stone-500">Klik salah satu layanan untuk melihat detail standar pelayanannya.</p>
      </div>

      <div className="flex gap-5 overflow-x-auto pb-2">
  {LAYANAN.map((l) => (
    <button
      key={l.id}
      onClick={() => onSelect(l.id)}
      className="w-[280px] flex-shrink-0 group text-left bg-white rounded-2xl border border-stone-200 shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all overflow-hidden flex-shrink-0"
    >
      <div className="relative h-56 bg-gradient-to-br from-kabah-charcoal to-kabah-black overflow-hidden">
        {l.gambar && (
          <img
            src={l.gambar}
            alt={l.nama}
            className="absolute inset-0 w-full h-full object-cover object-top"
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-kabah-black/85 via-kabah-black/20 to-transparent" />
      </div>

      <div className="p-5">
        <h4 className="font-display font-bold text-sm text-stone-900 mb-2">
          {l.nama}
        </h4>
        <p className="text-xs text-stone-500 mb-4 line-clamp-2">
          {l.deskripsi}
        </p>
      </div>
    </button>
  ))}
</div>
    </div>
  );
}
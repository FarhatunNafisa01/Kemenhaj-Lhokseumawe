import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { VISI, MISI } from "../data/profile";

export default function Profil() {
  const [openMisi, setOpenMisi] = useState(0);

  return (
    <div className="space-y-6">
      <h2 className="font-display font-bold text-2xl text-emerald-950">Profil Lembaga</h2>

      <div className="bg-white rounded-2xl border border-stone-200 p-6 shadow-sm">
        <h3 className="font-display font-bold text-emerald-950 mb-2">Visi</h3>
        <p className="text-sm text-stone-600 leading-relaxed">{VISI}</p>
      </div>

      <div className="bg-white rounded-2xl border border-stone-200 shadow-sm overflow-hidden">
        <div className="p-6 pb-0">
          <h3 className="font-display font-bold text-emerald-950 mb-1">Misi</h3>
          <p className="text-sm text-stone-500 mb-2">Klik tiap poin untuk melihat penjelasan lengkap.</p>
        </div>
        <div className="divide-y divide-stone-100">
          {MISI.map((m, i) => (
            <div key={i}>
              <button
                onClick={() => setOpenMisi(openMisi === i ? null : i)}
                className="w-full flex items-center gap-4 px-6 py-4 text-left hover:bg-stone-50 transition-colors"
              >
                <span className="w-8 h-8 rounded-full bg-emerald-950 text-amber-400 font-display font-bold text-sm flex items-center justify-center flex-shrink-0">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="flex-1 text-sm font-semibold text-stone-800">{m.title}</span>
                <ChevronDown
                  size={16}
                  className={"flex-shrink-0 transition-transform " + (openMisi === i ? "rotate-180 text-emerald-700" : "text-stone-400")}
                />
              </button>
              {openMisi === i && (
                <div className="px-6 pb-5 pl-[4.5rem]">
                  <p className="text-sm text-stone-500 leading-relaxed">{m.desc}</p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
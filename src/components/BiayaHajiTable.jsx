import { Coins, Info } from "lucide-react";
import { BIAYA_HAJI, KETERANGAN_BIAYA } from "../data/biayaHaji";

export default function BiayaHajiTable() {
  return (
    <div>
      <div className="mb-5">
        <h3 className="font-display font-bold text-xl text-kabah-black mb-1 flex items-center gap-2">
          <Coins size={20} className="text-kabah-gold" /> Biaya Haji dari Tahun ke Tahun
        </h3>
        <p className="text-sm text-stone-500">
          Dalam lima tahun terakhir (2022–2026), BPIH berkisar di angka <span className="font-semibold text-kabah-gold-dark">Rp 87–97 juta</span>.
        </p>
      </div>

      <div className="bg-white rounded-2xl border border-stone-200 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-kabah-black text-white">
                <th className="text-left font-semibold px-5 py-3.5">Tahun</th>
                <th className="text-left font-semibold px-5 py-3.5">BPIH (Total Biaya)</th>
                <th className="text-left font-semibold px-5 py-3.5">Bipih (Dibayar Jemaah)</th>
                <th className="text-left font-semibold px-5 py-3.5">Nilai Manfaat (BPKH)</th>
              </tr>
            </thead>
            <tbody>
              {BIAYA_HAJI.map((row, i) => (
                <tr key={i} className={"border-t border-stone-100 " + (row.usulan ? "bg-kabah-cream/60" : "")}>
                  <td className="px-5 py-3 font-mono font-semibold text-stone-800">
                    {row.tahun}
                    {row.usulan && (
                      <span className="ml-2 text-[10px] bg-kabah-gold text-kabah-black font-bold px-1.5 py-0.5 rounded-full">USULAN</span>
                    )}
                  </td>
                  <td className="px-5 py-3 font-mono font-bold text-kabah-gold-dark">Rp {row.bpih} jt</td>
                  <td className="px-5 py-3 font-mono text-stone-600">Rp {row.bipih} jt</td>
                  <td className="px-5 py-3 font-mono text-stone-600">Rp {row.manfaat} jt</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="bg-kabah-cream/40 border-t border-kabah-gold/20 px-5 py-4">
          <div className="flex items-start gap-2.5">
            <Info size={15} className="text-kabah-gold-dark mt-0.5 flex-shrink-0" />
            <ul className="text-xs text-stone-600 space-y-1">
              {KETERANGAN_BIAYA.map((k, i) => (
                <li key={i}>• {k}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
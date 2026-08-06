import { ClipboardCheck, Route, Clock, Wallet, FileCheck2, MessagesSquare, QrCode } from "lucide-react";
import DomeMotif from "./DomeMotif";

function SectionCard({ num, icon: Icon, title, children }) {
  return (
    <div className="bg-white rounded-2xl border border-stone-200 shadow-sm p-6">
      <div className="flex items-center gap-3 mb-4">
        <span className="w-8 h-8 rounded-full bg-kabah-black text-kabah-gold font-display font-bold text-sm flex items-center justify-center flex-shrink-0">
          {num}
        </span>
        <h4 className="font-display font-bold text-kabah-black flex items-center gap-2">
          <Icon size={16} className="text-kabah-gold-dark" /> {title}
        </h4>
      </div>
      {children}
    </div>
  );
}

export default function ServiceStandardCard({ layanan }) {
  return (
    <div className="space-y-5">
      {/* Header banner */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-kabah-black via-kabah-charcoal to-kabah-charcoal-light text-white px-8 py-10">
        {layanan.gambar && (
          <img
            src={layanan.gambar}
            alt={layanan.nama}
            className="absolute inset-0 w-full h-full object-cover opacity-30"
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-r from-kabah-black via-kabah-black/85 to-transparent" />
        <DomeMotif className="absolute right-6 -bottom-4 w-40 h-40 text-white/[0.07]" />
        <div className="relative z-10">
          <p className="text-kabah-gold text-xs font-bold uppercase tracking-[0.2em] mb-3">Standar Pelayanan</p>
          <h2 className="font-display font-extrabold text-2xl md:text-3xl mb-2">{layanan.nama}</h2>
          <p className="text-kabah-cream/85 text-sm max-w-xl">{layanan.deskripsi}</p>
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-5">
        <SectionCard num="1" icon={ClipboardCheck} title="Persyaratan">
          <ul className="space-y-2">
            {layanan.persyaratan.map((p, i) => (
              <li key={i} className="text-sm text-stone-600 flex gap-2">
                <span className="text-kabah-gold-dark mt-0.5">•</span>
                <span>{p}</span>
              </li>
            ))}
          </ul>
        </SectionCard>

        <SectionCard num="2" icon={Route} title="Prosedur">
          <ol className="space-y-2.5">
            {layanan.prosedur.map((p, i) => (
              <li key={i} className="text-sm text-stone-600 flex gap-3">
                <span className="w-5 h-5 rounded-full bg-kabah-cream/50 text-kabah-gold-dark text-[11px] font-bold flex items-center justify-center flex-shrink-0 mt-0.5">
                  {i + 1}
                </span>
                <span>{p}</span>
              </li>
            ))}
          </ol>
        </SectionCard>
      </div>

      <div className="grid sm:grid-cols-3 gap-5">
        <SectionCard num="3" icon={Clock} title="Waktu Pelayanan">
          <p className="text-sm text-stone-600">{layanan.waktu}</p>
        </SectionCard>
        <SectionCard num="4" icon={Wallet} title="Biaya Pelayanan">
          <p className="text-sm text-stone-600">{layanan.biaya}</p>
        </SectionCard>
        <SectionCard num="5" icon={FileCheck2} title="Produk Pelayanan">
          <p className="text-sm text-stone-600">{layanan.produk}</p>
        </SectionCard>
      </div>

      <SectionCard num="6" icon={MessagesSquare} title="Pengaduan">
        <div className="flex items-center gap-4">
          <div className="w-14 h-14 rounded-xl bg-kabah-cream/50 flex items-center justify-center flex-shrink-0">
            <QrCode size={26} className="text-kabah-gold-dark" />
          </div>
          <p className="text-sm text-stone-600">
            Sampaikan kritik, aspirasi, dan pengaduan melalui menu <span className="font-semibold text-kabah-gold-dark">Kontak/Pengaduan</span> pada website ini.
          </p>
        </div>
      </SectionCard>
    </div>
  );
}
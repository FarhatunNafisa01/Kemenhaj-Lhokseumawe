import {
  ArrowLeft, ClipboardCheck, Route, Clock, Wallet, FileCheck2,
  MessagesSquare, QrCode, Building2, SearchCheck, FileCheck, Monitor, FileOutput,
} from "lucide-react";
import DomeMotif from "../components/DomeMotif";
import { LAYANAN } from "../data/layanan";

const PROSEDUR_ICONS = [Building2, SearchCheck, FileCheck, Monitor, FileOutput];

function SectionShell({ num, icon: Icon, title, children }) {
  return (
    <div className="bg-white rounded-2xl border border-stone-200 shadow-sm p-6">
      <div className="flex items-center gap-3 mb-5">
        <span className="w-9 h-9 rounded-full bg-kabah-black text-kabah-gold font-display font-bold text-sm flex items-center justify-center flex-shrink-0">
          {num}
        </span>
        <h4 className="font-display font-bold text-kabah-black flex items-center gap-2">
          <Icon size={17} className="text-kabah-gold-dark" /> {title}
        </h4>
      </div>
      {children}
    </div>
  );
}

export default function ServiceDetail({ layananId, onBack }) {
  const layanan = LAYANAN.find((l) => l.id === layananId);
  if (!layanan) return null;

  return (
    <div className="space-y-6">
      <button
        onClick={onBack}
        className="flex items-center gap-2 text-sm font-semibold text-kabah-gold-dark hover:text-kabah-black transition-colors"
      >
        <ArrowLeft size={16} /> Kembali ke Beranda
      </button>

      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-kabah-black via-kabah-charcoal to-kabah-charcoal-light text-white px-8 py-12">
        <DomeMotif className="absolute right-6 -bottom-4 w-44 h-44 text-white/[0.07]" />
        <p className="text-kabah-gold text-xs font-bold uppercase tracking-[0.2em] mb-3">Standar Pelayanan</p>
        <h1 className="font-display font-extrabold text-3xl md:text-4xl mb-3 max-w-2xl">{layanan.nama}</h1>
        <p className="text-kabah-cream/85 max-w-xl">{layanan.deskripsi}</p>
      </div>

      <div className="grid md:grid-cols-2 gap-5">
        {/* PERSYARATAN */}
        <SectionShell num="1" icon={ClipboardCheck} title="Persyaratan">
          {layanan.persyaratanGrup ? (
            <div className="space-y-5">
              {layanan.persyaratanGrup.map((grup, gi) => (
                <div key={gi}>
                  <p className="text-xs font-bold uppercase tracking-wide text-kabah-gold-dark mb-2.5">{grup.judul}</p>
                  <ul className="space-y-2">
                    {grup.items.map((p, i) => (
                      <li key={i} className="text-sm text-stone-600 flex gap-2">
                        <span className="text-kabah-gold-dark mt-0.5">•</span>
                        <span>{p}</span>
                      </li>
                    ))}
                  </ul>
                  {gi < layanan.persyaratanGrup.length - 1 && <div className="border-t border-dashed border-stone-200 mt-4" />}
                </div>
              ))}
            </div>
          ) : (
            <ul className="space-y-2">
              {layanan.persyaratan.map((p, i) => (
                <li key={i} className="text-sm text-stone-600 flex gap-2">
                  <span className="text-kabah-gold-dark mt-0.5">•</span>
                  <span>{p}</span>
                </li>
              ))}
            </ul>
          )}
        </SectionShell>

        {/* PROSEDUR */}
        <SectionShell num="2" icon={Route} title="Prosedur">
          <ol className="space-y-4">
            {layanan.prosedur.map((p, i) => {
              const StepIcon = PROSEDUR_ICONS[i] || FileCheck2;
              return (
                <li key={i} className="flex gap-3 items-start">
                  <div className="flex flex-col items-center flex-shrink-0">
                    <span className="w-7 h-7 rounded-full bg-kabah-cream/50 text-kabah-gold-dark flex items-center justify-center">
                      <StepIcon size={14} />
                    </span>
                    {i < layanan.prosedur.length - 1 && <span className="w-px h-6 bg-stone-200 mt-1" />}
                  </div>
                  <p className="text-sm text-stone-600 pt-0.5">{p}</p>
                </li>
              );
            })}
          </ol>
        </SectionShell>
      </div>

      <div className="grid sm:grid-cols-3 gap-5">
        <SectionShell num="3" icon={Clock} title="Waktu Pelayanan">
          <p className="text-sm text-stone-600">{layanan.waktu}</p>
        </SectionShell>
        <SectionShell num="4" icon={Wallet} title="Biaya Pelayanan">
          <p className="text-lg font-display font-bold text-kabah-gold-dark mb-0.5">
            {layanan.biaya.toLowerCase().includes("gratis") ? "GRATIS" : layanan.biaya}
          </p>
          {layanan.biaya.toLowerCase().includes("gratis") && (
            <p className="text-xs text-stone-500">Tidak dipungut biaya</p>
          )}
        </SectionShell>
        <SectionShell num="5" icon={FileCheck2} title="Produk Pelayanan">
          <p className="text-sm text-stone-600">{layanan.produk}</p>
        </SectionShell>
      </div>

      <SectionShell num="6" icon={MessagesSquare} title="Pengaduan">
        <div className="flex items-center gap-4">
          <div className="w-14 h-14 rounded-xl bg-kabah-cream/50 flex items-center justify-center flex-shrink-0">
            <QrCode size={26} className="text-kabah-gold-dark" />
          </div>
          <p className="text-sm text-stone-600">
            Sistem Informasi Kritik, Aspirasi, dan Pengaduan (SIKAP) — sampaikan melalui kontak resmi kami.
          </p>
        </div>
      </SectionShell>
    </div>
  );
}
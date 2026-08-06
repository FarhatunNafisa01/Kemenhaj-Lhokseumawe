import { WhatsAppIcon, InstagramIcon } from "./SocialIcons";
import logo from "../assets/logo.png";

export default function Footer({ setTab }) {
  return (
    <footer className="bg-kabah-black text-kabah-cream">
      <div className="max-w-6xl mx-auto px-6 py-14 grid sm:grid-cols-2 lg:grid-cols-4 gap-10">
        <div>
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-full overflow-hidden ring-2 ring-kabah-gold flex-shrink-0">
              <img src={logo} alt="Logo" className="w-full h-full object-cover" />
            </div>
            <div>
              <p className="font-display font-bold text-white text-sm leading-tight">Kementerian Haji dan Umrah</p>
              <p className="text-xs text-kabah-gold-light">Kota Lhokseumawe</p>
            </div>
          </div>
          <p className="text-xs text-kabah-cream/70">Portal layanan resmi bagi calon jamaah haji dan umrah.</p>
        </div>

        <div>
          <h5 className="font-display font-bold text-kabah-gold text-sm mb-3">Alamat</h5>
          <p className="text-xs text-kabah-cream/80 leading-relaxed">
            Jalan Nyak Adam Kamil No.6, Lhokseumawe 24352 ,<br />Kota Lhokseumawe, Aceh
          </p>
        </div>

        <div>
          <h5 className="font-display font-bold text-kabah-gold text-sm mb-3">Hubungi Kami</h5>
          <p className="text-xs text-kabah-cream/80 leading-relaxed">
            Telp: 0853-8401-6673<br />Email: infohajilsm@gmail.com
          </p>
        </div>

        <div>
          <h5 className="font-display font-bold text-kabah-gold text-sm mb-3">Platform</h5>
          <ul className="space-y-2 text-xs text-kabah-cream/80">
            {[
              ["Beranda", "beranda"],
              ["Profil", "profil"],
            ].map(([label, id], i) => (
              <li key={label + i}>
                <button onClick={() => setTab(id)} className="hover:text-kabah-gold transition-colors">{label}</button>
              </li>
))}
          </ul>
        </div>
      </div>
      <div className="border-t border-kabah-charcoal">
        <div className="max-w-6xl mx-auto px-6 py-5 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-kabah-cream/60">© 2026 Kementerian Haji dan Umrah Kota Lhokseumawe.</p>
          <div className="flex items-center gap-4">
            <a href="https://wa.me/6285384016673" target="_blank" rel="noopener noreferrer" className="text-kabah-cream/80 hover:text-kabah-gold transition-colors">
              <WhatsAppIcon size={26} />
            </a>
            <a href="https://instagram.com/kemenhaj.lhokseumawe" target="_blank" rel="noopener noreferrer" className="text-kabah-cream/80 hover:text-kabah-gold transition-colors">
              <InstagramIcon size={26} />
            </a>
          </div>
        </div>
      </div>
      
    </footer>
  );
}
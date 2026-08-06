import { Home, User } from "lucide-react";
import logo from "../assets/logo.png";

const NAV = [
  { id: "beranda", label: "Beranda", icon: Home },
  { id: "profil", label: "Profil", icon: User },
];

export default function Header({ tab, setTab }) {
  return (
    <header className="sticky top-0 z-20 backdrop-blur-md bg-kabah-black/90 text-white shadow-lg shadow-black/30">
      <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between gap-4 flex-wrap">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-full overflow-hidden ring-2 ring-kabah-gold flex-shrink-0">
            <img src={logo} alt="Logo" className="w-full h-full object-cover" />
          </div>
          <div>
            <h1 className="font-display font-bold text-lg leading-tight">Kementerian Haji dan Umrah</h1>
            <p className="text-xs uppercase tracking-wider text-kabah-gold-light">Kota Lhokseumawe</p>
          </div>
        </div>
        <nav className="flex gap-1 bg-kabah-charcoal/60 rounded-full p-1">
          {NAV.map((n) => {
            const Icon = n.icon;
            const active = tab === n.id;
            return (
              <button
                key={n.id}
                onClick={() => setTab(n.id)}
                className={
                  "flex items-center gap-1.5 px-3.5 py-2 rounded-full text-sm font-medium transition-all " +
                  (active ? "bg-kabah-gold text-kabah-black shadow" : "text-kabah-cream hover:bg-kabah-charcoal-light/60")
                }
              >
                <Icon size={15} />
                <span className="hidden sm:inline">{n.label}</span>
              </button>
            );
          })}
        </nav>
      </div>
    </header>
  );
}
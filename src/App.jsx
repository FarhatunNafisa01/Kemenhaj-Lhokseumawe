import { useState } from "react";
import Header from "./components/Header";
import Footer from "./components/Footer";
import Beranda from "./pages/Beranda";
import Profil from "./pages/Profil";
import ServiceDetail from "./pages/ServiceDetail";
import FloatingSocial from "./components/FloatingSocial";

export default function App() {
  const [tab, setTab] = useState("beranda");
  const [selectedLayanan, setSelectedLayanan] = useState(null);

  function goToTab(id) {
    setSelectedLayanan(null);
    setTab(id);
  }

  return (
    <div className="min-h-screen bg-stone-50 text-stone-900">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Sora:wght@600;700;800&family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500&display=swap');
        .font-display { font-family: 'Sora', sans-serif; }
        .font-body { font-family: 'Inter', sans-serif; }
        .font-mono { font-family: 'JetBrains Mono', monospace; }
      `}</style>

      <Header tab={tab} setTab={goToTab} />

      <main className="max-w-6xl mx-auto px-6 py-10">
        {selectedLayanan ? (
          <ServiceDetail layananId={selectedLayanan} onBack={() => setSelectedLayanan(null)} />
        ) : (
          <>
            {tab === "beranda" && <Beranda onSelectLayanan={setSelectedLayanan} />}
            {tab === "profil" && <Profil />}
          </>
        )}
      </main>

      <Footer setTab={goToTab} />

      <FloatingSocial />
    </div>
  );
}
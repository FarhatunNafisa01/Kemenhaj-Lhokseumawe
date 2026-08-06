import { useState, useEffect } from "react";
import { ChevronLeft, ChevronRight, ArrowRight } from "lucide-react";
import { HERO_SLIDES } from "../data/heroSlides";

export default function HeroCarousel() {
  const [slide, setSlide] = useState(0);

  useEffect(() => {
    const t = setInterval(() => setSlide((s) => (s + 1) % HERO_SLIDES.length), 6000);
    return () => clearInterval(t);
  }, []);

  const prevSlide = () => setSlide((s) => (s - 1 + HERO_SLIDES.length) % HERO_SLIDES.length);
  const nextSlide = () => setSlide((s) => (s + 1) % HERO_SLIDES.length);

  const handleCtaClick = (target) => {
    if (!target) return;
    document.getElementById(target)?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <section className="relative overflow-hidden rounded-3xl text-white group">
      <div className="relative h-[440px] md:h-[500px]">
        {HERO_SLIDES.map((s, i) => (
          <div
            key={i}
            className={
              "absolute inset-0 transition-opacity duration-700 ease-out " +
              (i === slide ? "opacity-100" : "opacity-0 pointer-events-none")
            }
          >
            <img src={s.image} alt="" className="absolute inset-0 w-full h-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-r from-kabah-black/95 via-kabah-black/60 to-kabah-black/10" />

            <div className="relative h-full flex flex-col justify-center px-8 md:px-14 max-w-xl">
              <span className="inline-block w-fit bg-kabah-gold text-kabah-black text-xs font-bold uppercase tracking-wider px-3 py-1.5 rounded-full mb-5">
                {s.eyebrow}
              </span>
              <h2 className="font-display font-extrabold text-3xl md:text-5xl leading-tight mb-4">{s.title}</h2>
              <p className="text-kabah-cream/90 mb-7">{s.desc}</p>
              <button
                onClick={() => handleCtaClick(s.target)}
                className="w-fit flex items-center gap-2 bg-kabah-gold hover:bg-kabah-gold-light text-kabah-black font-semibold text-sm px-5 py-3 rounded-full transition-colors"
              >
                {s.cta}
                <ArrowRight size={16} />
              </button>
            </div>
          </div>
        ))}
      </div>

      <button
        onClick={prevSlide}
        aria-label="Sebelumnya"
        className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 backdrop-blur flex items-center justify-center transition-colors opacity-0 group-hover:opacity-100 focus-visible:opacity-100"
      >
        <ChevronLeft size={18} />
      </button>
      <button
        onClick={nextSlide}
        aria-label="Berikutnya"
        className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 backdrop-blur flex items-center justify-center transition-colors opacity-0 group-hover:opacity-100 focus-visible:opacity-100"
      >
        <ChevronRight size={18} />
      </button>

      <div className="absolute bottom-6 left-8 md:left-14 flex gap-2">
        {HERO_SLIDES.map((_, i) => (
          <button
            key={i}
            onClick={() => setSlide(i)}
            aria-label={"Slide " + (i + 1)}
            className={"h-1.5 rounded-full transition-all " + (i === slide ? "w-8 bg-kabah-gold" : "w-1.5 bg-white/40 hover:bg-white/60")}
          />
        ))}
      </div>
    </section>
  );
}
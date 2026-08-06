import { WhatsAppIcon, InstagramIcon } from "./SocialIcons";

export default function FloatingSocial() {
  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col gap-3">
      {/* Instagram */}
      <a
        href="https://instagram.com/kemenhaj.lhokseumawe"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Instagram"
        className="w-14 h-14 rounded-full flex items-center justify-center shadow-lg hover:scale-110 transition-transform bg-gradient-to-tr from-amber-400 via-pink-500 to-purple-600 text-white"
      >
        <InstagramIcon size={26} />
      </a>

      {/* WhatsApp */}
      <a
        href="https://wa.me/6285384016673"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="WhatsApp"
        className="w-14 h-14 rounded-full flex items-center justify-center shadow-lg hover:scale-110 transition-transform bg-[#25D366] text-white"
      >
        <WhatsAppIcon size={28} />
      </a>
    </div>
  );
}
import { motion } from "framer-motion";
import { useTranslation } from "@/lib/i18n";

export function Header() {
  const { t, language, setLanguage } = useTranslation();

  return (
    <motion.header
      className="fixed top-0 left-0 right-0 z-50 px-6 py-5 md:px-10 md:py-6"
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, delay: 0.5 }}
    >
      <div className="flex items-center justify-between max-w-7xl mx-auto">
        <motion.div
          className="text-[11px] md:text-xs tracking-[0.3em] text-white/80 font-medium"
          whileHover={{ opacity: 1 }}
        >
          {t.header.title}
        </motion.div>

        <div className="flex items-center text-[10px] md:text-xs tracking-widest">
          <button
            onClick={() => setLanguage("en")}
            className={`transition-all duration-300 ${
              language === "en"
                ? "text-white font-bold"
                : "text-white/50 font-normal hover:text-white/80"
            }`}
          >
            EN
          </button>
          <span className="text-white/30 mx-2">/</span>
          <button
            onClick={() => setLanguage("kr")}
            className={`transition-all duration-300 ${
              language === "kr"
                ? "text-white font-bold"
                : "text-white/50 font-normal hover:text-white/80"
            }`}
          >
            KR
          </button>
        </div>
      </div>
    </motion.header>
  );
}

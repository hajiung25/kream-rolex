import { motion } from "framer-motion";
import { useTranslation, type Language } from "@/lib/i18n";

export function Header() {
  const { t, language, setLanguage } = useTranslation();

  const languages: { code: Language; label: string }[] = [
    { code: "en", label: "EN" },
    { code: "kr", label: "KR" },
  ];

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

        <div className="flex items-center gap-1 bg-white/5 backdrop-blur-md rounded-full p-1 border border-white/10">
          {languages.map((lang) => (
            <button
              key={lang.code}
              onClick={() => setLanguage(lang.code)}
              className={`relative px-4 py-1.5 text-[10px] md:text-xs tracking-widest font-medium transition-colors duration-300 rounded-full ${
                language === lang.code
                  ? "text-[#0a0a0a]"
                  : "text-white/60 hover:text-white/90"
              }`}
            >
              {language === lang.code && (
                <motion.div
                  layoutId="activeLanguage"
                  className="absolute inset-0 bg-[#c9a227] rounded-full"
                  transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                />
              )}
              <span className="relative z-10">{lang.label}</span>
            </button>
          ))}
        </div>
      </div>
    </motion.header>
  );
}

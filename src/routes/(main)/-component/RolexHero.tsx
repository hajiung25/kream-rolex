import { motion } from "framer-motion";

export function RolexHero() {
  return (
    <section className="relative min-h-screen w-full overflow-hidden bg-[#0a0a0a]">
      <div className="absolute inset-0 bg-gradient-to-b from-[#0a0a0a] via-[#111111] to-[#0a0a0a]" />

      <div className="relative z-10 flex min-h-screen flex-col items-center justify-center px-4">
        <motion.div
          className="text-center"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
        >
          <motion.p
            className="mb-4 text-sm tracking-[0.3em] text-[#c9a227] uppercase"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3, duration: 0.8 }}
          >
            Rolex Daytona
          </motion.p>

          <motion.h1
            className="mb-6 text-5xl font-light tracking-tight text-white md:text-7xl lg:text-8xl"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.8 }}
          >
            Arctic Night
          </motion.h1>

          <motion.p
            className="mb-12 text-lg text-[#888888] md:text-xl"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.7, duration: 0.8 }}
          >
            116509 · White Gold · Blue Dial · 40mm
          </motion.p>
        </motion.div>

        <motion.div
          className="relative mb-12 h-[300px] w-[300px] md:h-[450px] md:w-[450px] lg:h-[550px] lg:w-[550px]"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.4, duration: 1.2, ease: "easeOut" }}
        >
          <div className="absolute inset-0 rounded-full bg-gradient-to-br from-[#1a365d]/20 to-transparent blur-3xl" />
          <div className="flex h-full w-full items-center justify-center rounded-full border border-[#222222] bg-gradient-to-br from-[#151515] to-[#0a0a0a]">
            <span className="text-[#333333] text-sm tracking-widest">WATCH IMAGE</span>
          </div>
        </motion.div>

        <motion.div
          className="text-center"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1, duration: 0.8 }}
        >
          <p className="mb-2 text-sm tracking-widest text-[#666666] uppercase">
            Available on KREAM
          </p>
          <p className="text-4xl font-light tracking-tight text-white md:text-5xl lg:text-6xl">
            ₩74,250,000
          </p>
        </motion.div>

        <motion.div
          className="absolute bottom-12 left-1/2 -translate-x-1/2"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5, duration: 0.8 }}
        >
          <motion.div
            className="flex flex-col items-center gap-2 text-[#444444]"
            animate={{ y: [0, 8, 0] }}
            transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
          >
            <span className="text-xs tracking-widest uppercase">Scroll to explore</span>
            <svg
              className="h-6 w-6"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={1}
                d="M19 14l-7 7m0 0l-7-7m7 7V3"
              />
            </svg>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

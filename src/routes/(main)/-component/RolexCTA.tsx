import { motion } from "framer-motion";

const comparisons = [
  { item: "Seoul Studio Apartment Deposit", price: "₩50,000,000" },
  { item: "Brand New Mercedes C-Class", price: "₩60,000,000" },
  { item: "This Watch", price: "₩74,250,000" },
];

export function RolexCTA() {
  return (
    <section className="relative w-full bg-[#0a0a0a] py-32">
      <div className="container mx-auto max-w-4xl px-4 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <p className="mb-4 text-sm tracking-[0.3em] text-[#c9a227] uppercase">
            For Perspective
          </p>
          <h2 className="mb-16 text-4xl font-light tracking-tight text-white md:text-5xl">
            What ₩74,250,000 Looks Like
          </h2>
        </motion.div>

        <div className="mb-20 space-y-6">
          {comparisons.map((comparison, index) => (
            <motion.div
              key={comparison.item}
              className={`flex items-center justify-between rounded-xl border px-6 py-5 ${
                index === comparisons.length - 1
                  ? "border-[#c9a227]/50 bg-gradient-to-r from-[#c9a227]/10 to-transparent"
                  : "border-[#222222] bg-[#111111]"
              }`}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
            >
              <span
                className={`text-lg ${
                  index === comparisons.length - 1
                    ? "font-medium text-white"
                    : "text-[#888888]"
                }`}
              >
                {comparison.item}
              </span>
              <span
                className={`text-xl ${
                  index === comparisons.length - 1
                    ? "font-medium text-[#c9a227]"
                    : "text-[#666666]"
                }`}
              >
                {comparison.price}
              </span>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          viewport={{ once: true }}
        >
          <p className="mb-8 text-xl text-[#888888]">
            Yes, I'm asking KREAM to give me this.
          </p>

          <a
            href="https://kream.co.kr/products/116509"
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-3 rounded-full border border-[#c9a227] bg-transparent px-10 py-5 text-lg font-medium text-[#c9a227] transition-all duration-300 hover:bg-[#c9a227] hover:text-[#0a0a0a]"
          >
            <span>View on KREAM</span>
            <svg
              className="h-5 w-5 transition-transform group-hover:translate-x-1"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M17 8l4 4m0 0l-4 4m4-4H3"
              />
            </svg>
          </a>
        </motion.div>

        <motion.p
          className="mt-20 text-sm text-[#444444]"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          viewport={{ once: true }}
        >
          Built for KREAM Event 2025 · Not affiliated with Rolex
        </motion.p>
      </div>
    </section>
  );
}

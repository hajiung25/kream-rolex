import { motion } from "framer-motion";

const details = [
  {
    title: "18ct White Gold",
    subtitle: "Case & Bracelet",
    description:
      "Crafted from a solid block of 18ct white gold, exclusively cast in Rolex's own foundry. The Oyster bracelet with folding Oysterclasp delivers both security and elegance.",
  },
  {
    title: "Arctic Night Blue",
    subtitle: "Dial",
    description:
      "The mesmerizing blue dial, known as 'Arctic Night', features a sunburst finish that captures and reflects light in ever-changing patterns. A true masterpiece of horological artistry.",
  },
  {
    title: "Chronograph",
    subtitle: "Complication",
    description:
      "The legendary Daytona chronograph, equipped with the Calibre 4130, offers precision timing with three sub-dials measuring hours, minutes, and small seconds.",
  },
];

export function RolexDetails() {
  return (
    <section className="relative w-full bg-[#0a0a0a] py-32">
      <div className="container mx-auto max-w-7xl px-4">
        <motion.div
          className="mb-20 text-center"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <p className="mb-4 text-sm tracking-[0.3em] text-[#c9a227] uppercase">
            Exceptional Details
          </p>
          <h2 className="text-4xl font-light tracking-tight text-white md:text-5xl lg:text-6xl">
            Crafted for Perfection
          </h2>
        </motion.div>

        <div className="space-y-32">
          {details.map((detail, index) => (
            <motion.div
              key={detail.title}
              className={`grid grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-24 ${
                index % 2 === 1 ? "lg:flex-row-reverse" : ""
              }`}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true, margin: "-100px" }}
            >
              <div
                className={`order-2 ${index % 2 === 1 ? "lg:order-1" : "lg:order-2"}`}
              >
                <p className="mb-2 text-sm tracking-widest text-[#666666] uppercase">
                  {detail.subtitle}
                </p>
                <h3 className="mb-6 text-3xl font-light tracking-tight text-white md:text-4xl">
                  {detail.title}
                </h3>
                <p className="text-lg leading-relaxed text-[#888888]">
                  {detail.description}
                </p>
              </div>

              <div
                className={`order-1 ${index % 2 === 1 ? "lg:order-2" : "lg:order-1"}`}
              >
                <div className="relative aspect-square overflow-hidden rounded-2xl border border-[#222222] bg-gradient-to-br from-[#151515] to-[#0a0a0a]">
                  <div className="absolute inset-0 bg-gradient-to-br from-[#1a365d]/10 to-transparent" />
                  <div className="flex h-full w-full items-center justify-center">
                    <span className="text-[#333333] text-sm tracking-widest">
                      DETAIL IMAGE {index + 1}
                    </span>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

const specs = [
  { label: "Reference", value: "116509" },
  { label: "Movement", value: "Perpetual, mechanical, self-winding" },
  { label: "Calibre", value: "4130, Manufacture Rolex" },
  { label: "Power Reserve", value: "Approximately 72 hours" },
  { label: "Case", value: "18ct White Gold" },
  { label: "Diameter", value: "40mm" },
  { label: "Water Resistance", value: "100 metres / 330 feet" },
  { label: "Dial", value: "Blue, Arctic Night" },
];

export function RolexSpecs() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  const rotate = useTransform(scrollYProgress, [0, 1], [0, 360]);
  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [0.8, 1, 0.8]);
  const opacity = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0, 1, 1, 0]);

  return (
    <section
      ref={containerRef}
      className="relative min-h-[200vh] w-full bg-[#0a0a0a]"
    >
      <div className="sticky top-0 flex min-h-screen items-center justify-center overflow-hidden">
        <div className="container mx-auto grid max-w-7xl grid-cols-1 gap-12 px-4 lg:grid-cols-2 lg:gap-24">
          <motion.div
            className="relative flex items-center justify-center"
            style={{ opacity }}
          >
            <motion.div
              className="relative h-[350px] w-[350px] md:h-[450px] md:w-[450px]"
              style={{ rotate, scale }}
            >
              <div className="absolute inset-0 rounded-full bg-gradient-to-br from-[#c9a227]/10 to-transparent blur-2xl" />
              <div className="flex h-full w-full items-center justify-center rounded-full border border-[#222222] bg-gradient-to-br from-[#151515] to-[#0a0a0a]">
                <span className="text-[#333333] text-sm tracking-widest">WATCH IMAGE</span>
              </div>
            </motion.div>
          </motion.div>

          <motion.div
            className="flex flex-col justify-center"
            style={{ opacity }}
          >
            <motion.p
              className="mb-4 text-sm tracking-[0.3em] text-[#c9a227] uppercase"
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              Technical Specifications
            </motion.p>

            <motion.h2
              className="mb-12 text-4xl font-light tracking-tight text-white md:text-5xl"
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              viewport={{ once: true }}
            >
              Precision Engineering
            </motion.h2>

            <div className="space-y-6">
              {specs.map((spec, index) => (
                <motion.div
                  key={spec.label}
                  className="flex items-center justify-between border-b border-[#222222] pb-4"
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.05 }}
                  viewport={{ once: true }}
                >
                  <span className="text-sm tracking-wider text-[#666666] uppercase">
                    {spec.label}
                  </span>
                  <span className="text-right text-white">{spec.value}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

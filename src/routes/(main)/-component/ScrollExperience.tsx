import { motion, useScroll, useTransform, useMotionValueEvent, useInView } from "framer-motion";
import { useRef, useState } from "react";
import { WatchScene } from "./WatchScene";

const sections = [
  {
    id: "intro",
    title: "Arctic Night",
    subtitle: "Rolex Daytona 116509",
    description: "A masterpiece of horological engineering, wrapped in 18ct white gold with a mesmerizing blue dial.",
    align: "center" as const,
  },
  {
    id: "dial",
    title: "The Blue Dial",
    subtitle: "Sunburst Finish",
    description: "The mesmerizing blue dial creates an ever-changing play of light and shadow. Three sub-dials provide chronograph functionality.",
    align: "left" as const,
  },
  {
    id: "bezel",
    title: "Tachymeter Bezel",
    subtitle: "400 km/h",
    description: "The engraved tachymetric scale on the monobloc Cerachrom bezel enables measurement of average speeds.",
    align: "right" as const,
  },
  {
    id: "crown",
    title: "Crown & Pushers",
    subtitle: "Triplock System",
    description: "The screw-down Triplock crown and chronograph pushers ensure precision control and 100m water resistance.",
    align: "left" as const,
  },
  {
    id: "case",
    title: "18ct White Gold",
    subtitle: "40mm Oyster",
    description: "Carved from a solid block of 18ct white gold. A paragon of robustness and elegance.",
    align: "right" as const,
  },
  {
    id: "back",
    title: "The Caseback",
    subtitle: "Hermetically Sealed",
    description: "Inside lies the legendary Calibre 4130, entirely developed and manufactured by Rolex.",
    align: "left" as const,
  },
  {
    id: "price",
    title: "₩74,250,000",
    subtitle: "Available on KREAM",
    description: "Yes, I'm asking KREAM to give me this.",
    align: "center" as const,
  },
];

export function ScrollExperience() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [watchState, setWatchState] = useState({
    rotationY: 0,
    rotationX: 0,
    rotationZ: 0,
    scale: 1.1,
    positionX: 0,
    positionY: 0,
    opacity: 1,
    autoRotate: true,
  });

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  const rotationY = useTransform(
    scrollYProgress,
    [0, 0.08, 0.2, 0.35, 0.5, 0.65, 0.8, 0.92, 1],
    [0, 0, Math.PI * 0.15, -Math.PI * 0.5, -Math.PI * 0.6, Math.PI, Math.PI * 1.2, Math.PI * 2, Math.PI * 2]
  );

  const rotationX = useTransform(
    scrollYProgress,
    [0, 0.08, 0.2, 0.35, 0.5, 0.65, 0.8, 0.92, 1],
    [0.3, 0, -0.2, 0.1, 0.3, 0.1, -0.15, 0.2, 0]
  );

  const rotationZ = useTransform(
    scrollYProgress,
    [0, 0.08, 0.2, 0.35, 0.5, 0.65, 0.8, 0.92, 1],
    [0.1, 0, -0.15, 0.2, -0.1, 0.15, -0.2, 0.1, 0]
  );

  const scale = useTransform(
    scrollYProgress,
    [0, 0.08, 0.2, 0.35, 0.5, 0.65, 0.8, 0.92, 1],
    [0.6, 1.2, 1.0, 1.3, 1.1, 1.25, 1.15, 1.3, 0.8]
  );

  const positionX = useTransform(
    scrollYProgress,
    [0, 0.08, 0.2, 0.35, 0.5, 0.65, 0.8, 0.92, 1],
    [0, 0, 1.5, -1.8, 1.6, -1.5, 1.8, 0, 0]
  );

  const positionY = useTransform(
    scrollYProgress,
    [0, 0.05, 0.08, 0.2, 0.35, 0.5, 0.65, 0.8, 0.92, 1],
    [3, 1, 0, -0.3, 0.2, -0.2, 0.3, -0.1, 0.5, 2]
  );

  const opacity = useTransform(
    scrollYProgress,
    [0, 0.03, 0.08, 0.9, 0.95, 1],
    [0, 0.5, 1, 1, 0.5, 0]
  );

  useMotionValueEvent(scrollYProgress, "change", () => {
    const progress = scrollYProgress.get();
    const isInHero = progress < 0.05;
    
    setWatchState({
      rotationY: rotationY.get(),
      rotationX: rotationX.get(),
      rotationZ: rotationZ.get(),
      scale: isInHero ? 1.1 : scale.get(),
      positionX: positionX.get(),
      positionY: positionY.get(),
      opacity: isInHero ? 1 : opacity.get(),
      autoRotate: isInHero,
    });
  });

  return (
    <div ref={containerRef} className="relative bg-[#0a0a0a]">
      <div className="fixed inset-0 z-0 flex items-center justify-center">
        <WatchScene
          rotationY={watchState.rotationY}
          rotationX={watchState.rotationX}
          rotationZ={watchState.rotationZ}
          scale={watchState.scale}
          positionX={watchState.positionX}
          positionY={watchState.positionY}
          opacity={watchState.opacity}
          autoRotate={watchState.autoRotate}
        />
      </div>

      <div className="relative z-10 pointer-events-none">
        {sections.map((section, index) => (
          <ScrollSection
            key={section.id}
            section={section}
            index={index}
            isFirst={index === 0}
            isLast={index === sections.length - 1}
          />
        ))}
      </div>
    </div>
  );
}

interface ScrollSectionProps {
  section: (typeof sections)[0];
  index: number;
  isFirst: boolean;
  isLast: boolean;
}

function ScrollSection({ section, isFirst, isLast }: ScrollSectionProps) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { amount: 0.4 });

  const getAlignmentClasses = () => {
    if (section.align === "center") {
      return "items-center text-center justify-center";
    }
    if (section.align === "left") {
      return "items-start text-left justify-center md:pl-[8%] lg:pl-[12%]";
    }
    return "items-end text-right justify-center md:pr-[8%] lg:pr-[12%]";
  };

  return (
    <motion.div
      ref={ref}
      className={`flex flex-col px-6 ${getAlignmentClasses()}`}
      style={{ 
        minHeight: isFirst ? "100vh" : isLast ? "120vh" : "180vh",
        paddingTop: isFirst ? "35vh" : "30vh",
        paddingBottom: isLast ? "20vh" : "30vh",
      }}
    >
      <motion.div 
        className="max-w-sm md:max-w-md pointer-events-auto"
        initial={{ opacity: 0, y: 100, filter: "blur(10px)" }}
        animate={{ 
          opacity: isInView ? 1 : 0, 
          y: isInView ? 0 : 100,
          filter: isInView ? "blur(0px)" : "blur(10px)"
        }}
        transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
      >
        <motion.div
          initial={{ scaleX: 0, opacity: 0 }}
          animate={{ scaleX: isInView ? 1 : 0, opacity: isInView ? 1 : 0 }}
          transition={{ duration: 1, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className={`h-px w-16 bg-gradient-to-r from-[#c9a227] to-transparent mb-8 origin-left ${
            section.align === "right" ? "ml-auto origin-right bg-gradient-to-l from-transparent to-[#c9a227]" : 
            section.align === "center" ? "mx-auto" : ""
          }`}
        />
        
        <motion.p 
          className="mb-4 text-[10px] tracking-[0.4em] text-[#c9a227] uppercase font-medium"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: isInView ? 0.9 : 0, y: isInView ? 0 : 30 }}
          transition={{ duration: 1, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
        >
          {section.subtitle}
        </motion.p>
        
        <motion.h2 
          className="mb-6 text-4xl font-extralight tracking-tight text-white md:text-5xl lg:text-6xl"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: isInView ? 1 : 0, y: isInView ? 0 : 40 }}
          transition={{ duration: 1, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
        >
          {section.title}
        </motion.h2>
        
        <motion.p 
          className="text-sm leading-[1.8] text-[#555555] md:text-base max-w-xs md:max-w-sm"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: isInView ? 0.8 : 0, y: isInView ? 0 : 40 }}
          transition={{ duration: 1, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
        >
          {section.description}
        </motion.p>

        {section.id === "price" && (
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: isInView ? 1 : 0, y: isInView ? 0 : 40 }}
            transition={{ duration: 1, delay: 0.6, ease: [0.16, 1, 0.3, 1] }}
          >
            <a
              href="https://kream.co.kr"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-12 inline-flex items-center gap-4 rounded-full border border-[#c9a227]/40 px-10 py-5 text-[#c9a227] transition-all duration-700 hover:bg-[#c9a227] hover:text-[#0a0a0a] hover:border-[#c9a227] hover:scale-105 group"
            >
              <span className="text-sm tracking-widest font-medium">View on KREAM</span>
              <svg
                className="h-4 w-4 transition-transform duration-500 group-hover:translate-x-2"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={1.5}
                  d="M17 8l4 4m0 0l-4 4m4-4H3"
                />
              </svg>
            </a>
          </motion.div>
        )}
      </motion.div>
    </motion.div>
  );
}

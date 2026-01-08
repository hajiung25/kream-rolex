import { motion, useScroll, useTransform, useMotionValueEvent, useInView } from "framer-motion";
import { useRef, useState, useEffect } from "react";
import { WatchScene } from "./WatchScene";
import { useTranslation } from "@/lib/i18n";

const sectionKeys = ["intro", "dial", "bezel", "crown", "case", "back", "price"] as const;
type SectionKey = (typeof sectionKeys)[number];

const sectionConfig: Record<SectionKey, { align: "left" | "right" | "center" }> = {
  intro: { align: "center" },
  dial: { align: "left" },
  bezel: { align: "right" },
  crown: { align: "left" },
  case: { align: "right" },
  back: { align: "left" },
  price: { align: "center" },
};

function useIsMobile() {
  const [isMobile, setIsMobile] = useState(false);
  
  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 768);
    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);
  
  return isMobile;
}

export function ScrollExperience() {
  const containerRef = useRef<HTMLDivElement>(null);
  const isMobile = useIsMobile();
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
    isMobile ? [0, 0, 0, 0, 0, 0, 0, 0, 0] : [0, 0, 1.5, -1.8, 1.6, -1.5, 1.8, 0, 0]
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
        {sectionKeys.map((key, index) => (
          <ScrollSection
            key={key}
            sectionKey={key}
            align={isMobile ? "center" : sectionConfig[key].align}
            isFirst={index === 0}
            isLast={index === sectionKeys.length - 1}
          />
        ))}
      </div>
    </div>
  );
}

interface ScrollSectionProps {
  sectionKey: SectionKey;
  align: "left" | "right" | "center";
  isFirst: boolean;
  isLast: boolean;
}

function ScrollSection({ sectionKey, align, isFirst, isLast }: ScrollSectionProps) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { amount: 0.4 });
  const { t } = useTranslation();
  const isMobile = useIsMobile();

  const section = t.sections[sectionKey];

  const getAlignmentClasses = () => {
    if (align === "center") {
      return "items-center text-center justify-center";
    }
    if (align === "left") {
      return "items-start text-left justify-center md:pl-[8%] lg:pl-[12%]";
    }
    return "items-end text-right justify-center md:pr-[8%] lg:pr-[12%]";
  };

  const getMinHeight = () => {
    if (isMobile) {
      return isFirst ? "100vh" : isLast ? "100vh" : "120vh";
    }
    return isFirst ? "100vh" : isLast ? "120vh" : "180vh";
  };

  return (
    <motion.div
      ref={ref}
      className={`flex flex-col px-6 ${getAlignmentClasses()}`}
      style={{ 
        minHeight: getMinHeight(),
        paddingTop: isFirst ? "35vh" : isMobile ? "20vh" : "30vh",
        paddingBottom: isLast ? "20vh" : isMobile ? "20vh" : "30vh",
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
            align === "right" ? "ml-auto origin-right bg-gradient-to-l from-transparent to-[#c9a227]" : 
            align === "center" ? "mx-auto" : ""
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

        {sectionKey === "price" && "cta" in section && (
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: isInView ? 1 : 0, y: isInView ? 0 : 40 }}
            transition={{ duration: 1, delay: 0.6, ease: [0.16, 1, 0.3, 1] }}
          >
            <a
              href="https://kream.co.kr"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-8 md:mt-12 inline-flex items-center justify-center gap-3 md:gap-4 rounded-full border border-[#c9a227]/40 px-8 py-4 md:px-10 md:py-5 text-[#c9a227] transition-all duration-700 hover:bg-[#c9a227] hover:text-[#0a0a0a] hover:border-[#c9a227] hover:scale-105 active:scale-95 group"
            >
              <span className="text-sm tracking-widest font-medium">{section.cta}</span>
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

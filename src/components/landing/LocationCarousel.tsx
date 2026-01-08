import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, MapPin, Phone } from "lucide-react";

const STORE_IMAGES = [
  "/store/store-1.jpg",
  "/store/store-2.jpg",
  "/store/store-3.jpg",
];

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

const LOCATIONS = [
  {
    id: 1,
    name: "천호점",
    address: "서울 강동구 천호대로 1006 1층 101호",
    phone: "010-2970-7765",
  },
  {
    id: 2,
    name: "서초점",
    address: "서울 서초구 효령로 304 3층 3011호",
    phone: "010-2100-7432",
  },
  {
    id: 3,
    name: "노원점",
    address: "서울 노원구 노해로 507 1층 1064호",
    phone: "010-5763-6256",
  },
  {
    id: 4,
    name: "의정부점",
    address: "경기 의정부시 시민로 80 9층 909-1호",
    phone: "010-3719-5544",
  },
  {
    id: 5,
    name: "부천점",
    address: "경기 부천시 원미구 부천로3번길 48 피노키오 상가 219호/220호",
    phone: "010-7548-7649",
  },
  {
    id: 6,
    name: "수원점",
    address: "경기 수원시 장안구 서부로 2139 2층 2032,2033,2034호",
    phone: "010-6478-8463",
  },
  {
    id: 7,
    name: "안산점",
    address: "경기 안산시 단원구 중앙대로 921 동서코아 1층 143호",
    phone: "010-3702-6637",
  },
];

export function LocationCarousel() {
  const [activeIndex, setActiveIndex] = useState(3); // Start in the middle (Seocho)
  const isMobile = useIsMobile();

  // Responsive values
  const cardWidth = isMobile ? 280 : 600;
  const cardHeight = isMobile ? 200 : 400;
  const horizontalSpacing = isMobile ? 200 : 420;

  // Auto-play effect
  useEffect(() => {
    const interval = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % LOCATIONS.length);
    }, 3000); // 3 seconds interval

    return () => clearInterval(interval);
  }, []);

  const nextSlide = () => {
    setActiveIndex((prev) => (prev + 1) % LOCATIONS.length);
  };

  const prevSlide = () => {
    setActiveIndex((prev) => (prev - 1 + LOCATIONS.length) % LOCATIONS.length);
  };

  const handleCardClick = (index: number) => {
    setActiveIndex(index);
  };

  return (
    <div
      className="relative w-full mx-auto flex items-center justify-center perspective-1000"
      style={{ height: isMobile ? 320 : 600 }}
    >
      {/* Navigation Buttons */}
      <button
        onClick={prevSlide}
        className="absolute left-2 sm:left-4 z-50 p-2 sm:p-3 rounded-full bg-white/10 backdrop-blur-md text-white hover:bg-white/20 transition-all"
      >
        <ChevronLeft className="w-6 h-6 sm:w-8 sm:h-8" />
      </button>
      <button
        onClick={nextSlide}
        className="absolute right-2 sm:right-4 z-50 p-2 sm:p-3 rounded-full bg-white/10 backdrop-blur-md text-white hover:bg-white/20 transition-all"
      >
        <ChevronRight className="w-6 h-6 sm:w-8 sm:h-8" />
      </button>

      {/* Carousel Container */}
      <div className="relative w-full h-full flex items-center justify-center overflow-hidden">
        <AnimatePresence initial={false}>
          {LOCATIONS.map((location, index) => {
            // Calculate distance from active index with wrapping
            const length = LOCATIONS.length;
            let offset = (index - activeIndex + length) % length;

            // Center the wrapping: if offset is more than half the length, move it to the negative side
            if (offset > length / 2) {
              offset -= length;
            }

            const isActive = index === activeIndex;

            // 3D Transform Logic
            // Center (0): Scale 1, RotateY 0, Z 0
            // Left (-1): Scale 0.8, RotateY 45deg, X -300px
            // Right (+1): Scale 0.8, RotateY -45deg, X 300px

            return (
              <motion.div
                key={location.id}
                className="absolute rounded-2xl overflow-hidden shadow-2xl cursor-pointer bg-brand-black border border-white/10"
                style={{
                  width: cardWidth,
                  height: cardHeight,
                  transformStyle: "preserve-3d",
                }}
                initial={false}
                animate={{
                  x: offset * horizontalSpacing,
                  scale: 1 - Math.abs(offset) * 0.1,
                  rotateY: offset * (isMobile ? -10 : -15),
                  z: Math.abs(offset) * -100,
                  opacity:
                    Math.abs(offset) > (isMobile ? 1 : 2)
                      ? 0
                      : 1 - Math.abs(offset) * 0.15,
                  zIndex: 100 - Math.abs(offset),
                }}
                transition={{
                  duration: 0.5,
                  ease: "easeOut",
                }}
                onClick={() => handleCardClick(index)}
              >
                {/* Card Content */}
                <div className="relative h-full w-full group">
                  {/* Background Image */}
                  <img
                    src={STORE_IMAGES[index % STORE_IMAGES.length]}
                    alt={location.name}
                    className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />

                  {/* Overlay */}
                  <div
                    className={`absolute inset-0 bg-gradient-to-t from-brand-black via-brand-black/50 to-transparent ${isActive ? "opacity-80" : "opacity-90"}`}
                  />

                  {/* Text Content */}
                  <div className="absolute bottom-0 left-0 right-0 p-3 sm:p-6 text-white transform transition-transform duration-300">
                    <h3
                      className={`font-sans font-bold mb-1 sm:mb-2 ${isActive ? "text-lg sm:text-3xl text-white" : "text-base sm:text-2xl text-gray-300"}`}
                    >
                      {location.name}
                    </h3>

                    <div
                      className={`space-y-1 sm:space-y-2 transition-all duration-300 ${isActive ? "opacity-100 max-h-40" : "opacity-0 max-h-0 overflow-hidden"}`}
                    >
                      <div className="flex items-center gap-1 sm:gap-2 text-xs sm:text-sm text-gray-300">
                        <MapPin className="w-3 h-3 sm:w-4 sm:h-4 text-secondary flex-shrink-0" />
                        <span className="truncate">{location.address}</span>
                      </div>
                      <div className="flex items-center gap-1 sm:gap-2 text-xs sm:text-sm text-gray-300">
                        <Phone className="w-3 h-3 sm:w-4 sm:h-4 text-secondary flex-shrink-0" />
                        <span>{location.phone}</span>
                      </div>
                    </div>
                  </div>

                  {/* Active Indicator */}
                  {isActive && (
                    <div className="absolute top-2 right-2 sm:top-4 sm:right-4 px-2 py-0.5 sm:px-3 sm:py-1 rounded-full bg-primary/20 border border-primary text-primary text-[10px] sm:text-xs font-bold backdrop-blur-sm">
                      선택됨
                    </div>
                  )}
                </div>
              </motion.div>
            );
          })}
        </AnimatePresence>
      </div>
    </div>
  );
}

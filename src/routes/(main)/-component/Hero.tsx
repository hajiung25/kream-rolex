import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { ThreeHero } from "@/components/landing/ThreeHero";

export function Hero() {
  return (
    <section className="relative min-h-screen w-full overflow-hidden bg-background text-foreground">
      {/* 3D Background */}
      <ThreeHero />

      {/* Background Gradient Overlay for Readability - White Fade */}
      <div className="absolute inset-0 bg-gradient-to-b md:bg-gradient-to-r from-background/95 via-background/70 to-background/30 md:from-background/90 md:via-background/50 md:to-transparent pointer-events-none" />

      <div className="relative z-10 flex min-h-screen items-center px-4 py-20 md:py-0 pointer-events-none">
        <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div
            className="max-w-3xl text-center md:text-left pointer-events-auto"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <span className="mb-4 inline-block rounded-full border border-primary/30 bg-primary/10 px-3 py-1 text-xs sm:px-4 sm:py-1.5 sm:text-sm font-bold text-primary backdrop-blur-sm">
              최저가 휴대폰 성지 🔥
            </span>
            <h1 className="mb-4 sm:mb-6 font-sans text-3xl sm:text-5xl font-extrabold leading-tight tracking-tight md:text-7xl lg:text-8xl">
              <span className="block text-foreground">당신의 완벽한</span>
              <span className="block text-foreground">휴대폰을</span>
              <span className="block text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary pb-2">
                만나보세요
              </span>
            </h1>
            <p className="mb-8 sm:mb-10 max-w-xl mx-auto md:mx-0 text-base sm:text-lg text-muted-foreground md:text-xl font-medium leading-relaxed">
              더 이상 고민하지 마세요. 당신의 취향과 조건에 딱 맞는 운명 같은 휴대폰, 지금
              바로 매칭해드립니다.
            </p>

            <div className="flex flex-col items-center md:items-start gap-3 sm:gap-4 sm:flex-row">
              <button className="group relative w-full sm:w-auto inline-flex items-center justify-center overflow-hidden rounded-full bg-gradient-to-r from-primary to-secondary px-6 py-4 sm:px-10 sm:py-5 font-bold text-primary-foreground shadow-lg transition-all duration-300 hover:scale-105 hover:shadow-primary/50">
                <span className="mr-2 text-base sm:text-lg">우리 동네 매장 찾기</span>
                <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
              </button>
              <button className="w-full sm:w-auto inline-flex items-center justify-center rounded-full border-2 border-foreground/10 px-6 py-4 sm:px-10 sm:py-5 font-bold text-foreground transition-all hover:bg-foreground/5 hover:border-foreground/30 backdrop-blur-sm">
                매장 위치 보기
              </button>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

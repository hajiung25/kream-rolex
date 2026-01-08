import { LocationCarousel } from "@/components/landing/LocationCarousel";

export function Location() {
  return (
    <section className="bg-background py-12 sm:py-16 md:py-24 text-foreground overflow-hidden">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-8 sm:mb-12 md:mb-16">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-sans font-extrabold mb-3 sm:mb-4">
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">
              매장 위치
            </span>
          </h2>
          <p className="text-base sm:text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto px-4">
            전국 7개 지점에서 당신만의 완벽한 휴대폰을 만나보세요.
            <br className="hidden sm:block" />
            <span className="sm:hidden"> </span>
            가까운 매장을 찾아 방문 예약하세요.
          </p>
        </div>

        {/* 3D Carousel */}
        <LocationCarousel />
      </div>
    </section>
  );
}

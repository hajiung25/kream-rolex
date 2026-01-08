export function Trust() {
  return (
    <section className="bg-muted py-12 sm:py-16 md:py-24 text-foreground relative overflow-hidden border-t border-border">
      {/* Decorative Background */}
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-primary/20 to-transparent" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-12 lg:gap-16 items-center">
          <div className="text-center lg:text-left">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-sans font-bold mb-4 sm:mb-6 leading-tight">
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">
                10,000+
              </span>{" "}
              명의 선택
              <br />
              프리미엄 매장
            </h2>
            <p className="text-muted-foreground mb-6 sm:mb-8 text-base sm:text-lg leading-relaxed max-w-lg mx-auto lg:mx-0">
              "휴대폰 파크에서 구매한 것은 단순한 기기가 아니었습니다. 친절한 상담과
              완벽한 사후 관리 덕분에 가족 모두가 단골이 되었습니다."
            </p>

            <div className="flex items-center justify-center lg:justify-start gap-3 sm:gap-4">
              <div className="flex -space-x-3 sm:-space-x-4">
                {[1, 2, 3, 4].map((i) => (
                  <div
                    key={i}
                    className="h-10 w-10 sm:h-12 sm:w-12 rounded-full border-2 border-background bg-muted overflow-hidden shadow-sm"
                  >
                    <img
                      src={`https://i.pravatar.cc/100?img=${i + 10}`}
                      alt="고객"
                      className="h-full w-full object-cover"
                    />
                  </div>
                ))}
              </div>
              <div className="text-xs sm:text-sm text-muted-foreground">
                <span className="text-foreground font-bold">4.9/5.0</span> 고객 만족도
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3 sm:gap-4 md:gap-6">
            <div className="bg-background p-4 sm:p-5 md:p-6 rounded-xl sm:rounded-2xl border border-border text-center hover:border-primary/30 hover:shadow-lg transition-all">
              <div className="text-2xl sm:text-3xl font-bold text-primary mb-1 sm:mb-2">98%</div>
              <div className="text-xs sm:text-sm text-muted-foreground">재방문율</div>
            </div>
            <div className="bg-background p-4 sm:p-5 md:p-6 rounded-xl sm:rounded-2xl border border-border text-center hover:border-primary/30 hover:shadow-lg transition-all">
              <div className="text-2xl sm:text-3xl font-bold text-primary mb-1 sm:mb-2">15분</div>
              <div className="text-xs sm:text-sm text-muted-foreground">평균 개통 시간</div>
            </div>
            <div className="bg-background p-4 sm:p-5 md:p-6 rounded-xl sm:rounded-2xl border border-border text-center hover:border-primary/30 hover:shadow-lg transition-all">
              <div className="text-2xl sm:text-3xl font-bold text-primary mb-1 sm:mb-2">365일</div>
              <div className="text-xs sm:text-sm text-muted-foreground">연중무휴 상담</div>
            </div>
            <div className="bg-background p-4 sm:p-5 md:p-6 rounded-xl sm:rounded-2xl border border-border text-center hover:border-primary/30 hover:shadow-lg transition-all">
              <div className="text-2xl sm:text-3xl font-bold text-primary mb-1 sm:mb-2">0원</div>
              <div className="text-xs sm:text-sm text-muted-foreground">필름/케이스 평생무료</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

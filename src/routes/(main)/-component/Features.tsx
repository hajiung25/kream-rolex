import { ShieldCheck, Smartphone, Zap, Headphones } from "lucide-react";

const features = [
  {
    icon: ShieldCheck,
    title: "최저가 보장제",
    description:
      "전국 어디서나 비교해도 자신 있는 가격. 투명한 가격 정책으로 신뢰를 드립니다.",
  },
  {
    icon: Smartphone,
    title: "완벽한 데이터 이관",
    description: "소중한 추억과 연락처, 앱까지. 전문가가 안전하고 완벽하게 옮겨드립니다.",
  },
  {
    icon: Zap,
    title: "즉시 개통 서비스",
    description:
      "복잡한 절차 없이 방문 즉시 개통. 기다림 없는 쾌적한 서비스를 경험하세요.",
  },
  {
    icon: Headphones,
    title: "평생 케어 서비스",
    description:
      "구매 후에도 계속되는 혜택. 필름 교체, 케이스 증정 등 평생 무료 케어를 약속합니다.",
  },
];

export function Features() {
  return (
    <section className="bg-background py-12 sm:py-16 md:py-24 text-foreground">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-8 sm:mb-12 md:mb-16">
          <h2 className="text-2xl sm:text-3xl font-sans font-bold text-primary mb-3 sm:mb-4">
            왜 휴대폰 파크인가요?
          </h2>
          <p className="text-sm sm:text-base text-muted-foreground max-w-2xl mx-auto px-4">
            단순한 판매점이 아닙니다. 고객님의 모바일 라이프를 책임지는 파트너입니다.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:gap-6 md:gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((feature, index) => (
            <div
              key={index}
              className="group relative rounded-xl sm:rounded-2xl border border-border bg-muted p-5 sm:p-6 md:p-8 transition-all duration-300 hover:-translate-y-2 hover:border-primary/50 hover:bg-background hover:shadow-xl hover:shadow-primary/10"
            >
              <div className="mb-4 sm:mb-6 inline-flex h-10 w-10 sm:h-12 sm:w-12 items-center justify-center rounded-lg sm:rounded-xl bg-primary/10 text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                <feature.icon className="h-5 w-5 sm:h-6 sm:w-6" />
              </div>
              <h3 className="mb-2 sm:mb-3 text-lg sm:text-xl font-bold text-foreground">{feature.title}</h3>
              <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

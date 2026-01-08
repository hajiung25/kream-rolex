import { Button } from "@/components/ui/button";
import { Home, RotateCcw } from "lucide-react";
import { type ReactNode } from "react";

interface ErrorBoundaryProps {
  error: Error;
  reset: () => void;
  /**
   * 에러 코드 또는 짧은 제목 (큰 숫자로 표시)
   * - 예: "404", "500", "오류"
   */
  code?: string;
  /**
   * 에러 설명 메시지
   */
  description?: string;
  /**
   * 홈으로 돌아가기 버튼 표시 여부
   */
  showHomeButton?: boolean;
  /**
   * 추가 액션 버튼
   */
  actions?: ReactNode;
  /**
   * 애니메이션 적용 여부 (bounce)
   */
  animate?: boolean;
}

/**
 * 심플하고 깔끔한 에러 바운더리 컴포넌트
 *
 * @example
 * // 기본 사용
 * <ErrorBoundary error={error} reset={reset} />
 *
 * @example
 * // 404 에러
 * <ErrorBoundary
 *   error={error}
 *   reset={reset}
 *   code="404"
 *   description="페이지를 찾을 수 없습니다"
 *   showHomeButton
 * />
 *
 * @example
 * // 500 에러
 * <ErrorBoundary
 *   error={error}
 *   reset={reset}
 *   code="500"
 *   description="서버 오류가 발생했습니다"
 *   animate
 * />
 *
 * @example
 * // 커스텀 액션
 * <ErrorBoundary
 *   error={error}
 *   reset={reset}
 *   code="오류"
 *   description="데이터를 불러올 수 없습니다"
 *   actions={<Button variant="outline">목록으로</Button>}
 * />
 */
export function ErrorBoundary({
  error,
  reset,
  code = "500",
  description = "일시적인 오류가 발생했습니다",
  showHomeButton = false,
  actions,
  animate = true,
}: ErrorBoundaryProps) {
  // 개발 환경에서만 에러 메시지 표시
  const isDev = import.meta.env.DEV;

  return (
    <div className="flex items-center min-h-screen px-4 py-12 sm:px-6 md:px-8 lg:px-12 xl:px-16">
      <div className="w-full space-y-6 text-center">
        <div className="space-y-3">
          <h1
            className={`text-4xl font-bold tracking-tighter sm:text-5xl md:text-6xl ${
              animate ? "animate-bounce" : ""
            }`}
          >
            {code}
          </h1>
          <p className="text-muted-foreground text-base sm:text-lg">{description}</p>
          {isDev && error.message && (
            <p className="text-xs font-mono text-muted-foreground/70 mt-4 max-w-2xl mx-auto p-3 bg-muted/50 rounded-lg break-all">
              {error.message}
            </p>
          )}
        </div>

        <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
          <Button onClick={reset} variant="default" size="lg" className="gap-2">
            <RotateCcw className="w-4 h-4" />
            다시 시도
          </Button>

          {showHomeButton && (
            <Button
              onClick={() => (window.location.href = "/")}
              variant="outline"
              size="lg"
              className="gap-2"
            >
              <Home className="w-4 h-4" />
              홈으로
            </Button>
          )}

          {actions}
        </div>
      </div>
    </div>
  );
}

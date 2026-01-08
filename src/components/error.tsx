import type { ErrorComponentProps } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";

export default function ErrorComponent({ error, reset }: ErrorComponentProps) {
  console.error("Error caught by ErrorComponent:", error);
  if (error instanceof Error && error.stack) {
    console.error("Error stack:", error.stack);
  }

  const errorMessage = error instanceof Error ? error.message : "알 수 없는 오류가 발생했습니다.";
  const statusMatch = errorMessage.match(/^(\d{3}):/);
  const statusCode = statusMatch ? statusMatch[1] : "500";

  return (
    <div className="flex items-center min-h-screen px-4 py-12 sm:px-6 md:px-8 lg:px-12 xl:px-16">
      <div className="w-full space-y-6 text-center">
        <div className="space-y-3">
          <h1 className="text-4xl font-bold tracking-tighter sm:text-5xl">
            {statusCode}
          </h1>
          <p className="text-muted-foreground">
            {statusCode === "404"
              ? "요청하신 페이지를 찾을 수 없습니다."
              : statusCode === "422"
              ? "잘못된 요청입니다."
              : "일시적인 오류가 발생했습니다."}
          </p>
          {error instanceof Error && (
            <p className="text-sm text-muted-foreground/80">{errorMessage}</p>
          )}
        </div>
        <div className="flex gap-4 justify-center">
          <Button onClick={() => window.history.back()} variant="outline">
            이전 페이지로
          </Button>
          {reset && (
            <Button onClick={reset}>
              다시 시도
            </Button>
          )}
        </div>
      </div>
    </div>
  );
}

import React from "react";
import {
  getRouterErrorMessage,
  getErrorType,
  logRouterError,
} from "@/lib/utils/error-handler";
import { Button } from "../ui/button";

interface RouterErrorBoundaryProps {
  error: unknown;
  reset?: () => void;
  context?: string;
}

export function RouterErrorBoundary({ error, reset, context }: RouterErrorBoundaryProps) {
  React.useEffect(() => {
    logRouterError(error, context);
  }, [error, context]);

  const errorMessage = getRouterErrorMessage(error);
  const errorType = getErrorType(error);

  const getErrorCode = () => {
    switch (errorType) {
      case "validation":
        return "400";
      case "auth":
        return "401";
      case "notFound":
        return "404";
      case "network":
        return "503";
      case "server":
        return "500";
      default:
        return "500";
    }
  };

  const getErrorTitle = () => {
    switch (errorType) {
      case "validation":
        return "잘못된 요청";
      case "auth":
        return "인증 필요";
      case "notFound":
        return "페이지를 찾을 수 없습니다";
      case "network":
        return "서비스 연결 오류";
      case "server":
        return "서버 오류";
      default:
        return "오류 발생";
    }
  };

  return (
    <div className="flex items-center h-full px-6 py-16 sm:px-8 md:px-12 lg:px-20">
      <div className="w-full space-y-8 text-center">
        <div className="space-y-4">
          <h1 className="text-5xl font-bold tracking-tighter sm:text-6xl lg:text-7xl animate-bounce">
            {getErrorCode()}
          </h1>
          <h2 className="text-2xl font-semibold text-foreground  sm:text-3xl">
            {getErrorTitle()}
          </h2>
          <p className="text-muted-foreground max-w-lg mx-auto text-lg">{errorMessage}</p>
        </div>

        <div className="flex flex-wrap gap-4 justify-center pt-4">
          {errorType !== "validation" && errorType !== "auth" && reset && (
            <Button onClick={reset} size="lg" className="font-bold" variant={"outline"}>
              다시 시도
            </Button>
          )}

          {errorType === "auth" && (
            <Button
              onClick={() => (window.location.href = "/signin")}
              size="lg"
              className="font-bold"
            >
              로그인하기
            </Button>
          )}

          <Button
            onClick={() => window.history.back()}
            size="lg"
            className="font-bold"
            variant={"outline"}
          >
            이전 페이지로
          </Button>

          <Button
            onClick={() => (window.location.href = "/")}
            variant={"outline"}
            size="lg"
            className="font-bold"
          >
            홈으로
          </Button>
        </div>
      </div>
    </div>
  );
}

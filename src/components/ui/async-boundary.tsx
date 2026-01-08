import React, { Suspense } from "react";
import { Card, CardContent } from "@/components/ui/card";
import Spinner from "@/components/ui/spinner";
import { RouterErrorBoundary } from "@/components/error/router-error-boundary";

interface ErrorBoundaryState {
  hasError: boolean;
  error?: Error | undefined;
}

interface ErrorBoundaryProps {
  children: React.ReactNode;
  fallback?: React.ReactNode | ((error: Error, retry: () => void) => React.ReactNode);
  onError?: ((error: Error, errorInfo: React.ErrorInfo) => void) | undefined;
}

class ErrorBoundary extends React.Component<ErrorBoundaryProps, ErrorBoundaryState> {
  constructor(props: ErrorBoundaryProps) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return { hasError: true, error };
  }

  override componentDidCatch(error: Error, errorInfo: React.ErrorInfo) {
    console.error("ErrorBoundary caught an error:", error, errorInfo);
    this.props.onError?.(error, errorInfo);
  }

  retry = () => {
    this.setState({ hasError: false });
  };

  override render() {
    if (this.state.hasError) {
      if (this.props.fallback) {
        if (typeof this.props.fallback === "function") {
          return this.props.fallback(this.state.error!, this.retry);
        }
        return this.props.fallback;
      }

      // 개선된 에러 컴포넌트 사용
      return (
        <RouterErrorBoundary
          error={this.state.error}
          reset={this.retry}
          context="데이터 로드"
        />
      );
    }

    return this.props.children;
  }
}

interface AsyncBoundaryProps {
  children: React.ReactNode;
  loadingFallback?: React.ReactNode;
  errorFallback?:
    | React.ReactNode
    | ((error: Error, retry: () => void) => React.ReactNode);
  onError?: ((error: Error, errorInfo: React.ErrorInfo) => void) | undefined;
}

const defaultLoadingFallback = (
  <Card className="h-full">
    <CardContent className="flex flex-col items-center justify-center h-full py-12">
      <div className="flex flex-col items-center gap-4">
        <Spinner className="w-8 h-8" />
        <div className="text-muted-foreground">데이터를 불러오는 중...</div>
      </div>
    </CardContent>
  </Card>
);

export function AsyncBoundary({
  children,
  loadingFallback = defaultLoadingFallback,
  errorFallback,
  onError,
}: AsyncBoundaryProps) {
  return (
    <ErrorBoundary fallback={errorFallback} onError={onError}>
      <Suspense fallback={loadingFallback}>{children}</Suspense>
    </ErrorBoundary>
  );
}

export { ErrorBoundary };

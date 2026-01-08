import { ZodError } from "zod";

/**
 * TanStack Router 에러에서 사용자 친화적인 메시지 추출
 */
export function getRouterErrorMessage(error: unknown): string {
  // PathParamError의 경우 cause 프로퍼티에 실제 ZodError가 있음
  if (error && typeof error === 'object' && 'cause' in error) {
    const cause = (error as any).cause;
    if (cause instanceof ZodError) {
      return cause.issues[0]?.message || "잘못된 파라미터입니다.";
    }
  }
  
  // 직접적인 ZodError 처리
  if (error instanceof ZodError) {
    return error.issues[0]?.message || "입력값이 올바르지 않습니다.";
  }
  
  // 일반 Error 객체
  if (error instanceof Error) {
    return error.message;
  }
  
  // 기본 메시지
  return "알 수 없는 오류가 발생했습니다.";
}

/**
 * 파라미터 검증 에러인지 확인
 */
export function isValidationError(error: unknown): boolean {
  // PathParamError에 래핑된 ZodError 확인
  if (error && typeof error === 'object' && 'cause' in error) {
    const cause = (error as any).cause;
    if (cause instanceof ZodError) {
      return true;
    }
  }
  
  // 직접적인 ZodError 확인
  return error instanceof ZodError;
}

/**
 * HTTP 에러 상태 코드 추출
 */
export function getHttpStatusCode(error: unknown): number | null {
  if (error && typeof error === 'object') {
    // HttpResponse 객체에서 status 추출
    if ('status' in error && typeof error.status === 'number') {
      return error.status;
    }
    // Error 메시지에서 status 코드 파싱 (예: "401: Unauthorized")
    if (error instanceof Error) {
      const match = error.message.match(/^(\d{3}):/);
      if (match) {
        return parseInt(match[1], 10);
      }
    }
  }
  return null;
}

/**
 * 에러 타입별 처리 전략 결정
 */
export function getErrorType(error: unknown): 'validation' | 'network' | 'auth' | 'notFound' | 'server' | 'general' {
  if (isValidationError(error)) {
    return 'validation';
  }

  const statusCode = getHttpStatusCode(error);
  if (statusCode) {
    if (statusCode === 401 || statusCode === 403) return 'auth';
    if (statusCode === 404) return 'notFound';
    if (statusCode >= 500) return 'server';
  }

  if (error instanceof Error) {
    // 네트워크 관련 에러 키워드 확인
    const networkKeywords = ['fetch', 'network', 'connection', 'timeout', 'NETWORK_ERROR'];
    const message = error.message.toLowerCase();

    if (networkKeywords.some(keyword => message.includes(keyword.toLowerCase()))) {
      return 'network';
    }
  }

  return 'general';
}

/**
 * 에러 로깅 유틸리티
 */
export function logRouterError(error: unknown, context?: string) {
  const errorType = getErrorType(error);
  const message = getRouterErrorMessage(error);
  
  console.group(`🚨 Router Error ${context ? `(${context})` : ''}`);
  console.error('Type:', errorType);
  console.error('Message:', message);
  console.error('Original Error:', error);
  console.groupEnd();
}
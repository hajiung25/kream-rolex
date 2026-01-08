import { createServerFn } from "@tanstack/react-start";
import { UAParser } from "ua-parser-js";
import type { IResult } from "ua-parser-js";

/**
 * SSR에서 User-Agent 가져오기
 */
const getUserAgentServerFn = createServerFn({ method: "GET" }).handler(async () => {
  const { getRequest } = await import("@tanstack/react-start/server");
  const request = getRequest();
  return request.headers.get("user-agent") || "";
});

/**
 * SSR에서 Client Hints로 viewport width 가져오기
 */
const getViewportWidthServerFn = createServerFn({ method: "GET" }).handler(async () => {
  const { getRequest } = await import("@tanstack/react-start/server");
  const request = getRequest();

  // Client Hints 헤더들 확인
  const viewportWidth = request.headers.get("sec-ch-viewport-width");
  const width = request.headers.get("sec-ch-width");

  if (viewportWidth) {
    return parseInt(viewportWidth, 10);
  }
  if (width) {
    return parseInt(width, 10);
  }

  return null;
});

/**
 * User-Agent 파싱 결과 타입
 */
export interface DeviceInfo {
  /** 디바이스 타입: mobile, tablet, desktop, undefined */
  deviceType: string | undefined;
  /** OS 정보 */
  os: IResult["os"];
  /** 브라우저 정보 */
  browser: IResult["browser"];
  /** 디바이스 벤더/모델 */
  device: IResult["device"];
  /** 원본 User-Agent 문자열 */
  ua: string;
  /** viewport width (Client Hints 또는 CSR에서 가져온 값, SSR에서는 null일 수 있음) */
  viewportWidth: number | null;
}

/**
 * User-Agent 파싱
 */
function parseUserAgent(
  userAgent: string,
  viewportWidth: number | null = null
): DeviceInfo {
  const parser = new UAParser(userAgent);
  const result = parser.getResult();

  return {
    deviceType: result.device.type,
    os: result.os,
    browser: result.browser,
    device: result.device,
    ua: userAgent,
    viewportWidth,
  };
}

/**
 * 디바이스 정보 가져오기 (SSR + CSR 지원)
 */
export async function getDeviceInfo(): Promise<DeviceInfo> {
  if (typeof window === "undefined") {
    // SSR 환경: User-Agent 헤더에서 파싱 + Client Hints로 viewport width 가져오기
    const userAgent = await getUserAgentServerFn();
    const viewportWidth = await getViewportWidthServerFn();
    return parseUserAgent(userAgent, viewportWidth);
  }

  // CSR 환경: navigator.userAgent 사용 + window.innerWidth
  const userAgent = window.navigator.userAgent;
  const viewportWidth = window.innerWidth;
  return parseUserAgent(userAgent, viewportWidth);
}

/**
 * 데스크탑 뷰 여부 판단 헬퍼
 *
 * 판단 우선순위:
 * 1. viewportWidth가 있으면 화면 너비로 판단 (1024px = Tailwind lg breakpoint)
 * 2. viewportWidth가 없으면 디바이스 타입으로 폴백
 *
 * ua-parser-js의 device.type 규칙:
 * - undefined: 데스크탑 (일반 브라우저)
 * - "mobile": 스마트폰
 * - "tablet": 태블릿
 * - "wearable", "embedded", 등: 기타 디바이스
 */
export function isDesktop(deviceInfo: DeviceInfo): boolean {
  // viewportWidth가 있으면 화면 너비로 판단
  if (deviceInfo.viewportWidth !== null) {
    return deviceInfo.viewportWidth >= 1024; // Tailwind lg breakpoint
  }

  // viewportWidth가 없으면 디바이스 타입으로 폴백
  return deviceInfo.deviceType === undefined;
}

/**
 * 모바일 디바이스 여부 판단 헬퍼
 */
export function isMobile(deviceInfo: DeviceInfo): boolean {
  if (deviceInfo.viewportWidth !== null) {
    return deviceInfo.viewportWidth < 690; // Tailwind md breakpoint
  }
  return deviceInfo.deviceType === "mobile";
}

/**
 * 태블릿 디바이스 여부 판단 헬퍼
 */
export function isTablet(deviceInfo: DeviceInfo): boolean {
  return deviceInfo.deviceType === "tablet";
}

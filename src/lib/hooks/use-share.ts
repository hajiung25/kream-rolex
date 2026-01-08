import { useState } from "react";
import { useRouter, useLocation } from "@tanstack/react-router";
import { toast } from "sonner";

interface ShareOptions {
  title?: string;
  text?: string;
  url?: string;
}

export const useShare = () => {
  const [isSharing, setIsSharing] = useState(false);
  const router = useRouter();
  const location = useLocation();

  /**
   * 현재 페이지의 완전한 URL을 생성
   */
  const getCurrentUrl = () => {
    const currentLocation = router.buildLocation({
      to: location.pathname,
      search: location.search,
    });
    return `${import.meta.env.VITE_BASE_FRONT_ORIGIN}${currentLocation.href}`;
  };

  /**
   * URL 공유 또는 클립보드 복사
   */
  const share = async (options?: ShareOptions) => {
    const urlToShare = options?.url || getCurrentUrl();
    const title = options?.title || document.title;
    const text = options?.text;

    setIsSharing(true);

    try {
      // Web Share API 지원 확인 (모바일에서 주로 지원)
      if (navigator.share) {
        await navigator.share({
          title: title || "",
          text: text || "",
          url: urlToShare,
        });
        toast.success("공유되었습니다");
      } else {
        // 클립보드 API 사용 (데스크톱 브라우저)
        await navigator.clipboard.writeText(urlToShare);
        toast.success("링크가 클립보드에 복사되었습니다");
      }
    } catch (error: any) {
      // 사용자가 공유를 취소한 경우는 에러로 처리하지 않음
      if (error?.name === "AbortError") {
        return;
      }

      console.error("공유 실패:", error);
      toast.error("링크를 공유할 수 없습니다");
    } finally {
      setIsSharing(false);
    }
  };

  /**
   * 텍스트를 클립보드에 복사
   */
  const copyToClipboard = async (text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      toast.success("클립보드에 복사되었습니다");
      return true;
    } catch (error) {
      console.error("클립보드 복사 실패:", error);
      toast.error("클립보드에 복사할 수 없습니다");
      return false;
    }
  };

  return {
    share,
    copyToClipboard,
    isSharing,
    getCurrentUrl,
  };
};

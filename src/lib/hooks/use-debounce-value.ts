import { useEffect, useState } from "react";

/**
 * 값을 디바운스하는 훅
 * @param value 디바운스할 값
 * @param delay 디바운스 지연 시간 (ms)
 * @returns [디바운스된 값, 즉시 값 업데이트 함수]
 */
export function useDebounceValue<T>(value: T, delay: number = 500): [T, (value: T) => void] {
  const [debouncedValue, setDebouncedValue] = useState<T>(value);

  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedValue(value);
    }, delay);

    return () => {
      clearTimeout(handler);
    };
  }, [value, delay]);

  // 즉시 업데이트 함수 (필요시 사용)
  const setImmediateValue = (newValue: T) => {
    setDebouncedValue(newValue);
  };

  return [debouncedValue, setImmediateValue];
}

import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export type ValueOf<T> = T[keyof T];

// 매장 ID로 조직 ID 찾기 유틸 함수
export const findOrganizationByStoreId = (
  services: any,
  storeId: string
): { organizationId: string; organization: any } | null => {
  if (!services?.org?.organizations) {
    return null;
  }

  const targetOrg = services.org.organizations.find((org: any) =>
    org.stores?.some((store: any) => store.id === storeId)
  );

  if (!targetOrg) {
    return null;
  }

  return {
    organizationId: targetOrg.id,
    organization: targetOrg,
  };
};

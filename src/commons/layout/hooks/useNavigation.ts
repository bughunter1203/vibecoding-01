"use client";

import { usePathname, useRouter } from "next/navigation";
import { PATHS } from "@/commons/constants/url";

export interface NavigationItem {
  path: string;
  isActive: boolean;
}

export interface UseNavigationReturn {
  diariesNav: NavigationItem;
  picturesNav: NavigationItem;
  navigateTo: (path: string) => void;
  navigateToLogo: () => void;
}

/**
 * Navigation Active State Hook
 * - 현재 경로에 따라 navigation 탭의 active 상태를 관리
 * - 클릭 시 라우팅 처리
 */
export function useNavigation(): UseNavigationReturn {
  const pathname = usePathname();
  const router = useRouter();

  // 일기보관함 active 여부
  const isDiariesActive = pathname?.startsWith("/diaries") ?? false;

  // 사진보관함 active 여부
  const isPicturesActive = pathname?.startsWith("/pictures") ?? false;

  // 경로 이동 함수
  const navigateTo = (path: string) => {
    router.push(path);
  };

  // 로고 클릭 시 일기목록으로 이동
  const navigateToLogo = () => {
    router.push(PATHS.DIARIES.LIST);
  };

  return {
    diariesNav: {
      path: PATHS.DIARIES.LIST,
      isActive: isDiariesActive,
    },
    picturesNav: {
      path: PATHS.PICTURES.LIST,
      isActive: isPicturesActive,
    },
    navigateTo,
    navigateToLogo,
  };
}

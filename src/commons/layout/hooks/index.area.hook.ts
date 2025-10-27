"use client";

import { usePathname } from "next/navigation";
import { getLayoutConfig, type LayoutConfig } from "@/commons/constants/url";

export interface LayoutAreaVisibility {
  header: boolean;
  banner: boolean;
  navigation: boolean;
  footer: boolean;
}

export interface UseLayoutAreaReturn {
  visibility: LayoutAreaVisibility;
  layoutConfig: LayoutConfig | undefined;
}

/**
 * Layout Area Visibility Hook
 * - 현재 경로에 따라 layout 영역 표시/숨김 제어
 * - url.ts의 ROUTES 설정 기반으로 동작
 */
export function useLayoutArea(): UseLayoutAreaReturn {
  const pathname = usePathname();

  // 현재 경로의 레이아웃 설정 가져오기
  const layoutConfig = pathname ? getLayoutConfig(pathname) : undefined;

  // 기본값: 모든 영역 표시
  const defaultVisibility: LayoutAreaVisibility = {
    header: true,
    banner: true,
    navigation: true,
    footer: true,
  };

  // 레이아웃 설정이 없으면 기본값 반환
  if (!layoutConfig) {
    return {
      visibility: defaultVisibility,
      layoutConfig: undefined,
    };
  }

  // 레이아웃 설정 기반으로 영역 표시/숨김 결정
  const visibility: LayoutAreaVisibility = {
    header: layoutConfig.header.visible,
    banner: layoutConfig.banner,
    navigation: layoutConfig.navigation,
    footer: layoutConfig.footer,
  };

  return {
    visibility,
    layoutConfig,
  };
}

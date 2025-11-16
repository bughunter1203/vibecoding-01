"use client";

import { useCallback, useRef } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "./auth.provider";
import { useModal } from "../modal/modal.provider";
import { PATHS } from "@/commons/constants/url";
import Modal from "@/commons/components/modal";

/**
 * 테스트 환경 전역 변수 타입 선언
 */
declare global {
  interface Window {
    __TEST_BYPASS__?: boolean;
  }
}

/**
 * Auth Guard Hook
 *
 * 함수 실행 시점에 권한을 검증하는 Hook
 *
 * @example
 * const { guardAction } = useAuthGuard();
 *
 * const handleDelete = () => {
 *   guardAction(() => {
 *     // 로그인된 사용자만 실행되는 로직
 *     deleteItem();
 *   });
 * };
 *
 * @returns {Object} guardAction - 권한 검증 후 액션 실행 함수
 */
export default function useAuthGuard() {
  const { isLoggedIn } = useAuth();
  const { openModal, closeAllModals } = useModal();
  const router = useRouter();
  const hasShownModalRef = useRef(false);

  /**
   * 로그인 확인 모달 표시
   */
  const showLoginModal = useCallback(() => {
    openModal(
      <Modal
        variant="info"
        actions="dual"
        title="로그인 필요"
        description="로그인하시겠습니까?"
        confirmText="로그인"
        cancelText="취소"
        onConfirm={() => {
          closeAllModals();
          router.push(PATHS.AUTH.LOGIN);
        }}
        onCancel={() => {
          closeAllModals();
        }}
      />
    );
  }, [openModal, closeAllModals, router]);

  /**
   * 권한 검증 후 액션 실행
   *
   * @param action - 실행할 액션 함수
   * @returns 권한이 있으면 액션 실행, 없으면 모달 표시
   */
  const guardAction = useCallback((action: () => void) => {
    /**
     * 테스트 환경 체크
     * - 실제환경: 항상 "비로그인 유저"를 기본으로 하여, 로그인검사를 패스하지말고, 검사할 것.
     * - 테스트환경: 항상 "로그인 유저"를 기본으로 하여, 로그인검사를 패스할 것.
     */
    const isTestEnv = typeof window !== "undefined" &&
      (process.env.NEXT_PUBLIC_TEST_ENV === "test" || window.__TEST_BYPASS__ === true);

    // 테스트환경: 로그인검사 패스 (window.__TEST_BYPASS__ === false인 경우에만 검사)
    if (isTestEnv && typeof window !== "undefined" && window.__TEST_BYPASS__ !== false) {
      action();
      return;
    }

    // 실제환경 또는 테스트환경에서 window.__TEST_BYPASS__ === false인 경우: 로그인 검사
    if (isLoggedIn) {
      // 로그인된 경우: 액션 실행
      action();
      hasShownModalRef.current = false;
    } else {
      // 비로그인 경우: 모달 표시 (한 번만)
      if (!hasShownModalRef.current) {
        hasShownModalRef.current = true;
        showLoginModal();
      }
    }
  }, [isLoggedIn, showLoginModal]);

  return {
    guardAction,
  };
}

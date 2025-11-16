"use client";

import { useModal } from "@/commons/providers/modal/modal.provider";
import useAuthGuard from "@/commons/providers/auth/auth.guard.hook";
import DiariesNew from "@/components/diaries-new";

/**
 * Diaries Modal Hook
 * - 일기쓰기 버튼 클릭 시 모달 열기 기능 제공
 * - Modal Provider를 사용하여 DiariesNew 컴포넌트를 모달로 표시
 * - Auth Guard를 사용하여 로그인 여부 검증
 */
export function useModalLink() {
  const { openModal, closeModal } = useModal();
  const { guardAction } = useAuthGuard();

  /**
   * 일기쓰기 모달 열기
   * - 로그인된 사용자만 일기쓰기 모달을 열 수 있음
   * - 비로그인 사용자는 로그인 요청 모달이 표시됨
   */
  const handleOpenWriteModal = () => {
    guardAction(() => {
      openModal(
        <div data-testid="modal-wrapper">
          <DiariesNew />
        </div>
      );
    });
  };

  return {
    handleOpenWriteModal,
    closeModal,
  };
}

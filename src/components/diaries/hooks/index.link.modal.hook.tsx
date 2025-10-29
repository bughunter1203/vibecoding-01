"use client";

import { useModal } from "@/commons/providers/modal/modal.provider";
import DiariesNew from "@/components/diaries-new";

/**
 * Diaries Modal Hook
 * - 일기쓰기 버튼 클릭 시 모달 열기 기능 제공
 * - Modal Provider를 사용하여 DiariesNew 컴포넌트를 모달로 표시
 */
export function useModalLink() {
  const { openModal, closeModal } = useModal();

  /**
   * 일기쓰기 모달 열기
   */
  const handleOpenWriteModal = () => {
    openModal(
      <div data-testid="modal-wrapper">
        <DiariesNew onClose={closeModal} />
      </div>
    );
  };

  return {
    handleOpenWriteModal,
    closeModal,
  };
}

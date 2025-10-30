"use client";

import { useModal } from "@/commons/providers/modal/modal.provider";
import Modal from "@/commons/components/modal";

/**
 * DiariesNew Modal Close Hook
 * - 닫기 버튼 클릭 시 등록취소 모달 열기 (2중 모달)
 * - 계속 작성: 등록취소 모달만 닫기
 * - 등록 취소: 모든 모달 닫기
 */
export function useModalClose() {
  const { openModal, closeModal, closeAllModals } = useModal();

  /**
   * 등록취소 확인 모달 열기 (2중 모달)
   */
  const handleOpenCloseConfirmModal = () => {
    openModal(
      <div data-testid="confirm-modal">
        <Modal
          variant="info"
          actions="dual"
          title="일기 등록 취소"
          description="일기 등록을 취소 하시겠어요?"
          confirmText="등록 취소"
          cancelText="계속 작성"
          onConfirm={closeAllModals}
          onCancel={closeModal}
        />
      </div>
    );
  };

  return {
    handleOpenCloseConfirmModal,
  };
}

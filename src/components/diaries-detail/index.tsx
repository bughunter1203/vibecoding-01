"use client";

import Image from "next/image";
import styles from "./styles.module.css";
import Button from "@/commons/components/button";
import Input from "@/commons/components/input";
import { getEmotionLabel, getEmotionImage, Emotion } from "@/commons/constants/enum";
import { useBinding } from "./hooks/index.binding.hook";
import { useRetrospectForm } from "./hooks/index.retrospect.form.hook";
import { useRetrospectBinding } from "./hooks/index.retrospect.binding.hook";
import { useUpdate } from "./hooks/index.update.hook";
import { useDelete } from "./hooks/index.delete.hook";

export default function DiariesDetail() {
  const { diary, loading, notFound, formatDate } = useBinding();
  const { register: retrospectRegister, handleSubmit: retrospectHandleSubmit, isValid: retrospectIsValid } = useRetrospectForm();
  const { retrospects, formatDate: formatRetrospectDate } = useRetrospectBinding();
  const { isEditMode, register: updateRegister, handleSubmit: updateHandleSubmit, isValid: updateIsValid, startEdit, cancelEdit } = useUpdate(diary);
  const { openDeleteModal, closeDeleteModal, handleDelete: deleteFromStorage } = useDelete();

  const handleCopy = () => {
    if (diary) {
      navigator.clipboard.writeText(diary.content);
    }
  };

  const handleEdit = () => {
    startEdit();
  };

  const handleDelete = () => {
    // 삭제 확인 모달 열기
    openDeleteModal(
      <div className={styles.deleteModal} data-testid="delete-modal">
        <h2 className={styles.deleteModalTitle} data-testid="delete-modal-title">일기 삭제</h2>
        <p className={styles.deleteModalDescription} data-testid="delete-modal-description">일기를 삭제 하시겠어요?</p>
        <div className={styles.deleteModalButtons}>
          <Button
            variant="secondary"
            size="medium"
            theme="light"
            onClick={closeDeleteModal}
            data-testid="delete-modal-cancel"
          >
            취소
          </Button>
          <Button
            variant="primary"
            size="medium"
            theme="light"
            onClick={deleteFromStorage}
            data-testid="delete-modal-confirm"
          >
            삭제
          </Button>
        </div>
      </div>
    );
  };

  // 로딩 중
  if (loading) {
    return <div className={styles.diariesDetail} data-testid="diaries-detail">로딩 중...</div>;
  }

  // 데이터 없음
  if (notFound || !diary) {
    return (
      <div className={styles.diariesDetail} data-testid="diaries-detail">
        <div data-testid="not-found-message">일기를 찾을 수 없습니다.</div>
      </div>
    );
  }

  return (
    <div className={styles.diariesDetail} data-testid="diaries-detail">
      <div className={styles.gap1} />

      {!isEditMode ? (
        <>
          {/* Detail Title 영역 (노드 3:1124 - 수정 전) */}
          <div className={styles.detailTitle}>
            <div className={styles.titleSection}>
              <h1 className={styles.title} data-testid="detail-title">{diary.title}</h1>
            </div>
            <div className={styles.metaSection}>
              <div className={styles.emotionGroup}>
                <Image
                  src={`/images/${getEmotionImage(diary.emotion, "small")}`}
                  alt={getEmotionLabel(diary.emotion)}
                  width={32}
                  height={32}
                  className={styles.emotionIcon}
                  data-testid="detail-emotion-image"
                />
                <span className={styles.emotionText} data-testid="detail-emotion-text">
                  {getEmotionLabel(diary.emotion)}
                </span>
              </div>
              <div className={styles.dateGroup}>
                <span className={styles.dateText} data-testid="detail-date">{formatDate(diary.createdAt)}</span>
                <span className={styles.dateLabel}>작성</span>
              </div>
            </div>
          </div>

          <div className={styles.gap2} />

          {/* Detail Content 영역 (노드 3:1083) */}
          <div className={styles.detailContent}>
            <div className={styles.contentArea}>
              <h2 className={styles.contentLabel}>내용</h2>
              <p className={styles.contentText} data-testid="detail-content">{diary.content}</p>
            </div>
            <div className={styles.copyButtonArea}>
              <button className={styles.copyButton} onClick={handleCopy}>
                <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M16 1H4c-1.1 0-2 .9-2 2v14h2V3h12V1zm3 4H8c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h11c1.1 0 2-.9 2-2V7c0-1.1-.9-2-2-2zm0 16H8V7h11v14z" />
                </svg>
                <span>내용 복사</span>
              </button>
            </div>
          </div>

          <div className={styles.gap3} />

          {/* Detail Footer 영역 (노드 3:1092) */}
          <div className={styles.detailFooter}>
            <Button
              variant="secondary"
              size="medium"
              theme="light"
              onClick={handleEdit}
            >
              수정
            </Button>
            <Button
              variant="secondary"
              size="medium"
              theme="light"
              onClick={handleDelete}
            >
              삭제
            </Button>
          </div>
        </>
      ) : (
        <>
          {/* Edit Form 영역 (노드 3:1224 - 수정 중) */}
          <form onSubmit={updateHandleSubmit} className={styles.editForm}>
            {/* 기분 선택 영역 */}
            <div className={styles.editEmotionArea}>
              <h2 className={styles.editEmotionLabel}>오늘 기분은 어땟나요?</h2>
              <div className={styles.editEmotionOptions}>
                <select
                  {...updateRegister("emotion")}
                  className={styles.editEmotionSelect}
                  data-testid="edit-emotion-select"
                >
                  <option value={Emotion.HAPPY}>행복해요</option>
                  <option value={Emotion.SAD}>슬퍼요</option>
                  <option value={Emotion.SURPRISE}>놀랐어요</option>
                  <option value={Emotion.ANGRY}>화나요</option>
                  <option value={Emotion.ETC}>기타</option>
                </select>
              </div>
            </div>

            {/* 제목 입력 영역 */}
            <div className={styles.editTitleArea}>
              <label className={styles.editInputLabel}>제목</label>
              <Input
                variant="primary"
                size="medium"
                theme="light"
                {...updateRegister("title")}
                className={styles.editTitleInput}
                data-testid="edit-title-input"
              />
            </div>

            {/* 내용 입력 영역 */}
            <div className={styles.editContentArea}>
              <label className={styles.editInputLabel}>내용</label>
              <textarea
                {...updateRegister("content")}
                className={styles.editContentTextarea}
                data-testid="edit-content-input"
                rows={6}
              />
            </div>

            {/* 버튼 영역 */}
            <div className={styles.editButtonArea}>
              <Button
                variant="secondary"
                size="large"
                theme="light"
                type="button"
                onClick={cancelEdit}
              >
                취소
              </Button>
              <Button
                variant="primary"
                size="large"
                theme="light"
                type="submit"
                disabled={!updateIsValid}
              >
                수정하기
              </Button>
            </div>
          </form>
        </>
      )}

      <div className={styles.gap4} />

      {/* Retrospect Input 영역 (노드 3:1247 - 수정 중일 때 비활성화) */}
      <form onSubmit={retrospectHandleSubmit} className={styles.retrospectInput}>
        <h2 className={styles.retrospectLabel}>회고</h2>
        <div className={styles.inputGroup}>
          <Input
            variant="primary"
            size="medium"
            theme="light"
            placeholder={isEditMode ? "수정중일땐 회고를 작성할 수 없어요." : "회고를 남겨보세요."}
            {...retrospectRegister("content")}
            className={styles.retrospectInputField}
            data-testid="retrospect-input"
            disabled={isEditMode}
          />
          <Button
            variant="primary"
            size="medium"
            theme="light"
            type="submit"
            disabled={!retrospectIsValid || isEditMode}
            className={styles.submitButton}
            data-testid="retrospect-submit-button"
          >
            입력
          </Button>
        </div>
      </form>

      <div className={styles.gap5} />

      {/* Retrospect List 영역 (노드 3:1105) */}
      <div className={styles.retrospectList}>
        {retrospects.map((retrospect, index) => (
          <div key={retrospect.id}>
            <div className={styles.retrospectItem} data-testid="retrospect-item">
              <span className={styles.retrospectText} data-testid="retrospect-text">{retrospect.content}</span>
              <span className={styles.retrospectDate} data-testid="retrospect-date">[{formatRetrospectDate(retrospect.createdAt)}]</span>
            </div>
            {index < retrospects.length - 1 && (
              <div className={styles.retrospectDivider} />
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

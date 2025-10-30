"use client";

import { useState } from "react";
import Image from "next/image";
import styles from "./styles.module.css";
import Button from "@/commons/components/button";
import Input from "@/commons/components/input";
import { getEmotionLabel, getEmotionImage } from "@/commons/constants/enum";
import { useBinding } from "./hooks/index.binding.hook";

interface Retrospect {
  id: number;
  text: string;
  date: string;
}

// Mock 회고 데이터 (임시)
const mockRetrospects: Retrospect[] = [
  {
    id: 1,
    text: "3년이 지나고 다시 보니 이때가 그립다.",
    date: "2024. 09. 24",
  },
  {
    id: 2,
    text: "3년이 지나고 다시 보니 이때가 그립다.",
    date: "2024. 09. 24",
  },
];

export default function DiariesDetail() {
  const [retrospectInput, setRetrospectInput] = useState("");
  const { diary, loading, notFound, formatDate } = useBinding();

  const handleCopy = () => {
    if (diary) {
      navigator.clipboard.writeText(diary.content);
    }
  };

  const handleEdit = () => {
    console.log("수정 버튼 클릭");
  };

  const handleDelete = () => {
    console.log("삭제 버튼 클릭");
  };

  const handleRetrospectSubmit = () => {
    console.log("회고 입력:", retrospectInput);
    setRetrospectInput("");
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

      {/* Detail Title 영역 (노드 3:1073) */}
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

      <div className={styles.gap4} />

      {/* Retrospect Input 영역 (노드 3:1098) */}
      <div className={styles.retrospectInput}>
        <h2 className={styles.retrospectLabel}>회고</h2>
        <div className={styles.inputGroup}>
          <Input
            variant="primary"
            size="medium"
            theme="light"
            placeholder="회고를 남겨보세요."
            value={retrospectInput}
            onChange={(e) => setRetrospectInput(e.target.value)}
            className={styles.retrospectInputField}
          />
          <Button
            variant="primary"
            size="medium"
            theme="light"
            onClick={handleRetrospectSubmit}
            className={styles.submitButton}
          >
            입력
          </Button>
        </div>
      </div>

      <div className={styles.gap5} />

      {/* Retrospect List 영역 (노드 3:1105) */}
      <div className={styles.retrospectList}>
        {mockRetrospects.map((retrospect, index) => (
          <div key={retrospect.id}>
            <div className={styles.retrospectItem}>
              <span className={styles.retrospectText}>{retrospect.text}</span>
              <span className={styles.retrospectDate}>[{retrospect.date}]</span>
            </div>
            {index < mockRetrospects.length - 1 && (
              <div className={styles.retrospectDivider} />
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

"use client";

import { useState } from "react";
import Image from "next/image";
import styles from "./styles.module.css";
import Selectbox from "@/commons/components/selectbox";
import Searchbar from "@/commons/components/searchbar";
import Button from "@/commons/components/button";
import Pagination from "@/commons/components/pagination";
import { Emotion, getEmotionLabel, getEmotionImage, getEmotionColor } from "@/commons/constants/enum";
import { useModalLink } from "./hooks/index.link.modal.hook";

// Mock 데이터
interface DiaryCard {
  id: number;
  emotion: Emotion;
  date: string;
  title: string;
}

const mockDiaries: DiaryCard[] = [
  { id: 1, emotion: Emotion.SAD, date: "2024. 03. 12", title: "타이틀 영역 입니다. 한줄까지만 노출 됩니다." },
  { id: 2, emotion: Emotion.SURPRISE, date: "2024. 03. 12", title: "타이틀 영역 입니다." },
  { id: 3, emotion: Emotion.ANGRY, date: "2024. 03. 12", title: "타이틀 영역 입니다." },
  { id: 4, emotion: Emotion.HAPPY, date: "2024. 03. 12", title: "타이틀 영역 입니다." },
  { id: 5, emotion: Emotion.ETC, date: "2024. 03. 12", title: "타이틀 영역 입니다. 한줄까지만 노출 됩니다." },
  { id: 6, emotion: Emotion.SURPRISE, date: "2024. 03. 12", title: "타이틀 영역 입니다." },
  { id: 7, emotion: Emotion.ANGRY, date: "2024. 03. 12", title: "타이틀 영역 입니다." },
  { id: 8, emotion: Emotion.HAPPY, date: "2024. 03. 12", title: "타이틀 영역 입니다." },
  { id: 9, emotion: Emotion.SAD, date: "2024. 03. 12", title: "타이틀 영역 입니다. 한줄까지만 노출 됩니다." },
  { id: 10, emotion: Emotion.SURPRISE, date: "2024. 03. 12", title: "타이틀 영역 입니다." },
  { id: 11, emotion: Emotion.ANGRY, date: "2024. 03. 12", title: "타이틀 영역 입니다." },
  { id: 12, emotion: Emotion.HAPPY, date: "2024. 03. 12", title: "타이틀 영역 입니다." },
];

export default function Diaries() {
  const [currentPage, setCurrentPage] = useState(1);
  const totalPages = 10; // Mock: 총 10페이지
  const { handleOpenWriteModal } = useModalLink();

  return (
    <div className={styles.diaries} data-testid="diaries-main">
      <div className={styles.gap1} />
      <div className={styles.search}>
        <div className={styles.searchLeft}>
          <Selectbox
            variant="primary"
            size="medium"
            theme="light"
            className={styles.selectbox}
          >
            <option value="all">전체</option>
          </Selectbox>
          <Searchbar
            variant="primary"
            size="medium"
            theme="light"
            placeholder="검색어를 입력해 주세요."
            className={styles.searchbar}
          />
        </div>
        <Button
          variant="primary"
          size="medium"
          theme="light"
          className={styles.writeButton}
          onClick={handleOpenWriteModal}
          data-testid="write-button"
        >
          <svg
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="currentColor"
            className={styles.addIcon}
          >
            <path d="M19 13h-6v6h-2v-6H5v-2h6V5h2v6h6v2z" />
          </svg>
          일기쓰기
        </Button>
      </div>
      <div className={styles.gap2} />
      <div className={styles.main}>
        <div className={styles.cardGrid}>
          {mockDiaries.map((diary) => (
            <div key={diary.id} className={styles.card}>
              <div className={styles.imageArea}>
                <Image
                  src={`/images/${getEmotionImage(diary.emotion, "medium")}`}
                  alt={getEmotionLabel(diary.emotion)}
                  width={200}
                  height={200}
                  className={styles.emotionImage}
                />
                <button className={styles.closeButton}>
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z" />
                  </svg>
                </button>
              </div>
              <div className={styles.contentArea}>
                <div className={styles.infoRow}>
                  <span
                    className={styles.emotionText}
                    style={{ color: getEmotionColor(diary.emotion) }}
                  >
                    {getEmotionLabel(diary.emotion)}
                  </span>
                  <span className={styles.dateText}>{diary.date}</span>
                </div>
                <div className={styles.titleRow}>
                  <span className={styles.titleText}>{diary.title}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
      <div className={styles.gap3} />
      <div className={styles.pagination}>
        <Pagination
          variant="primary"
          size="medium"
          theme="light"
          currentPage={currentPage}
          totalPages={totalPages}
          onPageChange={setCurrentPage}
        />
      </div>
      <div className={styles.gap4} />
    </div>
  );
}

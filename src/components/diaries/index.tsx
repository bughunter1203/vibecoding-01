"use client";

import Image from "next/image";
import styles from "./styles.module.css";
import Selectbox from "@/commons/components/selectbox";
import Searchbar from "@/commons/components/searchbar";
import Button from "@/commons/components/button";
import Pagination from "@/commons/components/pagination";
import { getEmotionLabel, getEmotionImage, getEmotionColor } from "@/commons/constants/enum";
import { useModalLink } from "./hooks/index.link.modal.hook";
import { useBinding } from "./hooks/index.binding.hook";
import { useCardRouting } from "./hooks/index.link.routing.hook";
import { useSearch } from "./hooks/index.search.hook";
import { useFilter } from "./hooks/index.filter.hook";
import { usePagination } from "./hooks/index.pagination.hook";

export default function Diaries() {
  const { handleOpenWriteModal } = useModalLink();
  const { diaries, formatDate } = useBinding();
  const { handleCardClick } = useCardRouting();
  const { handleSearch, filteredDiaries } = useSearch(diaries);
  const { emotionFilter, handleFilterChange, filteredByEmotion } = useFilter(filteredDiaries);
  const { currentPage, totalPages, paginatedDiaries, handlePageChange } = usePagination(filteredByEmotion);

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
            value={emotionFilter}
            onChange={handleFilterChange}
            data-testid="emotion-filter-selectbox"
          >
            <option value="ALL">전체</option>
            <option value="HAPPY">행복해요</option>
            <option value="SAD">슬퍼요</option>
            <option value="SURPRISE">놀랐어요</option>
            <option value="ANGRY">화나요</option>
          </Selectbox>
          <Searchbar
            variant="primary"
            size="medium"
            theme="light"
            placeholder="검색어를 입력해 주세요."
            className={styles.searchbar}
            onSearch={handleSearch}
            data-testid="search-input"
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
          {paginatedDiaries.map((diary) => (
            <div
              key={diary.id}
              className={styles.card}
              data-testid={`diary-card-${diary.id}`}
              onClick={() => handleCardClick(diary.id)}
            >
              <div className={styles.imageArea}>
                <Image
                  src={`/images/${getEmotionImage(diary.emotion, "medium")}`}
                  alt={getEmotionLabel(diary.emotion)}
                  width={200}
                  height={200}
                  className={styles.emotionImage}
                />
                <button
                  className={styles.closeButton}
                  onClick={(e) => {
                    e.stopPropagation();
                    // 삭제 로직 추후 구현
                  }}
                >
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
                    data-testid={`emotion-text-${diary.id}`}
                  >
                    {getEmotionLabel(diary.emotion)}
                  </span>
                  <span className={styles.dateText} data-testid={`date-text-${diary.id}`}>{formatDate(diary.createdAt)}</span>
                </div>
                <div className={styles.titleRow}>
                  <span className={styles.titleText} data-testid={`title-text-${diary.id}`}>{diary.title}</span>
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
          onPageChange={handlePageChange}
        />
      </div>
      <div className={styles.gap4} />
    </div>
  );
}

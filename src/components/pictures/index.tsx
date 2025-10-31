"use client";

import Image from "next/image";
import styles from "./styles.module.css";
import Selectbox from "@/commons/components/selectbox";
import { useBinding } from "./hooks/index.binding.hook";

export default function Pictures() {
  const { images, isLoading, isError, isFetchingNextPage, loadMoreRef } = useBinding();

  // 에러 상태
  if (isError) {
    return (
      <div className={styles.pictures} data-testid="pictures-main">
        <div className={styles.gap1} />
        <div data-testid="error-message">강아지 사진을 불러오는데 실패했습니다.</div>
      </div>
    );
  }

  return (
    <div className={styles.pictures} data-testid="pictures-main">
      {/* Gap1: 1168 * 32 */}
      <div className={styles.gap1} />

      {/* Filter: 1168 * 48 */}
      <div className={styles.filter}>
        <Selectbox
          variant="primary"
          size="medium"
          theme="light"
          className={styles.selectbox}
        >
          <option value="default">기본</option>
        </Selectbox>
      </div>

      {/* Gap2: 1168 * 42 */}
      <div className={styles.gap2} />

      {/* Main: 1168 * auto */}
      <div className={styles.main}>
        <div className={styles.pictureGrid}>
          {/* 로딩 중: 스플래시 스크린 6개 */}
          {isLoading &&
            Array.from({ length: 6 }).map((_, i) => (
              <div
                key={`skeleton-${i}`}
                className={styles.skeleton}
                data-testid={`skeleton-${i}`}
              />
            ))}

          {/* 실제 이미지 */}
          {!isLoading &&
            images.map((imageUrl, index) => (
              <div
                key={`${imageUrl}-${index}`}
                className={styles.pictureCard}
                data-testid={`picture-card-${index}`}
              >
                <Image
                  src={imageUrl}
                  alt={`강아지 사진 ${index + 1}`}
                  width={640}
                  height={640}
                  className={styles.pictureImage}
                />
              </div>
            ))}

          {/* 무한스크롤 트리거 (마지막 2개 카드 위치) */}
          {!isLoading && images.length >= 4 && (
            <div
              ref={loadMoreRef}
              style={{ width: "100%", height: "1px" }}
              data-testid="infinite-scroll-sentinel"
            />
          )}

          {/* 추가 로딩 중 */}
          {isFetchingNextPage &&
            Array.from({ length: 6 }).map((_, i) => (
              <div
                key={`loading-skeleton-${i}`}
                className={styles.skeleton}
                data-testid={`loading-skeleton-${i}`}
              />
            ))}
        </div>
      </div>
    </div>
  );
}

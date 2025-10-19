"use client";

import styles from "./styles.module.css";
import Selectbox from "@/commons/components/selectbox";
import Searchbar from "@/commons/components/searchbar";
import Button from "@/commons/components/button";

export default function Diaries() {
  return (
    <div className={styles.diaries}>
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
      <div className={styles.main}>Main</div>
      <div className={styles.gap3} />
      <div className={styles.pagination}>Pagination</div>
      <div className={styles.gap4} />
    </div>
  );
}

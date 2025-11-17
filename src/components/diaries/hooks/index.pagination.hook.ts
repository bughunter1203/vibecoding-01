"use client";

import { useState, useMemo, useEffect } from "react";
import { DiaryCardData } from "./index.binding.hook";

/**
 * Diaries Pagination Hook
 * - 일기 페이지네이션 기능 구현
 * - 한 페이지에 12개씩 표시
 * - 검색/필터 결과 변경 시 1페이지로 리셋
 */
export function usePagination(diaries: DiaryCardData[]) {
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 12; // 한 페이지에 12개씩 표시

  // 총 페이지 수 계산
  const totalPages = useMemo(() => {
    return Math.max(1, Math.ceil(diaries.length / itemsPerPage));
  }, [diaries.length]);

  // 검색/필터 결과가 변경되면 1페이지로 리셋
  useEffect(() => {
    setCurrentPage(1);
  }, [diaries.length]);

  // 현재 페이지에 표시할 데이터
  const paginatedDiaries = useMemo(() => {
    const startIndex = (currentPage - 1) * itemsPerPage;
    const endIndex = startIndex + itemsPerPage;
    return diaries.slice(startIndex, endIndex);
  }, [diaries, currentPage]);

  // 페이지 변경 핸들러
  const handlePageChange = (page: number) => {
    setCurrentPage(page);
  };

  return {
    currentPage,
    totalPages,
    paginatedDiaries,
    handlePageChange,
  };
}

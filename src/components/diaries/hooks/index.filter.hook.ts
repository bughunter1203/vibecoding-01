"use client";

import { useState, useMemo } from "react";
import { DiaryFilter } from "@/commons/constants/enum";
import { DiaryCardData } from "./index.binding.hook";

/**
 * Diaries Filter Hook
 * - 일기 감정 필터 기능 구현
 * - 검색 결과를 받아서 추가로 감정 필터링
 * - enum.ts의 DiaryFilter 사용
 */
export function useFilter(diaries: DiaryCardData[]) {
  const [emotionFilter, setEmotionFilter] = useState<DiaryFilter>(DiaryFilter.ALL);

  // 필터 변경 핸들러
  const handleFilterChange = (event: React.ChangeEvent<HTMLSelectElement>) => {
    const newFilter = event.target.value as DiaryFilter;
    setEmotionFilter(newFilter);
  };

  // 감정 필터링된 일기 목록
  const filteredByEmotion = useMemo(() => {
    if (emotionFilter === DiaryFilter.ALL) {
      return diaries;
    }

    return diaries.filter((diary) => diary.emotion === (emotionFilter as string));
  }, [diaries, emotionFilter]);

  return {
    emotionFilter,
    handleFilterChange,
    filteredByEmotion,
  };
}

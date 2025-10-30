"use client";

import { useState, useEffect } from "react";
import { Emotion } from "@/commons/constants/enum";

/**
 * 일기 카드 데이터 타입
 */
export interface DiaryCardData {
  id: number;
  title: string;
  content: string;
  emotion: Emotion;
  createdAt: string;
}

/**
 * Diaries Binding Hook
 * - 로컬스토리지에서 diaries 배열 조회
 * - Mock 데이터 제거, 실제 데이터 바인딩
 */
export function useBinding() {
  const [diaries, setDiaries] = useState<DiaryCardData[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // 로컬스토리지에서 diaries 가져오기
    const diariesData = localStorage.getItem("diaries");

    if (diariesData) {
      try {
        const parsedDiaries: DiaryCardData[] = JSON.parse(diariesData);
        setDiaries(parsedDiaries);
      } catch (error) {
        console.error("Failed to parse diaries data:", error);
        setDiaries([]);
      }
    } else {
      setDiaries([]);
    }

    setLoading(false);
  }, []);

  /**
   * createdAt을 표시 형식으로 변환
   * 예: "2024-10-30T00:00:00.000Z" → "2024. 10. 30"
   */
  const formatDate = (isoString: string): string => {
    try {
      const date = new Date(isoString);
      const year = date.getFullYear();
      const month = String(date.getMonth() + 1).padStart(2, "0");
      const day = String(date.getDate()).padStart(2, "0");
      return `${year}. ${month}. ${day}`;
    } catch {
      return isoString;
    }
  };

  return {
    diaries,
    loading,
    formatDate,
  };
}

"use client";

import { useState, useEffect } from "react";
import { useParams } from "next/navigation";
import { Emotion } from "@/commons/constants/enum";

/**
 * 일기 상세 데이터 타입
 */
export interface DiaryDetailData {
  id: number;
  title: string;
  content: string;
  emotion: Emotion;
  createdAt: string;
}

/**
 * DiariesDetail Binding Hook
 * - URL [id]를 추출하여 로컬스토리지에서 일기 데이터 조회
 * - Mock 데이터 제거, 실제 데이터 바인딩
 */
export function useBinding() {
  const params = useParams();
  const [diary, setDiary] = useState<DiaryDetailData | null>(null);
  const [loading, setLoading] = useState(true);
  const [notFound, setNotFound] = useState(false);

  useEffect(() => {
    // URL에서 id 추출
    const id = params.id ? Number(params.id) : null;

    if (!id) {
      setNotFound(true);
      setLoading(false);
      return;
    }

    // 로컬스토리지에서 diaries 가져오기
    const diariesData = localStorage.getItem("diaries");

    if (!diariesData) {
      setNotFound(true);
      setLoading(false);
      return;
    }

    try {
      const diaries: DiaryDetailData[] = JSON.parse(diariesData);

      // id와 일치하는 일기 찾기
      const foundDiary = diaries.find((d) => d.id === id);

      if (foundDiary) {
        setDiary(foundDiary);
        setNotFound(false);
      } else {
        setNotFound(true);
      }
    } catch (error) {
      console.error("Failed to parse diaries data:", error);
      setNotFound(true);
    } finally {
      setLoading(false);
    }
  }, [params.id]);

  /**
   * createdAt을 표시 형식으로 변환
   * 예: "2024-10-30T00:00:00.000Z" → "2024. 10. 30"
   */
  const formatDate = (isoString: string): string => {
    const date = new Date(isoString);
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const day = String(date.getDate()).padStart(2, "0");
    return `${year}. ${month}. ${day}`;
  };

  return {
    diary,
    loading,
    notFound,
    formatDate,
  };
}

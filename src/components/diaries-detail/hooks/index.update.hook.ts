"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useParams } from "next/navigation";
import { Emotion } from "@/commons/constants/enum";
import type { DiaryDetailData } from "./index.binding.hook";

/**
 * 일기 수정 폼 스키마
 */
const updateDiarySchema = z.object({
  title: z.string().min(1, "제목을 입력해주세요."),
  content: z.string().min(1, "내용을 입력해주세요."),
  emotion: z.nativeEnum(Emotion),
});

type UpdateDiaryFormData = z.infer<typeof updateDiarySchema>;

/**
 * DiariesDetail Update Hook
 * - 일기 수정 기능
 * - 수정 모드 전환 및 폼 관리
 * - 로컬스토리지에 수정된 데이터 저장
 */
export function useUpdate(diary: DiaryDetailData | null) {
  const params = useParams();
  const [isEditMode, setIsEditMode] = useState(false);

  // react-hook-form 설정
  const {
    register,
    handleSubmit,
    formState: { isValid },
    reset,
  } = useForm<UpdateDiaryFormData>({
    resolver: zodResolver(updateDiarySchema),
    mode: "onChange",
    defaultValues: {
      title: diary?.title || "",
      content: diary?.content || "",
      emotion: diary?.emotion || Emotion.HAPPY,
    },
  });

  /**
   * 수정 모드 활성화
   */
  const startEdit = () => {
    if (!diary) return;

    // 현재 일기 데이터로 폼 초기화
    reset({
      title: diary.title,
      content: diary.content,
      emotion: diary.emotion,
    });

    setIsEditMode(true);
  };

  /**
   * 수정 모드 취소
   */
  const cancelEdit = () => {
    setIsEditMode(false);
    reset();
  };

  /**
   * 일기 수정 처리
   */
  const onSubmit = (data: UpdateDiaryFormData) => {
    // URL에서 diaryId 추출
    const diaryId = params.id ? Number(params.id) : null;

    if (!diaryId) {
      console.error("Invalid diary ID");
      return;
    }

    // 로컬스토리지에서 기존 일기 데이터 가져오기
    const diariesData = localStorage.getItem("diaries");

    if (!diariesData) {
      console.error("No diaries data found");
      return;
    }

    try {
      const diaries: DiaryDetailData[] = JSON.parse(diariesData);

      // 해당 일기 찾아서 수정
      const updatedDiaries = diaries.map((d) =>
        d.id === diaryId
          ? {
              ...d,
              title: data.title,
              content: data.content,
              emotion: data.emotion,
            }
          : d
      );

      // 로컬스토리지에 저장
      localStorage.setItem("diaries", JSON.stringify(updatedDiaries));

      // 수정 모드 종료
      setIsEditMode(false);

      // 현재 페이지 새로고침
      window.location.reload();
    } catch (error) {
      console.error("Failed to update diary:", error);
    }
  };

  return {
    isEditMode,
    register,
    handleSubmit: handleSubmit(onSubmit),
    isValid,
    startEdit,
    cancelEdit,
  };
}

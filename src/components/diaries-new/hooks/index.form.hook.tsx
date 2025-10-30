"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useRouter } from "next/navigation";
import { Emotion } from "@/commons/constants/enum";
import { getDiaryDetailUrl } from "@/commons/constants/url";
import { useModal } from "@/commons/providers/modal/modal.provider";
import Modal from "@/commons/components/modal";

/**
 * 일기 데이터 타입
 */
export interface DiaryFormData {
  emotion: Emotion;
  title: string;
  content: string;
}

export interface DiaryData extends DiaryFormData {
  id: number;
  createdAt: string;
}

/**
 * zod 검증 스키마
 */
const diarySchema = z.object({
  emotion: z.nativeEnum(Emotion),
  title: z.string().min(1, "제목을 입력하세요"),
  content: z.string().min(1, "내용을 입력하세요"),
});

/**
 * DiariesNew Form Hook
 * - react-hook-form으로 폼 관리
 * - zod로 검증
 * - 로컬스토리지에 저장
 * - 등록 완료 후 상세페이지로 이동
 */
export function useDiaryForm() {
  const router = useRouter();
  const { openModal, closeAllModals } = useModal();

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors, isValid },
  } = useForm<DiaryFormData>({
    resolver: zodResolver(diarySchema),
    mode: "onChange",
    defaultValues: {
      emotion: Emotion.HAPPY,
      title: "",
      content: "",
    },
  });

  /**
   * 로컬스토리지에서 diaries 가져오기
   */
  const getDiariesFromStorage = (): DiaryData[] => {
    if (typeof window === "undefined") return [];
    const data = localStorage.getItem("diaries");
    return data ? JSON.parse(data) : [];
  };

  /**
   * 로컬스토리지에 diaries 저장하기
   */
  const saveDiariesToStorage = (diaries: DiaryData[]) => {
    if (typeof window === "undefined") return;
    localStorage.setItem("diaries", JSON.stringify(diaries));
  };

  /**
   * 다음 ID 생성
   */
  const getNextId = (diaries: DiaryData[]): number => {
    if (diaries.length === 0) return 1;
    const maxId = Math.max(...diaries.map((d) => d.id));
    return maxId + 1;
  };

  /**
   * 등록완료 모달 표시 및 상세페이지 이동
   */
  const showSuccessModalAndNavigate = (id: number) => {
    openModal(
      <div data-testid="success-modal">
        <Modal
          variant="info"
          actions="single"
          title="일기 등록 완료"
          description="등록이 완료 되었습니다."
          confirmText="확인"
          onConfirm={() => {
            closeAllModals();
            router.push(getDiaryDetailUrl(id));
          }}
        />
      </div>
    );
  };

  /**
   * 폼 제출 핸들러
   */
  const onSubmit = (data: DiaryFormData) => {
    // 기존 diaries 가져오기
    const existingDiaries = getDiariesFromStorage();

    // 새 diary 생성
    const newDiary: DiaryData = {
      id: getNextId(existingDiaries),
      emotion: data.emotion,
      title: data.title,
      content: data.content,
      createdAt: new Date().toISOString(),
    };

    // 배열에 추가
    const updatedDiaries = [...existingDiaries, newDiary];

    // 로컬스토리지 저장
    saveDiariesToStorage(updatedDiaries);

    // 등록완료 모달 표시 및 상세페이지 이동
    showSuccessModalAndNavigate(newDiary.id);
  };

  return {
    register,
    handleSubmit: handleSubmit(onSubmit),
    errors,
    isValid,
    watch,
  };
}

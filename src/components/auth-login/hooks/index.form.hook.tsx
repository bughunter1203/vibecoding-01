"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useModal } from "@/commons/providers/modal/modal.provider";
import Modal from "@/commons/components/modal";
import { PATHS } from "@/commons/constants/url";

/**
 * 로그인 폼 데이터 타입
 */
export interface LoginFormData {
  email: string;
  password: string;
}

/**
 * zod 검증 스키마
 */
const loginSchema = z.object({
  email: z.string().includes("@", { message: "이메일에 '@'를 포함해야 합니다" }),
  password: z.string().min(1, "비밀번호를 입력하세요"),
});

/**
 * GraphQL loginUser mutation
 */
const loginUser = async (
  email: string,
  password: string
): Promise<{ success: boolean; accessToken?: string; error?: string }> => {
  try {
    const response = await fetch("https://main-practice.codebootcamp.co.kr/graphql", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        query: `
          mutation {
            loginUser(email: "${email}", password: "${password}") {
              accessToken
            }
          }
        `,
      }),
    });

    const data = await response.json();

    if (data.errors) {
      return { success: false, error: data.errors[0].message };
    }

    if (data.data?.loginUser?.accessToken) {
      return { success: true, accessToken: data.data.loginUser.accessToken };
    }

    return { success: false, error: "로그인에 실패했습니다" };
  } catch {
    return { success: false, error: "로그인에 실패했습니다" };
  }
};

/**
 * GraphQL fetchUserLoggedIn query
 */
const fetchUserLoggedIn = async (
  accessToken: string
): Promise<{ success: boolean; user?: { _id: string; name: string }; error?: string }> => {
  try {
    const response = await fetch("https://main-practice.codebootcamp.co.kr/graphql", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${accessToken}`,
      },
      body: JSON.stringify({
        query: `
          query {
            fetchUserLoggedIn {
              _id
              name
            }
          }
        `,
      }),
    });

    const data = await response.json();

    if (data.errors) {
      return { success: false, error: data.errors[0].message };
    }

    if (data.data?.fetchUserLoggedIn) {
      return { success: true, user: data.data.fetchUserLoggedIn };
    }

    return { success: false, error: "사용자 정보를 가져오지 못했습니다" };
  } catch {
    return { success: false, error: "사용자 정보를 가져오지 못했습니다" };
  }
};

/**
 * AuthLogin Form Hook
 * - react-hook-form으로 폼 관리
 * - zod로 검증
 * - GraphQL API로 로그인 및 사용자 정보 조회
 */
export function useLoginForm() {
  const router = useRouter();
  const { openModal, closeAllModals } = useModal();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors, isValid },
  } = useForm<LoginFormData>({
    resolver: zodResolver(loginSchema),
    mode: "onChange",
    defaultValues: {
      email: "",
      password: "",
    },
  });

  /**
   * 로그인완료 모달 표시
   */
  const showSuccessModal = () => {
    openModal(
      <div data-testid="success-modal">
        <Modal
          variant="info"
          actions="single"
          title="로그인 완료"
          description="로그인에 성공했습니다."
          confirmText="확인"
          onConfirm={() => {
            closeAllModals();
            router.push(PATHS.DIARIES.LIST);
          }}
        />
      </div>
    );
  };

  /**
   * 로그인실패 모달 표시
   */
  const showErrorModal = (errorMessage: string) => {
    openModal(
      <div data-testid="error-modal">
        <Modal
          variant="danger"
          actions="single"
          title="로그인 실패"
          description={errorMessage}
          confirmText="확인"
          onConfirm={closeAllModals}
        />
      </div>
    );
  };

  /**
   * 폼 제출 핸들러
   */
  const onSubmit = async (data: LoginFormData) => {
    setIsSubmitting(true);

    try {
      // 1. loginUser API 호출
      const loginResult = await loginUser(data.email, data.password);

      if (!loginResult.success || !loginResult.accessToken) {
        showErrorModal(loginResult.error || "로그인에 실패했습니다");
        setIsSubmitting(false);
        return;
      }

      // 2. accessToken 저장
      localStorage.setItem("accessToken", loginResult.accessToken);

      // 3. fetchUserLoggedIn API 호출
      const userResult = await fetchUserLoggedIn(loginResult.accessToken);

      if (!userResult.success || !userResult.user) {
        showErrorModal(userResult.error || "사용자 정보를 가져오지 못했습니다");
        setIsSubmitting(false);
        return;
      }

      // 4. user 정보 저장
      localStorage.setItem("user", JSON.stringify(userResult.user));

      // 5. 로그인완료 모달 표시
      showSuccessModal();
    } catch {
      showErrorModal("로그인에 실패했습니다");
    } finally {
      setIsSubmitting(false);
    }
  };

  return {
    register,
    handleSubmit: handleSubmit(onSubmit),
    errors,
    isValid,
    isSubmitting,
  };
}

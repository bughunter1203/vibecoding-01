"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useModal } from "@/commons/providers/modal/modal.provider";
import Modal from "@/commons/components/modal";

/**
 * 회원가입 폼 데이터 타입
 */
export interface SignupFormData {
  email: string;
  password: string;
  passwordConfirm: string;
  name: string;
}

/**
 * zod 검증 스키마
 */
const signupSchema = z
  .object({
    email: z.string().email("올바른 이메일 형식이 아닙니다"),
    password: z
      .string()
      .min(8, "비밀번호는 8자 이상이어야 합니다")
      .regex(/[a-zA-Z]/, "영문을 포함해야 합니다")
      .regex(/[0-9]/, "숫자를 포함해야 합니다"),
    passwordConfirm: z.string(),
    name: z.string().min(1, "이름을 입력하세요"),
  })
  .refine((data) => data.password === data.passwordConfirm, {
    message: "비밀번호가 일치하지 않습니다",
    path: ["passwordConfirm"],
  });

/**
 * GraphQL createUser mutation
 */
const createUser = async (
  email: string,
  password: string,
  name: string
): Promise<{ success: boolean; error?: string }> => {
  try {
    const response = await fetch("https://main-practice.codebootcamp.co.kr/graphql", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        query: `
          mutation {
            createUser(createUserInput: { email: "${email}", password: "${password}", name: "${name}" }) {
              _id
              email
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

    if (data.data?.createUser?._id) {
      return { success: true };
    }

    return { success: false, error: "회원가입에 실패했습니다" };
  } catch {
    return { success: false, error: "회원가입에 실패했습니다" };
  }
};

/**
 * AuthSignup Form Hook
 * - react-hook-form으로 폼 관리
 * - zod로 검증
 * - GraphQL mutation으로 회원가입
 */
export function useSignupForm() {
  const router = useRouter();
  const { openModal, closeAllModals } = useModal();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors, isValid },
  } = useForm<SignupFormData>({
    resolver: zodResolver(signupSchema),
    mode: "onChange",
    defaultValues: {
      email: "",
      password: "",
      passwordConfirm: "",
      name: "",
    },
  });

  /**
   * 가입완료 모달 표시
   */
  const showSuccessModal = () => {
    openModal(
      <div data-testid="success-modal">
        <Modal
          variant="info"
          actions="single"
          title="가입 완료"
          description="회원가입이 완료되었습니다."
          confirmText="확인"
          onConfirm={() => {
            closeAllModals();
            router.push("/auth/login");
          }}
        />
      </div>
    );
  };

  /**
   * 가입실패 모달 표시
   */
  const showErrorModal = (errorMessage: string) => {
    openModal(
      <div data-testid="error-modal">
        <Modal
          variant="danger"
          actions="single"
          title="가입 실패"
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
  const onSubmit = async (data: SignupFormData) => {
    setIsSubmitting(true);

    try {
      const result = await createUser(data.email, data.password, data.name);

      if (result.success) {
        showSuccessModal();
      } else {
        showErrorModal(result.error || "회원가입에 실패했습니다");
      }
    } catch {
      showErrorModal("회원가입에 실패했습니다");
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

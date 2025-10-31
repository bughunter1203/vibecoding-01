"use client";

import Link from "next/link";
import styles from "./styles.module.css";
import Input from "@/commons/components/input";
import Button from "@/commons/components/button";
import { useSignupForm } from "./hooks/index.form.hook";

export default function AuthSignup() {
  const { register, handleSubmit, errors, isValid, isSubmitting } = useSignupForm();

  return (
    <div className={styles.signup}>
      <form className={styles.container} onSubmit={handleSubmit} data-testid="signup-form">
        <h1 className={styles.title}>회원가입</h1>

        <div className={styles.form}>
          <div className={styles.inputGroup}>
            <label className={styles.label}>이메일</label>
            <Input
              variant="primary"
              size="medium"
              theme="light"
              type="email"
              placeholder="이메일을 입력하세요"
              className={styles.input}
              data-testid="email-input"
              {...register("email")}
            />
            {errors.email && (
              <span className={styles.error}>{errors.email.message}</span>
            )}
          </div>

          <div className={styles.inputGroup}>
            <label className={styles.label}>비밀번호</label>
            <Input
              variant="primary"
              size="medium"
              theme="light"
              type="password"
              placeholder="비밀번호를 입력하세요"
              className={styles.input}
              data-testid="password-input"
              {...register("password")}
            />
            {errors.password && (
              <span className={styles.error}>{errors.password.message}</span>
            )}
          </div>

          <div className={styles.inputGroup}>
            <label className={styles.label}>비밀번호 재입력</label>
            <Input
              variant="primary"
              size="medium"
              theme="light"
              type="password"
              placeholder="비밀번호를 다시 입력하세요"
              className={styles.input}
              data-testid="password-confirm-input"
              {...register("passwordConfirm")}
            />
            {errors.passwordConfirm && (
              <span className={styles.error}>{errors.passwordConfirm.message}</span>
            )}
          </div>

          <div className={styles.inputGroup}>
            <label className={styles.label}>이름</label>
            <Input
              variant="primary"
              size="medium"
              theme="light"
              type="text"
              placeholder="이름을 입력하세요"
              className={styles.input}
              data-testid="name-input"
              {...register("name")}
            />
            {errors.name && (
              <span className={styles.error}>{errors.name.message}</span>
            )}
          </div>

          <Button
            variant="primary"
            size="medium"
            theme="light"
            className={styles.submitButton}
            disabled={!isValid || isSubmitting}
            data-testid="submit-button"
            type="submit"
          >
            {isSubmitting ? "가입 중..." : "회원가입"}
          </Button>

          <Link href="/auth/login" className={styles.loginLink}>
            이미 계정이 있으신가요? 로그인
          </Link>
        </div>
      </form>
    </div>
  );
}

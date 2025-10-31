"use client";

import Link from "next/link";
import styles from "./styles.module.css";
import Input from "@/commons/components/input";
import Button from "@/commons/components/button";
import { useLoginForm } from "./hooks/index.form.hook";

export default function AuthLogin() {
  const { register, handleSubmit, errors, isValid, isSubmitting } = useLoginForm();

  return (
    <div className={styles.login}>
      <form className={styles.container} onSubmit={handleSubmit} data-testid="login-form">
        <h1 className={styles.title}>로그인</h1>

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

          <Button
            variant="primary"
            size="medium"
            theme="light"
            className={styles.submitButton}
            disabled={!isValid || isSubmitting}
            data-testid="submit-button"
            type="submit"
          >
            {isSubmitting ? "로그인 중..." : "로그인"}
          </Button>

          <Link href="/auth/signup" className={styles.signupLink}>
            계정이 없으신가요? 회원가입
          </Link>
        </div>
      </form>
    </div>
  );
}

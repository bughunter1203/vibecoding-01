"use client";

import Link from "next/link";
import styles from "./styles.module.css";
import Input from "@/commons/components/input";
import Button from "@/commons/components/button";

export default function AuthLogin() {
  return (
    <div className={styles.login}>
      <div className={styles.container}>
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
            />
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
            />
          </div>

          <Button
            variant="primary"
            size="medium"
            theme="light"
            className={styles.submitButton}
          >
            로그인
          </Button>

          <Link href="/auth/signup" className={styles.signupLink}>
            계정이 없으신가요? 회원가입
          </Link>
        </div>
      </div>
    </div>
  );
}

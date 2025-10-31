import { test, expect } from "@playwright/test";

test.describe("AuthSignup - 회원가입 폼", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/auth/signup");
    await page.waitForSelector("[data-testid=\"signup-form\"]");
  });

  test("모든 필드 입력 완료 시 회원가입 버튼 활성화", async ({ page }) => {
    // 버튼 초기 비활성화 확인
    const submitButton = page.locator("[data-testid=\"submit-button\"]");
    await expect(submitButton).toBeDisabled();

    // 모든 필드 입력
    await page.locator("[data-testid=\"email-input\"]").fill("test@test.com");
    await page.locator("[data-testid=\"password-input\"]").fill("password123");
    await page.locator("[data-testid=\"password-confirm-input\"]").fill("password123");
    await page.locator("[data-testid=\"name-input\"]").fill("홍길동");

    // 버튼 활성화 확인
    await expect(submitButton).toBeEnabled();
  });

  test("이메일 형식 검증", async ({ page }) => {
    await page.locator("[data-testid=\"email-input\"]").fill("잘못된이메일");
    await page.locator("[data-testid=\"password-input\"]").fill("password123");

    const submitButton = page.locator("[data-testid=\"submit-button\"]");
    await expect(submitButton).toBeDisabled();
  });

  test("비밀번호 재입력 불일치 시 버튼 비활성화", async ({ page }) => {
    await page.locator("[data-testid=\"email-input\"]").fill("test@test.com");
    await page.locator("[data-testid=\"password-input\"]").fill("password123");
    await page.locator("[data-testid=\"password-confirm-input\"]").fill("다른비밀번호");
    await page.locator("[data-testid=\"name-input\"]").fill("홍길동");

    const submitButton = page.locator("[data-testid=\"submit-button\"]");
    await expect(submitButton).toBeDisabled();
  });

  test("회원가입 성공 시 가입완료 모달 표시", async ({ page }) => {
    // GraphQL API 성공 모킹
    await page.route("**/graphql", (route) => {
      route.fulfill({
        status: 200,
        contentType: "application/json",
        body: JSON.stringify({
          data: {
            createUser: {
              id: "1",
              email: "test@test.com",
              name: "홍길동",
            },
          },
        }),
      });
    });

    // 폼 입력
    await page.locator("[data-testid=\"email-input\"]").fill("test@test.com");
    await page.locator("[data-testid=\"password-input\"]").fill("password123");
    await page.locator("[data-testid=\"password-confirm-input\"]").fill("password123");
    await page.locator("[data-testid=\"name-input\"]").fill("홍길동");

    // 회원가입 버튼 클릭
    const submitButton = page.locator("[data-testid=\"submit-button\"]");
    await submitButton.click();

    // 가입완료 모달 확인
    const successModal = page.locator("[data-testid=\"success-modal\"]");
    await expect(successModal).toBeVisible({ timeout: 2000 });
  });

  test("가입완료 모달 확인 버튼 클릭 시 로그인페이지 이동", async ({ page }) => {
    // API 모킹
    await page.route("**/graphql", (route) => {
      route.fulfill({
        status: 200,
        contentType: "application/json",
        body: JSON.stringify({
          data: { createUser: { id: "1" } },
        }),
      });
    });

    // 폼 입력 및 제출
    await page.locator("[data-testid=\"email-input\"]").fill("test@test.com");
    await page.locator("[data-testid=\"password-input\"]").fill("password123");
    await page.locator("[data-testid=\"password-confirm-input\"]").fill("password123");
    await page.locator("[data-testid=\"name-input\"]").fill("홍길동");
    await page.locator("[data-testid=\"submit-button\"]").click();

    // 모달 확인 버튼 클릭
    await page.waitForSelector("[data-testid=\"success-modal\"]", { timeout: 2000 });
    const confirmButton = page.locator("[data-testid=\"success-modal\"]").locator("button");
    await confirmButton.click();

    // 로그인페이지 이동 확인
    await page.waitForURL(/\/auth\/login$/);
    expect(page.url()).toContain("/auth/login");
  });

  test("회원가입 실패 시 실패 모달 표시", async ({ page }) => {
    // API 실패 모킹
    await page.route("**/graphql", (route) => {
      route.fulfill({
        status: 200,
        contentType: "application/json",
        body: JSON.stringify({
          errors: [{ message: "이미 존재하는 이메일입니다" }],
        }),
      });
    });

    // 폼 입력 및 제출
    await page.locator("[data-testid=\"email-input\"]").fill("test@test.com");
    await page.locator("[data-testid=\"password-input\"]").fill("password123");
    await page.locator("[data-testid=\"password-confirm-input\"]").fill("password123");
    await page.locator("[data-testid=\"name-input\"]").fill("홍길동");
    await page.locator("[data-testid=\"submit-button\"]").click();

    // 실패 모달 확인
    const errorModal = page.locator("[data-testid=\"error-modal\"]");
    await expect(errorModal).toBeVisible({ timeout: 2000 });
  });
});

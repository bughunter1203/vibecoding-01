import { test, expect } from "@playwright/test";

test.describe("AuthLogin - 로그인 폼", () => {
  test.beforeEach(async ({ page }) => {
    // 로컬스토리지 초기화
    await page.goto("/auth/login");
    await page.evaluate(() => {
      localStorage.clear();
    });
    await page.waitForSelector("[data-testid=\"login-form\"]");
  });

  test("모든 필드 입력 완료 시 로그인 버튼 활성화", async ({ page }) => {
    // 버튼 초기 비활성화 확인
    const submitButton = page.locator("[data-testid=\"submit-button\"]");
    await expect(submitButton).toBeDisabled();

    // 모든 필드 입력
    await page.locator("[data-testid=\"email-input\"]").fill("jwkim@oceansmart.ai");
    await page.locator("[data-testid=\"password-input\"]").fill("sumin_1203");

    // 버튼 활성화 확인
    await expect(submitButton).toBeEnabled();
  });

  test("이메일 '@' 포함 검증", async ({ page }) => {
    await page.locator("[data-testid=\"email-input\"]").fill("잘못된이메일");
    await page.locator("[data-testid=\"password-input\"]").fill("password");

    const submitButton = page.locator("[data-testid=\"submit-button\"]");
    await expect(submitButton).toBeDisabled();
  });

  test("로그인 성공 시 accessToken과 user 정보 로컬스토리지 저장", async ({ page }) => {
    // 실제 계정으로 로그인
    await page.locator("[data-testid=\"email-input\"]").fill("jwkim@oceansmart.ai");
    await page.locator("[data-testid=\"password-input\"]").fill("sumin_1203");

    const submitButton = page.locator("[data-testid=\"submit-button\"]");
    await submitButton.click();

    // API 요청 완료 대기 (최대 2000ms)
    await page.waitForSelector("[data-testid=\"success-modal\"]", { timeout: 2000 });

    // 로컬스토리지 확인
    const storage = await page.evaluate(() => {
      return {
        accessToken: localStorage.getItem("accessToken"),
        user: localStorage.getItem("user"),
      };
    });

    expect(storage.accessToken).toBeTruthy();
    expect(storage.user).toBeTruthy();

    // user 정보 검증
    const userData = JSON.parse(storage.user!);
    expect(userData._id).toBeTruthy();
    expect(userData.name).toBeTruthy();
  });

  test("로그인완료 모달 확인 버튼 클릭 시 일기목록 페이지 이동", async ({ page }) => {
    // 로그인
    await page.locator("[data-testid=\"email-input\"]").fill("jwkim@oceansmart.ai");
    await page.locator("[data-testid=\"password-input\"]").fill("sumin_1203");
    await page.locator("[data-testid=\"submit-button\"]").click();

    // 성공 모달 대기
    await page.waitForSelector("[data-testid=\"success-modal\"]", { timeout: 2000 });

    // 확인 버튼 클릭
    const confirmButton = page.locator("[data-testid=\"success-modal\"]").locator("button");
    await confirmButton.click();

    // 일기목록 페이지 이동 확인
    await page.waitForURL(/\/diaries$/);
    expect(page.url()).toContain("/diaries");

    // 모든 모달 닫혔는지 확인
    const modals = page.locator("[data-testid^=\"modal-overlay-\"]");
    const count = await modals.count();
    expect(count).toBe(0);
  });

  test("로그인 실패 시 실패 모달 표시", async ({ page }) => {
    // API 실패 모킹
    await page.route("**/graphql", (route) => {
      const request = route.request();
      const postData = request.postData();

      if (postData?.includes("loginUser")) {
        route.fulfill({
          status: 200,
          contentType: "application/json",
          body: JSON.stringify({
            errors: [{ message: "이메일 또는 비밀번호가 올바르지 않습니다" }],
          }),
        });
      } else {
        route.continue();
      }
    });

    // 잘못된 로그인 시도
    await page.locator("[data-testid=\"email-input\"]").fill("wrong@email.com");
    await page.locator("[data-testid=\"password-input\"]").fill("wrongpassword");
    await page.locator("[data-testid=\"submit-button\"]").click();

    // 실패 모달 확인
    const errorModal = page.locator("[data-testid=\"error-modal\"]");
    await expect(errorModal).toBeVisible({ timeout: 2000 });
  });

  test("로그인실패 모달 확인 버튼 클릭 시 페이지 이동 없음", async ({ page }) => {
    // API 실패 모킹
    await page.route("**/graphql", (route) => {
      const request = route.request();
      const postData = request.postData();

      if (postData?.includes("loginUser")) {
        route.fulfill({
          status: 200,
          contentType: "application/json",
          body: JSON.stringify({
            errors: [{ message: "로그인 실패" }],
          }),
        });
      } else {
        route.continue();
      }
    });

    const currentUrl = page.url();

    // 로그인 시도
    await page.locator("[data-testid=\"email-input\"]").fill("test@test.com");
    await page.locator("[data-testid=\"password-input\"]").fill("password");
    await page.locator("[data-testid=\"submit-button\"]").click();

    // 실패 모달 확인 버튼 클릭
    await page.waitForSelector("[data-testid=\"error-modal\"]", { timeout: 2000 });
    const confirmButton = page.locator("[data-testid=\"error-modal\"]").locator("button");
    await confirmButton.click();

    // URL이 변경되지 않았는지 확인
    expect(page.url()).toBe(currentUrl);
  });
});

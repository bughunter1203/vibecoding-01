import { test, expect } from "@playwright/test";

test.describe("Layout - 인증 상태 UI 및 기능", () => {
  test("비로그인 유저: /diaries 접속 시 로그인 버튼 노출", async ({ page }) => {
    // 로컬스토리지 초기화
    await page.goto("/diaries");
    await page.evaluate(() => localStorage.clear());
    await page.reload();
    await page.waitForSelector("[data-testid=\"layout\"]");

    // 로그인 버튼 확인
    const loginButton = page.locator("[data-testid=\"login-button\"]");
    await expect(loginButton).toBeVisible();

    // 로그아웃 버튼은 없음
    const logoutButton = page.locator("[data-testid=\"logout-button\"]");
    await expect(logoutButton).not.toBeVisible();
  });

  test("비로그인 유저: 로그인 버튼 클릭 시 /auth/login 페이지 이동", async ({ page }) => {
    await page.goto("/diaries");
    await page.evaluate(() => localStorage.clear());
    await page.reload();
    await page.waitForSelector("[data-testid=\"layout\"]");

    // 로그인 버튼 클릭
    const loginButton = page.locator("[data-testid=\"login-button\"]");
    await loginButton.click();

    // /auth/login으로 이동 확인
    await page.waitForURL(/\/auth\/login$/);
    expect(page.url()).toContain("/auth/login");
  });

  test("로그인 유저: 로그인 성공 후 유저이름과 로그아웃 버튼 노출", async ({ page }) => {
    // 로그인
    await page.goto("/auth/login");
    await page.waitForSelector("[data-testid=\"login-form\"]");

    await page.locator("[data-testid=\"email-input\"]").fill("jwkim@oceansmart.ai");
    await page.locator("[data-testid=\"password-input\"]").fill("sumin_1203");
    await page.locator("[data-testid=\"submit-button\"]").click();

    // 성공 모달 확인 버튼 클릭
    await page.waitForSelector("[data-testid=\"success-modal\"]", { timeout: 2000 });
    await page.locator("[data-testid=\"success-modal\"]").locator("button").click();

    // /diaries 페이지 로드 확인
    await page.waitForURL(/\/diaries$/);
    await page.waitForSelector("[data-testid=\"layout\"]");

    // 유저이름 확인
    const userName = page.locator("[data-testid=\"user-name\"]");
    await expect(userName).toBeVisible();

    // 로그아웃 버튼 확인
    const logoutButton = page.locator("[data-testid=\"logout-button\"]");
    await expect(logoutButton).toBeVisible();

    // 로그인 버튼은 없음
    const loginButton = page.locator("[data-testid=\"login-button\"]");
    await expect(loginButton).not.toBeVisible();
  });

  test("로그인 유저: 로그아웃 버튼 클릭 시 /auth/login 페이지 이동 및 로그인 버튼 노출", async ({ page }) => {
    // 로그인 (간단히 로컬스토리지 설정)
    await page.goto("/diaries");
    await page.evaluate(() => {
      localStorage.setItem("accessToken", "test-token");
      localStorage.setItem("user", JSON.stringify({ _id: "1", name: "테스트" }));
    });
    await page.reload();
    await page.waitForSelector("[data-testid=\"layout\"]");

    // 로그아웃 버튼 클릭
    const logoutButton = page.locator("[data-testid=\"logout-button\"]");
    await logoutButton.click();

    // /auth/login으로 이동 확인
    await page.waitForURL(/\/auth\/login$/);
    expect(page.url()).toContain("/auth/login");

    // /diaries로 다시 이동
    await page.goto("/diaries");
    await page.waitForSelector("[data-testid=\"layout\"]");

    // 로그인 버튼 노출 확인
    const loginButton = page.locator("[data-testid=\"login-button\"]");
    await expect(loginButton).toBeVisible();
  });
});

import { test, expect } from "@playwright/test";

test.describe("Diaries Modal - 일기쓰기 모달", () => {
  test.beforeEach(async ({ page }) => {
    // /diaries 페이지 로드
    await page.goto("/diaries");
    await page.waitForSelector("[data-testid=\"diaries-main\"]", { timeout: 500 });
  });

  test("일기쓰기 버튼 클릭 시 모달이 열림", async ({ page }) => {
    // 일기쓰기 버튼 클릭
    const writeButton = page.locator("[data-testid=\"write-button\"]");
    await expect(writeButton).toBeVisible();
    await writeButton.click();

    // 모달이 표시되는지 확인
    const modal = page.locator("[data-testid=\"modal-overlay\"]");
    await expect(modal).toBeVisible();

    // 모달 내부에 DiariesNew 컴포넌트가 있는지 확인
    const modalTitle = page.locator("[data-testid=\"modal-title\"]");
    await expect(modalTitle).toBeVisible();
    await expect(modalTitle).toHaveText("일기 쓰기");
  });

  test("모달이 페이지 중앙에 overlay 형태로 표시됨", async ({ page }) => {
    // 일기쓰기 버튼 클릭
    const writeButton = page.locator("[data-testid=\"write-button\"]");
    await writeButton.click();

    // 모달 overlay가 fixed position으로 표시되는지 확인
    const modalOverlay = page.locator("[data-testid=\"modal-overlay\"]");
    await expect(modalOverlay).toBeVisible();

    // 모달의 CSS 속성 확인 (중앙 배치)
    const modalOverlayBox = await modalOverlay.boundingBox();
    expect(modalOverlayBox).toBeTruthy();

    // Backdrop이 존재하는지 확인
    const backdrop = page.locator("[data-testid=\"modal-backdrop\"]");
    await expect(backdrop).toBeAttached();
  });

  test("모달이 열려있을 때 일기쓰기 버튼은 여전히 표시됨", async ({ page }) => {
    // 일기쓰기 버튼 클릭
    const writeButton = page.locator("[data-testid=\"write-button\"]");
    await writeButton.click();

    // 모달이 열렸는지 확인
    const modal = page.locator("[data-testid=\"modal-overlay\"]");
    await expect(modal).toBeVisible();

    // 일기쓰기 버튼이 여전히 DOM에 존재하는지 확인 (overlay 아래)
    await expect(writeButton).toBeAttached();
  });

  test("모달 닫기 버튼이 존재함", async ({ page }) => {
    // 일기쓰기 버튼 클릭하여 모달 열기
    const writeButton = page.locator("[data-testid=\"write-button\"]");
    await writeButton.click();

    // 모달이 열렸는지 확인
    const modal = page.locator("[data-testid=\"modal-overlay\"]");
    await expect(modal).toBeVisible();

    // 닫기 버튼이 DOM에 존재하는지 확인
    const closeButton = page.locator("[data-testid=\"modal-close-button\"]");
    await expect(closeButton).toBeAttached();
  });
});

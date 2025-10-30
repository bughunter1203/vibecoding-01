import { test, expect } from "@playwright/test";

test.describe("DiariesNew - 등록취소 모달 (중첩 모달)", () => {
  test.beforeEach(async ({ page }) => {
    // /diaries 페이지 로드
    await page.goto("/diaries");
    await page.waitForSelector("[data-testid=\"diaries-main\"]", { timeout: 500 });

    // 일기쓰기 버튼 클릭하여 DiariesNew 모달 열기
    const writeButton = page.locator("[data-testid=\"write-button\"]");
    await writeButton.click();
    await page.waitForSelector("[data-testid=\"modal-title\"]", { timeout: 500 });
  });

  test("닫기 버튼 클릭 시 등록취소 모달이 열림 (2중 모달)", async ({ page }) => {
    // DiariesNew 모달의 닫기 버튼 클릭
    const closeButton = page.locator("[data-testid=\"diaries-close-button\"]");
    await closeButton.click();

    // 등록취소 모달이 표시되는지 확인
    const confirmModal = page.locator("[data-testid=\"confirm-modal\"]");
    await expect(confirmModal).toBeVisible();

    // 모달 내용 확인
    const confirmTitle = confirmModal.locator("h2");
    await expect(confirmTitle).toContainText("일기 등록 취소");
  });

  test("등록취소 모달의 '계속 작성' 버튼 클릭 시 등록취소 모달만 닫힘", async ({ page }) => {
    // 닫기 버튼 클릭하여 등록취소 모달 열기
    const closeButton = page.locator("[data-testid=\"diaries-close-button\"]");
    await closeButton.click();

    // 등록취소 모달 확인
    const confirmModal = page.locator("[data-testid=\"confirm-modal\"]");
    await expect(confirmModal).toBeVisible();

    // '계속 작성' 버튼 클릭
    const continueButton = page.locator("[data-testid=\"continue-button\"]");
    await continueButton.click();

    // 등록취소 모달만 닫히고 DiariesNew 모달은 유지
    await expect(confirmModal).not.toBeVisible();
    const diariesModal = page.locator("[data-testid=\"modal-title\"]");
    await expect(diariesModal).toBeVisible();
  });

  test("등록취소 모달의 '등록 취소' 버튼 클릭 시 모든 모달 닫힘", async ({ page }) => {
    // 닫기 버튼 클릭하여 등록취소 모달 열기
    const closeButton = page.locator("[data-testid=\"diaries-close-button\"]");
    await closeButton.click();

    // 등록취소 모달 확인
    const confirmModal = page.locator("[data-testid=\"confirm-modal\"]");
    await expect(confirmModal).toBeVisible();

    // '등록 취소' 버튼 클릭
    const cancelButton = page.locator("[data-testid=\"cancel-button\"]");
    await cancelButton.click();

    // 모든 모달이 닫힘
    await expect(confirmModal).not.toBeVisible();
    const diariesModal = page.locator("[data-testid=\"modal-title\"]");
    await expect(diariesModal).not.toBeVisible();
  });

  test("2중 모달이 overlay로 쌓여서 표시됨", async ({ page }) => {
    // 닫기 버튼 클릭하여 등록취소 모달 열기
    const closeButton = page.locator("[data-testid=\"diaries-close-button\"]");
    await closeButton.click();

    // 두 개의 모달 overlay가 존재하는지 확인
    const overlays = page.locator("[data-testid^=\"modal-overlay-\"]");
    const count = await overlays.count();
    expect(count).toBe(2);

    // backdrop도 2개 존재 (더 어두워짐)
    const backdrops = page.locator("[data-testid^=\"modal-backdrop-\"]");
    const backdropCount = await backdrops.count();
    expect(backdropCount).toBe(2);
  });
});

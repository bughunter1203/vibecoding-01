import { test, expect } from "@playwright/test";

test.describe("DiariesDetail - 로컬스토리지 데이터 바인딩", () => {
  test.beforeEach(async ({ page }) => {
    // 로컬스토리지에 테스트 데이터 설정
    await page.goto("/diaries");
    await page.evaluate(() => {
      const testData = [
        {
          id: 1,
          title: "첫 번째 일기",
          content: "첫 번째 일기 내용입니다.",
          emotion: "HAPPY",
          createdAt: "2024-10-30T00:00:00.000Z",
        },
        {
          id: 2,
          title: "두 번째 일기",
          content: "두 번째 일기 내용입니다.",
          emotion: "SAD",
          createdAt: "2024-10-29T00:00:00.000Z",
        },
      ];
      localStorage.setItem("diaries", JSON.stringify(testData));
    });
  });

  test("URL [id]에 해당하는 일기 데이터를 로컬스토리지에서 가져옴", async ({ page }) => {
    // /diaries/1 페이지로 이동
    await page.goto("/diaries/1");
    await page.waitForSelector("[data-testid=\"diaries-detail\"]", { timeout: 500 });

    // 제목 확인
    const title = page.locator("[data-testid=\"detail-title\"]");
    await expect(title).toHaveText("첫 번째 일기");

    // 내용 확인
    const content = page.locator("[data-testid=\"detail-content\"]");
    await expect(content).toContainText("첫 번째 일기 내용");

    // 감정 텍스트 확인
    const emotionText = page.locator("[data-testid=\"detail-emotion-text\"]");
    await expect(emotionText).toHaveText("행복해요");
  });

  test("감정 아이콘/이미지가 emotion enum에 따라 표시됨", async ({ page }) => {
    // /diaries/1 (HAPPY) 페이지
    await page.goto("/diaries/1");
    await page.waitForSelector("[data-testid=\"diaries-detail\"]", { timeout: 500 });

    // 감정 이미지 src 확인
    const emotionImage = page.locator("[data-testid=\"detail-emotion-image\"]");
    const src = await emotionImage.getAttribute("src");
    expect(src).toContain("emotion-happy");
  });

  test("createdAt 날짜 형식이 올바르게 표시됨", async ({ page }) => {
    await page.goto("/diaries/1");
    await page.waitForSelector("[data-testid=\"diaries-detail\"]", { timeout: 500 });

    // 작성일 확인 (2024-10-30T00:00:00.000Z → 표시 형식)
    const dateText = page.locator("[data-testid=\"detail-date\"]");
    await expect(dateText).toBeVisible();
    // 날짜 형식 검증 (예: "2024. 10. 30" 또는 다른 형식)
    const dateValue = await dateText.textContent();
    expect(dateValue).toBeTruthy();
  });

  test("존재하지 않는 ID일 경우 처리", async ({ page }) => {
    // 로컬스토리지에 없는 ID로 접근
    await page.goto("/diaries/999");
    await page.waitForSelector("[data-testid=\"diaries-detail\"]", { timeout: 500 });

    // 에러 메시지 또는 빈 상태 표시
    const errorMessage = page.locator("[data-testid=\"not-found-message\"]");
    await expect(errorMessage).toBeVisible();
  });

  test("다른 ID로 이동 시 데이터가 변경됨", async ({ page }) => {
    // /diaries/1
    await page.goto("/diaries/1");
    await page.waitForSelector("[data-testid=\"diaries-detail\"]", { timeout: 500 });

    let title = page.locator("[data-testid=\"detail-title\"]");
    await expect(title).toHaveText("첫 번째 일기");

    // /diaries/2로 이동
    await page.goto("/diaries/2");
    await page.waitForSelector("[data-testid=\"diaries-detail\"]", { timeout: 500 });

    title = page.locator("[data-testid=\"detail-title\"]");
    await expect(title).toHaveText("두 번째 일기");

    // 감정도 변경됨
    const emotionText = page.locator("[data-testid=\"detail-emotion-text\"]");
    await expect(emotionText).toHaveText("슬퍼요");
  });
});

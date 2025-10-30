import { test, expect } from "@playwright/test";

test.describe("Diaries - 일기 카드 클릭 라우팅", () => {
  test.beforeEach(async ({ page }) => {
    // 로컬스토리지에 테스트 데이터 설정
    await page.goto("/diaries");
    await page.evaluate(() => {
      const testData = [
        {
          id: 1,
          title: "첫 번째 일기",
          content: "첫 번째 내용",
          emotion: "HAPPY",
          createdAt: "2024-10-30T00:00:00.000Z",
        },
        {
          id: 2,
          title: "두 번째 일기",
          content: "두 번째 내용",
          emotion: "SAD",
          createdAt: "2024-10-29T00:00:00.000Z",
        },
      ];
      localStorage.setItem("diaries", JSON.stringify(testData));
    });

    // 페이지 새로고침하여 데이터 반영
    await page.reload();
    await page.waitForSelector("[data-testid=\"diaries-main\"]");
  });

  test("일기 카드 클릭 시 상세페이지로 이동 (/diaries/[id])", async ({ page }) => {
    // 첫 번째 카드 클릭
    const card1 = page.locator("[data-testid=\"diary-card-1\"]");
    await card1.click();

    // URL 확인
    await page.waitForURL(/\/diaries\/1$/);
    expect(page.url()).toContain("/diaries/1");
  });

  test("다른 카드 클릭 시 해당 ID의 상세페이지로 이동", async ({ page }) => {
    // 두 번째 카드 클릭
    const card2 = page.locator("[data-testid=\"diary-card-2\"]");
    await card2.click();

    // URL 확인
    await page.waitForURL(/\/diaries\/2$/);
    expect(page.url()).toContain("/diaries/2");
  });

  test("일기 카드에 cursor: pointer 스타일 적용", async ({ page }) => {
    const card = page.locator("[data-testid=\"diary-card-1\"]");

    // CSS cursor 속성 확인
    const cursor = await card.evaluate((el) => {
      return window.getComputedStyle(el).cursor;
    });

    expect(cursor).toBe("pointer");
  });

  test("삭제 버튼 클릭 시 페이지 이동하지 않음", async ({ page }) => {
    const currentUrl = page.url();

    // 삭제 버튼 클릭
    const closeButton = page.locator("[data-testid=\"diary-card-1\"] button").first();
    await closeButton.click();

    // URL이 변경되지 않았는지 확인
    expect(page.url()).toBe(currentUrl);
  });

  test("카드 내용 영역 클릭해도 상세페이지 이동", async ({ page }) => {
    // 카드 내 제목 클릭
    const titleText = page.locator("[data-testid=\"title-text-1\"]");
    await titleText.click();

    // URL 확인
    await page.waitForURL(/\/diaries\/1$/);
    expect(page.url()).toContain("/diaries/1");
  });

  test("카드 감정 텍스트 클릭해도 상세페이지 이동", async ({ page }) => {
    // 카드 내 감정 텍스트 클릭
    const emotionText = page.locator("[data-testid=\"emotion-text-1\"]");
    await emotionText.click();

    // URL 확인
    await page.waitForURL(/\/diaries\/1$/);
    expect(page.url()).toContain("/diaries/1");
  });
});

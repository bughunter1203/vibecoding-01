import { test, expect } from "@playwright/test";

test.describe("Diaries - 로컬스토리지 데이터 바인딩", () => {
  test.beforeEach(async ({ page }) => {
    // 로컬스토리지 초기화
    await page.goto("/diaries");
    await page.evaluate(() => localStorage.clear());
  });

  test("로컬스토리지에 데이터가 있으면 일기 카드 표시", async ({ page }) => {
    // 테스트 데이터 설정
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

    // 페이지 새로고침
    await page.reload();
    await page.waitForSelector("[data-testid=\"diaries-main\"]");

    // 카드가 2개 표시되는지 확인
    const cards = page.locator("[data-testid^=\"diary-card-\"]");
    await expect(cards).toHaveCount(2);
  });

  test("감정에 따라 올바른 이미지 표시", async ({ page }) => {
    await page.evaluate(() => {
      localStorage.setItem("diaries", JSON.stringify([
        { id: 1, title: "행복", content: "내용", emotion: "HAPPY", createdAt: "2024-10-30" }
      ]));
    });

    await page.reload();
    await page.waitForSelector("[data-testid=\"diaries-main\"]");

    // 감정 이미지 확인
    const emotionImage = page.locator("[data-testid=\"diary-card-1\"] img").first();
    const src = await emotionImage.getAttribute("src");
    expect(src).toContain("emotion-happy");

    // 감정 텍스트 확인
    const emotionText = page.locator("[data-testid=\"emotion-text-1\"]");
    await expect(emotionText).toHaveText("행복해요");
  });

  test("작성일이 올바르게 표시됨", async ({ page }) => {
    await page.evaluate(() => {
      localStorage.setItem("diaries", JSON.stringify([
        { id: 1, title: "테스트", content: "내용", emotion: "SAD", createdAt: "2024-10-30T00:00:00.000Z" }
      ]));
    });

    await page.reload();
    await page.waitForSelector("[data-testid=\"diaries-main\"]");

    // 작성일 확인
    const dateText = page.locator("[data-testid=\"date-text-1\"]");
    await expect(dateText).toContainText("2024");
  });

  test("제목이 길면 ... 으로 표시", async ({ page }) => {
    await page.evaluate(() => {
      localStorage.setItem("diaries", JSON.stringify([
        {
          id: 1,
          title: "매우 긴 제목입니다 매우 긴 제목입니다 매우 긴 제목입니다 매우 긴 제목입니다",
          content: "내용",
          emotion: "ETC",
          createdAt: "2024-10-30"
        }
      ]));
    });

    await page.reload();
    await page.waitForSelector("[data-testid=\"diaries-main\"]");

    // 제목이 ellipsis로 처리되는지 확인
    const titleElement = page.locator("[data-testid=\"title-text-1\"]");
    const overflow = await titleElement.evaluate((el) => {
      const style = window.getComputedStyle(el);
      return {
        overflow: style.overflow,
        textOverflow: style.textOverflow,
        whiteSpace: style.whiteSpace,
      };
    });

    expect(overflow.textOverflow).toBe("ellipsis");
    expect(overflow.overflow).toBe("hidden");
    expect(overflow.whiteSpace).toBe("nowrap");
  });

  test("로컬스토리지가 비어있으면 빈 상태 표시", async ({ page }) => {
    // 로컬스토리지 비우기
    await page.evaluate(() => localStorage.clear());

    await page.reload();
    await page.waitForSelector("[data-testid=\"diaries-main\"]");

    // 카드가 없는지 확인
    const cards = page.locator("[data-testid^=\"diary-card-\"]");
    await expect(cards).toHaveCount(0);
  });

  test("여러 개의 일기가 올바르게 표시됨", async ({ page }) => {
    await page.evaluate(() => {
      const testData = Array.from({ length: 12 }, (_, i) => ({
        id: i + 1,
        title: `일기 ${i + 1}`,
        content: `내용 ${i + 1}`,
        emotion: ["HAPPY", "SAD", "ANGRY", "SURPRISE", "ETC"][i % 5],
        createdAt: `2024-10-${String(30 - i).padStart(2, "0")}`,
      }));
      localStorage.setItem("diaries", JSON.stringify(testData));
    });

    await page.reload();
    await page.waitForSelector("[data-testid=\"diaries-main\"]");

    // 카드가 12개 표시되는지 확인
    const cards = page.locator("[data-testid^=\"diary-card-\"]");
    await expect(cards).toHaveCount(12);
  });
});

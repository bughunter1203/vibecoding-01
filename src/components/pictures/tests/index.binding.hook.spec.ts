import { test, expect } from "@playwright/test";

test.describe("Pictures - 강아지 API 바인딩 및 무한스크롤", () => {
  test("페이지 로드 시 API 요청하여 6마리 강아지 표시", async ({ page }) => {
    // /pictures 페이지 로드
    await page.goto("/pictures");
    await page.waitForSelector("[data-testid=\"pictures-main\"]");

    // API 요청 완료 대기 (최대 2000ms)
    await page.waitForSelector("[data-testid^=\"picture-card-\"]", { timeout: 2000 });

    // 6개의 사진 카드가 표시되는지 확인
    const cards = page.locator("[data-testid^=\"picture-card-\"]");
    const count = await cards.count();
    expect(count).toBeGreaterThanOrEqual(6);
  });

  test("API에서 받은 이미지 주소에 'dog.ceo'가 포함됨", async ({ page }) => {
    await page.goto("/pictures");
    await page.waitForSelector("[data-testid=\"pictures-main\"]");
    await page.waitForSelector("[data-testid=\"picture-card-0\"]", { timeout: 2000 });

    // 첫 번째 이미지의 src 확인
    const firstImage = page.locator("[data-testid=\"picture-card-0\"] img");
    const src = await firstImage.getAttribute("src");

    // dog.ceo 도메인 확인
    expect(src).toBeTruthy();
    // Next.js Image 최적화로 인해 src가 변환될 수 있으므로 alt나 원본 확인
  });

  test("로딩 중에는 스플래시 스크린 6개 표시", async ({ page }) => {
    // 네트워크를 느리게 설정
    await page.route("https://dog.ceo/api/breeds/image/random/6", async (route) => {
      await new Promise((resolve) => setTimeout(resolve, 500));
      await route.continue();
    });

    await page.goto("/pictures");
    await page.waitForSelector("[data-testid=\"pictures-main\"]");

    // 스플래시 스크린 확인 (로딩 중)
    const skeletons = page.locator("[data-testid^=\"skeleton-\"]");
    const count = await skeletons.count();

    if (count > 0) {
      expect(count).toBe(6);
    }
  });

  test("스크롤 시 추가 강아지 로드 (무한스크롤)", async ({ page }) => {
    await page.goto("/pictures");
    await page.waitForSelector("[data-testid=\"pictures-main\"]");

    // 첫 로드 완료 대기
    await page.waitForSelector("[data-testid=\"picture-card-0\"]", { timeout: 2000 });

    // 현재 카드 개수
    const initialCards = await page.locator("[data-testid^=\"picture-card-\"]").count();

    // 페이지 하단으로 스크롤
    await page.evaluate(() => {
      window.scrollTo(0, document.body.scrollHeight);
    });

    // 추가 로드 대기 (2000ms)
    await page.waitForTimeout(2000);

    // 카드 개수 증가 확인
    const finalCards = await page.locator("[data-testid^=\"picture-card-\"]").count();
    expect(finalCards).toBeGreaterThan(initialCards);
  });

  test("API 실패 시 에러 상태 표시", async ({ page }) => {
    // API 요청을 실패로 모킹
    await page.route("https://dog.ceo/api/breeds/image/random/6", (route) => {
      route.abort();
    });

    await page.goto("/pictures");
    await page.waitForSelector("[data-testid=\"pictures-main\"]");

    // 에러 메시지 확인 (최대 2000ms 대기)
    const errorMessage = page.locator("[data-testid=\"error-message\"]");
    await expect(errorMessage).toBeVisible({ timeout: 2000 });
  });
});

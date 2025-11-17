import { test, expect } from "@playwright/test";

test.describe("Diaries - 감정 필터 기능", () => {
  // 테스트 데이터 준비
  test.beforeEach(async ({ page }) => {
    // 페이지 먼저 로드
    await page.goto("/diaries");

    // 로컬스토리지에 테스트 데이터 설정
    await page.evaluate(() => {
      const testDiaries = [
        {
          id: 1,
          title: "행복한 하루",
          content: "오늘은 정말 행복한 날이었다",
          emotion: "HAPPY",
          createdAt: "2024-01-15T00:00:00.000Z"
        },
        {
          id: 2,
          title: "슬픈 하루",
          content: "오늘은 슬픔 날이었다",
          emotion: "SAD",
          createdAt: "2024-01-16T00:00:00.000Z"
        },
        {
          id: 3,
          title: "화난 하루",
          content: "오늘은 화가 났다",
          emotion: "ANGRY",
          createdAt: "2024-01-17T00:00:00.000Z"
        },
        {
          id: 4,
          title: "놀란 하루",
          content: "오늘은 놀라운 일이 있었다",
          emotion: "SURPRISE",
          createdAt: "2024-01-18T00:00:00.000Z"
        },
        {
          id: 5,
          title: "또 행복한 하루",
          content: "또다시 행복한 날",
          emotion: "HAPPY",
          createdAt: "2024-01-19T00:00:00.000Z"
        }
      ];
      localStorage.setItem("diaries", JSON.stringify(testDiaries));
    });

    // 페이지 새로고침하여 데이터 로드
    await page.reload();
    await page.waitForSelector("[data-testid=\"diaries-main\"]");
  });

  test("페이지 로드 시 필터 선택박스에 5개 옵션 표시 (전체 + 4개 감정)", async ({ page }) => {
    // 필터 선택박스 확인
    const selectbox = page.locator("[data-testid=\"emotion-filter-selectbox\"]");
    await expect(selectbox).toBeVisible();

    // 옵션 확인
    const options = selectbox.locator("option");
    await expect(options).toHaveCount(5);

    // 각 옵션의 value와 text 확인
    const optionValues = await options.evaluateAll((opts) =>
      opts.map((opt) => ({
        value: (opt as HTMLOptionElement).value,
        text: opt.textContent,
      }))
    );

    expect(optionValues).toEqual([
      { value: "ALL", text: "전체" },
      { value: "HAPPY", text: "행복해요" },
      { value: "SAD", text: "슬퍼요" },
      { value: "SURPRISE", text: "놀랐어요" },
      { value: "ANGRY", text: "화나요" },
    ]);
  });

  test("초기 로드 시 '전체' 필터가 자동 선택되고 모든 일기 카드 표시", async ({ page }) => {
    const selectbox = page.locator("[data-testid=\"emotion-filter-selectbox\"]");
    const selectedValue = await selectbox.inputValue();
    expect(selectedValue).toBe("ALL");

    // 모든 카드 표시 확인 (5개)
    const cards = page.locator("[data-testid^=\"diary-card-\"]");
    await expect(cards).toHaveCount(5);
  });

  test("'행복해요' 필터 선택 시 행복한 일기만 표시", async ({ page }) => {
    const selectbox = page.locator("[data-testid=\"emotion-filter-selectbox\"]");
    await selectbox.selectOption("HAPPY");

    // 행복한 일기 카드만 표시 (2개)
    const cards = page.locator("[data-testid^=\"diary-card-\"]");
    await expect(cards).toHaveCount(2);

    // 첫 번째 카드가 행복한 일기인지 확인
    const firstCardEmotion = page.locator("[data-testid=\"emotion-text-1\"]");
    await expect(firstCardEmotion).toHaveText("행복해요");
  });

  test("'슬퍼요' 필터 선택 시 슬픈 일기만 표시", async ({ page }) => {
    const selectbox = page.locator("[data-testid=\"emotion-filter-selectbox\"]");
    await selectbox.selectOption("SAD");

    // 슬픈 일기 카드만 표시 (1개)
    const cards = page.locator("[data-testid^=\"diary-card-\"]");
    await expect(cards).toHaveCount(1);

    const cardEmotion = page.locator("[data-testid=\"emotion-text-2\"]");
    await expect(cardEmotion).toHaveText("슬퍼요");
  });

  test("'화나요' 필터 선택 시 화난 일기만 표시", async ({ page }) => {
    const selectbox = page.locator("[data-testid=\"emotion-filter-selectbox\"]");
    await selectbox.selectOption("ANGRY");

    // 화난 일기 카드만 표시 (1개)
    const cards = page.locator("[data-testid^=\"diary-card-\"]");
    await expect(cards).toHaveCount(1);

    const cardEmotion = page.locator("[data-testid=\"emotion-text-3\"]");
    await expect(cardEmotion).toHaveText("화나요");
  });

  test("'놀랐어요' 필터 선택 시 놀란 일기만 표시", async ({ page }) => {
    const selectbox = page.locator("[data-testid=\"emotion-filter-selectbox\"]");
    await selectbox.selectOption("SURPRISE");

    // 놀란 일기 카드만 표시 (1개)
    const cards = page.locator("[data-testid^=\"diary-card-\"]");
    await expect(cards).toHaveCount(1);

    const cardEmotion = page.locator("[data-testid=\"emotion-text-4\"]");
    await expect(cardEmotion).toHaveText("놀랐어요");
  });

  test("필터 변경 후 '전체'로 복원 시 모든 일기 표시", async ({ page }) => {
    const selectbox = page.locator("[data-testid=\"emotion-filter-selectbox\"]");

    // 행복해요 선택
    await selectbox.selectOption("HAPPY");
    let cards = page.locator("[data-testid^=\"diary-card-\"]");
    await expect(cards).toHaveCount(2);

    // 전체로 복원
    await selectbox.selectOption("ALL");
    cards = page.locator("[data-testid^=\"diary-card-\"]");
    await expect(cards).toHaveCount(5);
  });

  test("검색 + 필터 조합: '하루' 검색 후 '행복해요' 필터", async ({ page }) => {
    // 검색어 입력
    const searchbar = page.locator("[data-testid=\"search-input\"]");
    await searchbar.fill("하루");
    await searchbar.press("Enter");

    // 검색 결과 확인 (모든 일기가 '하루' 포함 - 5개)
    let cards = page.locator("[data-testid^=\"diary-card-\"]");
    await expect(cards).toHaveCount(5);

    // 행복해요 필터 적용
    const selectbox = page.locator("[data-testid=\"emotion-filter-selectbox\"]");
    await selectbox.selectOption("HAPPY");

    // 검색 결과 중 행복한 일기만 표시 (2개)
    cards = page.locator("[data-testid^=\"diary-card-\"]");
    await expect(cards).toHaveCount(2);
  });

  test("검색 + 필터 조합: '슬픈' 검색 후 '슬퍼요' 필터", async ({ page }) => {
    // 검색어 입력
    const searchbar = page.locator("[data-testid=\"search-input\"]");
    await searchbar.fill("슬픈");
    await searchbar.press("Enter");

    // 검색 결과 확인 ('슬픈' 포함 - 1개)
    let cards = page.locator("[data-testid^=\"diary-card-\"]");
    await expect(cards).toHaveCount(1);

    // 슬퍼요 필터 적용
    const selectbox = page.locator("[data-testid=\"emotion-filter-selectbox\"]");
    await selectbox.selectOption("SAD");

    // 검색 결과 중 슬픈 일기만 표시 (1개)
    cards = page.locator("[data-testid^=\"diary-card-\"]");
    await expect(cards).toHaveCount(1);
  });

  test("검색 + 필터 조합: 검색 결과 없을 때 필터 적용", async ({ page }) => {
    // 존재하지 않는 검색어 입력
    const searchbar = page.locator("[data-testid=\"search-input\"]");
    await searchbar.fill("존재하지않는일기");
    await searchbar.press("Enter");

    // 검색 결과 없음
    let cards = page.locator("[data-testid^=\"diary-card-\"]");
    await expect(cards).toHaveCount(0);

    // 필터 적용해도 여전히 없음
    const selectbox = page.locator("[data-testid=\"emotion-filter-selectbox\"]");
    await selectbox.selectOption("HAPPY");
    cards = page.locator("[data-testid^=\"diary-card-\"]");
    await expect(cards).toHaveCount(0);
  });
});

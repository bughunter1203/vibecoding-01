import { test, expect } from "@playwright/test";

test.describe("Diaries - 페이지네이션 기능", () => {
  // 테스트 데이터 준비 (25개 - 페이지네이션 테스트를 위해)
  test.beforeEach(async ({ page }) => {
    // 페이지 먼저 로드
    await page.goto("/diaries");

    // 로컬스토리지 초기화 및 테스트 데이터 설정
    await page.evaluate(() => {
      localStorage.clear();
      const testDiaries = [];
      const emotions = ["HAPPY", "SAD", "ANGRY", "SURPRISE"];
      const titles = ["행복", "슬픔", "화남", "놀람"];

      for (let i = 1; i <= 25; i++) {
        const emotionIndex = (i - 1) % 4;
        testDiaries.push({
          id: i,
          title: `${titles[emotionIndex]} 일기 ${i}`,
          content: `${i}번째 일기 내용`,
          emotion: emotions[emotionIndex],
          createdAt: `2024-01-${String(i).padStart(2, "0")}T00:00:00.000Z`,
        });
      }
      localStorage.setItem("diaries", JSON.stringify(testDiaries));
    });

    // 페이지 새로고침하여 데이터 로드
    await page.reload();
    await page.waitForSelector("[data-testid=\"diaries-main\"]");
  });

  test("페이지 로드 시 첫 페이지에 12개의 일기 카드 표시", async ({ page }) => {
    // 첫 페이지에 12개 카드 확인
    const cards = page.locator("[data-testid^=\"diary-card-\"]");
    await expect(cards).toHaveCount(12);

    // 첫 번째 카드가 ID 1인지 확인
    const firstCard = page.locator("[data-testid=\"diary-card-1\"]");
    await expect(firstCard).toBeVisible();

    // 12번째 카드가 ID 12인지 확인
    const twelfthCard = page.locator("[data-testid=\"diary-card-12\"]");
    await expect(twelfthCard).toBeVisible();
  });

  test("총 페이지 수가 올바르게 계산되고 페이지 번호 표시", async ({ page }) => {
    // 25개 데이터이므로 12개씩 나누면 3페이지
    // 페이지 번호 버튼 확인
    const page1 = page.locator("button[aria-label=\"1페이지\"]");
    const page2 = page.locator("button[aria-label=\"2페이지\"]");
    const page3 = page.locator("button[aria-label=\"3페이지\"]");

    // 각 페이지 버튼이 존재하는지 확인
    await expect(page1).toBeVisible();
    await expect(page2).toBeVisible();
    await expect(page3).toBeVisible();

    // 초기 페이지는 1페이지
    const activePage = page.locator("button[aria-current=\"page\"]");
    await expect(activePage).toHaveText("1");
  });

  test("2페이지 클릭 시 13~24번 일기 카드 표시", async ({ page }) => {
    // 2페이지 클릭
    const page2Button = page.locator("button[aria-label=\"2페이지\"]");
    await page2Button.click();

    // 2페이지에 12개 카드 확인
    const cards = page.locator("[data-testid^=\"diary-card-\"]");
    await expect(cards).toHaveCount(12);

    // 13번째 카드 확인
    const card13 = page.locator("[data-testid=\"diary-card-13\"]");
    await expect(card13).toBeVisible();

    // 24번째 카드 확인
    const card24 = page.locator("[data-testid=\"diary-card-24\"]");
    await expect(card24).toBeVisible();

    // 1번 카드는 없어야 함
    const card1 = page.locator("[data-testid=\"diary-card-1\"]");
    await expect(card1).not.toBeVisible();
  });

  test("3페이지 클릭 시 25번 일기 카드만 표시 (마지막 페이지)", async ({ page }) => {
    // 3페이지 클릭
    const page3Button = page.locator("button[aria-label=\"3페이지\"]");
    await page3Button.click();

    // 3페이지에 1개 카드 확인
    const cards = page.locator("[data-testid^=\"diary-card-\"]");
    await expect(cards).toHaveCount(1);

    // 25번째 카드 확인
    const card25 = page.locator("[data-testid=\"diary-card-25\"]");
    await expect(card25).toBeVisible();
  });

  test("현재 페이지 번호가 활성화 상태로 표시됨", async ({ page }) => {
    // 1페이지가 현재 활성화 상태
    const page1Button = page.locator("button[aria-current=\"page\"]");
    await expect(page1Button).toHaveText("1");

    // 2페이지 클릭
    const page2Button = page.locator("button[aria-label=\"2페이지\"]");
    await page2Button.click();

    // 2페이지가 현재 활성화 상태
    const activePage = page.locator("button[aria-current=\"page\"]");
    await expect(activePage).toHaveText("2");
  });

  test("이전/다음 버튼 동작 확인", async ({ page }) => {
    // 첫 페이지에서 이전 버튼 비활성화
    const prevButton = page.locator("button[aria-label=\"이전 페이지\"]");
    await expect(prevButton).toBeDisabled();

    // 다음 버튼 클릭
    const nextButton = page.locator("button[aria-label=\"다음 페이지\"]");
    await nextButton.click();

    // 2페이지로 이동 확인
    const activePage = page.locator("button[aria-current=\"page\"]");
    await expect(activePage).toHaveText("2");

    // 이전 버튼 활성화됨
    await expect(prevButton).toBeEnabled();

    // 이전 버튼 클릭
    await prevButton.click();

    // 1페이지로 돌아옴
    await expect(activePage).toHaveText("1");
  });

  test("마지막 페이지에서 다음 버튼 비활성화", async ({ page }) => {
    // 3페이지로 이동
    const page3Button = page.locator("button[aria-label=\"3페이지\"]");
    await page3Button.click();

    // 다음 버튼 비활성화 확인
    const nextButton = page.locator("button[aria-label=\"다음 페이지\"]");
    await expect(nextButton).toBeDisabled();
  });

  test("검색 시 결과에 따라 페이지네이션 변경 (검색어: '행복')", async ({ page }) => {
    // '행복' 검색 (25개 중 7개 - ID: 1,5,9,13,17,21,25)
    const searchbar = page.locator("[data-testid=\"search-input\"]");
    await searchbar.fill("행복");
    await searchbar.press("Enter");

    // 검색 결과 7개 확인 (첫 페이지에 모두 표시)
    const cards = page.locator("[data-testid^=\"diary-card-\"]");
    await expect(cards).toHaveCount(7);

    // 1페이지 버튼 확인 (7개이므로 1페이지만 있어야 함)
    const page1 = page.locator("button[aria-label=\"1페이지\"]");
    await expect(page1).toBeVisible();

    // 2페이지 버튼은 없어야 함 (7개이므로)
    const page2 = page.locator("button[aria-label=\"2페이지\"]");
    await expect(page2).not.toBeVisible();
  });

  test("필터 시 결과에 따라 페이지네이션 변경 (필터: '슬퍼요')", async ({ page }) => {
    // '슬퍼요' 필터 선택 (25개 중 6개 - ID: 2,6,10,14,18,22)
    const selectbox = page.locator("[data-testid=\"emotion-filter-selectbox\"]");
    await selectbox.selectOption("SAD");

    // 필터 결과 6개 확인 (첫 페이지에 모두 표시)
    const cards = page.locator("[data-testid^=\"diary-card-\"]");
    await expect(cards).toHaveCount(6);

    // 1페이지 버튼 확인 (6개이므로 1페이지만 있어야 함)
    const page1 = page.locator("button[aria-label=\"1페이지\"]");
    await expect(page1).toBeVisible();

    // 2페이지 버튼은 없어야 함 (6개이므로)
    const page2 = page.locator("button[aria-label=\"2페이지\"]");
    await expect(page2).not.toBeVisible();
  });

  test("검색 + 필터 조합 시 페이지네이션 변경", async ({ page }) => {
    // '일기' 검색 (모든 일기 - 25개)
    const searchbar = page.locator("[data-testid=\"search-input\"]");
    await searchbar.fill("일기");
    await searchbar.press("Enter");

    // 검색 결과 첫 페이지 12개 확인
    let cards = page.locator("[data-testid^=\"diary-card-\"]");
    await expect(cards).toHaveCount(12);

    // '화나요' 필터 추가 (25개 중 6개 - ID: 3,7,11,15,19,23)
    const selectbox = page.locator("[data-testid=\"emotion-filter-selectbox\"]");
    await selectbox.selectOption("ANGRY");

    // 필터 결과 6개 확인 (첫 페이지에 모두 표시)
    cards = page.locator("[data-testid^=\"diary-card-\"]");
    await expect(cards).toHaveCount(6);

    // 1페이지 버튼 확인 (6개이므로 1페이지만 있어야 함)
    const page1 = page.locator("button[aria-label=\"1페이지\"]");
    await expect(page1).toBeVisible();

    // 2페이지 버튼은 없어야 함 (6개이므로)
    const page2 = page.locator("button[aria-label=\"2페이지\"]");
    await expect(page2).not.toBeVisible();
  });

  test("필터 변경 시 페이지가 1페이지로 초기화", async ({ page }) => {
    // 2페이지로 이동
    const page2Button = page.locator("button[aria-label=\"2페이지\"]");
    await page2Button.click();

    // 2페이지 확인
    let activePage = page.locator("button[aria-current=\"page\"]");
    await expect(activePage).toHaveText("2");

    // 필터 변경
    const selectbox = page.locator("[data-testid=\"emotion-filter-selectbox\"]");
    await selectbox.selectOption("HAPPY");

    // 1페이지로 초기화 확인
    activePage = page.locator("button[aria-current=\"page\"]");
    await expect(activePage).toHaveText("1");
  });

  test("검색 시 페이지가 1페이지로 초기화", async ({ page }) => {
    // 2페이지로 이동
    const page2Button = page.locator("button[aria-label=\"2페이지\"]");
    await page2Button.click();

    // 2페이지 확인
    let activePage = page.locator("button[aria-current=\"page\"]");
    await expect(activePage).toHaveText("2");

    // 검색
    const searchbar = page.locator("[data-testid=\"search-input\"]");
    await searchbar.fill("행복");
    await searchbar.press("Enter");

    // 1페이지로 초기화 확인
    activePage = page.locator("button[aria-current=\"page\"]");
    await expect(activePage).toHaveText("1");
  });
});

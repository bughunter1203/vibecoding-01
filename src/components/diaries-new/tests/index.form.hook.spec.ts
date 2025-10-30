import { test, expect } from "@playwright/test";

test.describe("DiariesNew - 일기쓰기 폼 등록", () => {
  test.beforeEach(async ({ page }) => {
    // 로컬스토리지 초기화
    await page.goto("/diaries");
    await page.evaluate(() => localStorage.clear());

    // /diaries 페이지 로드 후 일기쓰기 버튼 클릭
    await page.waitForSelector("[data-testid=\"diaries-main\"]", { timeout: 500 });
    const writeButton = page.locator("[data-testid=\"write-button\"]");
    await writeButton.click();
    await page.waitForSelector("[data-testid=\"modal-title\"]", { timeout: 500 });
  });

  test("모든 입력이 완료되면 등록하기 버튼 활성화", async ({ page }) => {
    // 등록하기 버튼 초기 상태 확인 (비활성화)
    const submitButton = page.locator("[data-testid=\"submit-button\"]");
    await expect(submitButton).toBeDisabled();

    // 감정 선택 (기본값 HAPPY 선택되어 있음)
    // 제목 입력
    const titleInput = page.locator("[data-testid=\"title-input\"]");
    await titleInput.fill("테스트 일기 제목");

    // 내용 입력
    const contentInput = page.locator("[data-testid=\"content-input\"]");
    await contentInput.fill("테스트 일기 내용입니다.");

    // 등록하기 버튼 활성화 확인
    await expect(submitButton).toBeEnabled();
  });

  test("등록하기 버튼 클릭 시 로컬스토리지에 저장 (새 배열)", async ({ page }) => {
    // 폼 입력
    await page.locator("[data-testid=\"title-input\"]").fill("첫 번째 일기");
    await page.locator("[data-testid=\"content-input\"]").fill("첫 번째 내용");

    // 등록하기 버튼 클릭
    const submitButton = page.locator("[data-testid=\"submit-button\"]");
    await submitButton.click();

    // 로컬스토리지 확인
    const diariesData = await page.evaluate(() => {
      const data = localStorage.getItem("diaries");
      return data ? JSON.parse(data) : null;
    });

    expect(diariesData).toBeTruthy();
    expect(diariesData).toHaveLength(1);
    expect(diariesData[0]).toMatchObject({
      id: 1,
      title: "첫 번째 일기",
      content: "첫 번째 내용",
      emotion: "HAPPY",
    });
    expect(diariesData[0].createdAt).toBeTruthy();
  });

  test("등록하기 버튼 클릭 시 기존 배열에 추가 (id 증가)", async ({ page }) => {
    // 기존 데이터 설정
    await page.evaluate(() => {
      localStorage.setItem("diaries", JSON.stringify([
        { id: 5, title: "기존", content: "기존", emotion: "SAD", createdAt: "2024-01-01" }
      ]));
    });

    // 페이지 새로고침하여 일기쓰기 모달 다시 열기
    await page.goto("/diaries");
    await page.locator("[data-testid=\"write-button\"]").click();
    await page.waitForSelector("[data-testid=\"modal-title\"]", { timeout: 500 });

    // 폼 입력
    await page.locator("[data-testid=\"title-input\"]").fill("새 일기");
    await page.locator("[data-testid=\"content-input\"]").fill("새 내용");

    // 등록하기 버튼 클릭
    await page.locator("[data-testid=\"submit-button\"]").click();

    // 로컬스토리지 확인
    const diariesData = await page.evaluate(() => {
      const data = localStorage.getItem("diaries");
      return data ? JSON.parse(data) : null;
    });

    expect(diariesData).toHaveLength(2);
    expect(diariesData[1]).toMatchObject({
      id: 6,  // 5 + 1
      title: "새 일기",
      content: "새 내용",
    });
  });

  test("등록 완료 시 등록완료 모달 표시", async ({ page }) => {
    // 폼 입력
    await page.locator("[data-testid=\"title-input\"]").fill("테스트");
    await page.locator("[data-testid=\"content-input\"]").fill("테스트 내용");

    // 등록하기 클릭
    await page.locator("[data-testid=\"submit-button\"]").click();

    // 등록완료 모달 확인
    const successModal = page.locator("[data-testid=\"success-modal\"]");
    await expect(successModal).toBeVisible();

    // 모달 내용 확인
    const modalTitle = successModal.locator("h2");
    await expect(modalTitle).toContainText("일기 등록 완료");
  });

  test("등록완료 모달의 확인 버튼 클릭 시 상세페이지로 이동 및 모든 모달 닫힘", async ({ page }) => {
    // 폼 입력 및 등록
    await page.locator("[data-testid=\"title-input\"]").fill("테스트");
    await page.locator("[data-testid=\"content-input\"]").fill("테스트 내용");
    await page.locator("[data-testid=\"submit-button\"]").click();

    // 등록완료 모달의 확인 버튼 클릭
    const confirmButton = page.locator("[data-testid=\"success-modal\"]").locator("button");
    await confirmButton.click();

    // URL 확인 (상세페이지로 이동)
    await page.waitForURL(/\/diaries\/\d+/, { timeout: 500 });
    const url = page.url();
    expect(url).toMatch(/\/diaries\/1$/);

    // 모든 모달이 닫혔는지 확인
    const modals = page.locator("[data-testid^=\"modal-overlay-\"]");
    const count = await modals.count();
    expect(count).toBe(0);
  });

  test("제목 미입력 시 등록하기 버튼 비활성화", async ({ page }) => {
    // 내용만 입력
    await page.locator("[data-testid=\"content-input\"]").fill("내용만 입력");

    // 등록하기 버튼 비활성화 확인
    const submitButton = page.locator("[data-testid=\"submit-button\"]");
    await expect(submitButton).toBeDisabled();
  });

  test("내용 미입력 시 등록하기 버튼 비활성화", async ({ page }) => {
    // 제목만 입력
    await page.locator("[data-testid=\"title-input\"]").fill("제목만 입력");

    // 등록하기 버튼 비활성화 확인
    const submitButton = page.locator("[data-testid=\"submit-button\"]");
    await expect(submitButton).toBeDisabled();
  });
});

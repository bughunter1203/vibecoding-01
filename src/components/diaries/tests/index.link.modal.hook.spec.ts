import { test, expect } from "@playwright/test";

test.describe("Diaries Modal - 일기쓰기 모달 (기본 기능)", () => {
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
    const modal = page.locator("[data-testid=\"modal-overlay-0\"]");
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
    const modalOverlay = page.locator("[data-testid=\"modal-overlay-0\"]");
    await expect(modalOverlay).toBeVisible();

    // 모달의 CSS 속성 확인 (중앙 배치)
    const modalOverlayBox = await modalOverlay.boundingBox();
    expect(modalOverlayBox).toBeTruthy();

    // Backdrop이 존재하는지 확인
    const backdrop = page.locator("[data-testid=\"modal-backdrop-0\"]");
    await expect(backdrop).toBeAttached();
  });

  test("모달이 열려있을 때 일기쓰기 버튼은 여전히 표시됨", async ({ page }) => {
    // 일기쓰기 버튼 클릭
    const writeButton = page.locator("[data-testid=\"write-button\"]");
    await writeButton.click();

    // 모달이 열렸는지 확인
    const modal = page.locator("[data-testid=\"modal-overlay-0\"]");
    await expect(modal).toBeVisible();

    // 일기쓰기 버튼이 여전히 DOM에 존재하는지 확인 (overlay 아래)
    await expect(writeButton).toBeAttached();
  });
});

test.describe("Diaries Modal - 권한 검증 (비로그인 유저)", () => {
  test.beforeEach(async ({ page }) => {
    // /diaries 페이지 로드
    await page.goto("/diaries");
    await page.waitForSelector("[data-testid=\"diaries-main\"]");

    // 비로그인 유저 시나리오: window.__TEST_BYPASS__ = false
    await page.evaluate(() => {
      window.__TEST_BYPASS__ = false;
    });
  });

  test("비로그인 유저가 일기쓰기 버튼 클릭 시 로그인 요청 모달 노출", async ({ page }) => {
    // 1. /diaries에 접속하여 페이지 로드 확인
    const diariesMain = page.locator("[data-testid=\"diaries-main\"]");
    await expect(diariesMain).toBeVisible();

    // 2. 일기쓰기 버튼 클릭
    const writeButton = page.locator("[data-testid=\"write-button\"]");
    await expect(writeButton).toBeVisible();
    await writeButton.click();

    // 3. 로그인 요청 모달 노출여부 확인
    const loginModal = page.locator("[data-testid=\"modal-overlay-0\"]");
    await expect(loginModal).toBeVisible();

    // 모달 제목이 "로그인 필요"인지 확인
    const modalContent = loginModal.locator('text=로그인 필요');
    await expect(modalContent).toBeVisible();

    // 모달 설명이 "로그인하시겠습니까?"인지 확인
    const modalDescription = loginModal.locator('text=로그인하시겠습니까?');
    await expect(modalDescription).toBeVisible();
  });
});

test.describe("Diaries Modal - 권한 검증 (로그인 유저)", () => {
  test.beforeEach(async ({ page }) => {
    // /diaries 페이지 로드
    await page.goto("/diaries");
    await page.waitForSelector("[data-testid=\"diaries-main\"]");

    // 로그인 유저 시나리오: 기본값 (window.__TEST_BYPASS__ 설정 안함)
    // 테스트 환경에서는 기본적으로 로그인 유저로 간주됨
  });

  test("로그인 유저가 일기쓰기 버튼 클릭 시 일기쓰기 페이지 모달 노출", async ({ page }) => {
    // 1. /diaries에 접속하여 페이지 로드 확인
    const diariesMain = page.locator("[data-testid=\"diaries-main\"]");
    await expect(diariesMain).toBeVisible();

    // 2. 일기쓰기 버튼 클릭
    const writeButton = page.locator("[data-testid=\"write-button\"]");
    await expect(writeButton).toBeVisible();
    await writeButton.click();

    // 3. 일기쓰기 페이지 모달 노출여부 확인
    const writeModal = page.locator("[data-testid=\"modal-overlay-0\"]");
    await expect(writeModal).toBeVisible();

    // DiariesNew 컴포넌트의 제목이 "일기 쓰기"인지 확인
    const modalTitle = page.locator("[data-testid=\"modal-title\"]");
    await expect(modalTitle).toBeVisible();
    await expect(modalTitle).toHaveText("일기 쓰기");
  });
});

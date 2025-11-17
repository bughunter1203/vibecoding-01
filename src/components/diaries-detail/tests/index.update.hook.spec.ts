import { test, expect } from "@playwright/test";

test.describe("DiariesDetail - 일기 수정 기능", () => {
  test.beforeEach(async ({ page }) => {
    // 로컬스토리지에 일기 데이터 설정
    await page.goto("/diaries");
    await page.evaluate(() => {
      localStorage.clear();

      // 일기 데이터
      const testDiaries = [
        {
          id: 1,
          title: "테스트 일기 제목",
          content: "테스트 일기 내용입니다.",
          emotion: "HAPPY",
          createdAt: "2024-10-30T00:00:00.000Z",
        },
      ];
      localStorage.setItem("diaries", JSON.stringify(testDiaries));
    });

    // /diaries/1 페이지로 이동
    await page.goto("/diaries/1");
    // 페이지 완전히 로드 대기 (data-testid 기반)
    await page.waitForSelector("[data-testid=\"diaries-detail\"]");
  });

  test("수정 버튼 클릭 시 수정 모드로 전환", async ({ page }) => {
    // 수정 버튼 클릭
    const editButton = page.locator("button", { hasText: "수정" });
    await editButton.click();

    // 수정 모드 UI 확인
    const editTitle = page.locator("[data-testid=\"edit-title-input\"]");
    const editContent = page.locator("[data-testid=\"edit-content-input\"]");
    const editEmotion = page.locator("[data-testid=\"edit-emotion-select\"]");

    await expect(editTitle).toBeVisible();
    await expect(editContent).toBeVisible();
    await expect(editEmotion).toBeVisible();

    // 수정하기 버튼 확인
    const submitButton = page.locator("button", { hasText: "수정하기" });
    await expect(submitButton).toBeVisible();

    // 취소 버튼 확인
    const cancelButton = page.locator("button", { hasText: "취소" });
    await expect(cancelButton).toBeVisible();
  });

  test("수정 모드에서 기존 데이터가 입력 필드에 표시됨", async ({ page }) => {
    // 수정 버튼 클릭
    const editButton = page.locator("button", { hasText: "수정" });
    await editButton.click();

    // 기존 데이터 확인
    const titleInput = page.locator("[data-testid=\"edit-title-input\"]");
    const contentInput = page.locator("[data-testid=\"edit-content-input\"]");

    await expect(titleInput).toHaveValue("테스트 일기 제목");
    await expect(contentInput).toHaveValue("테스트 일기 내용입니다.");
  });

  test("수정 모드에서 회고 입력창 비활성화", async ({ page }) => {
    // 수정 버튼 클릭
    const editButton = page.locator("button", { hasText: "수정" });
    await editButton.click();

    // 회고 입력창 비활성화 확인
    const retrospectInput = page.locator("[data-testid=\"retrospect-input\"]");
    await expect(retrospectInput).toBeDisabled();

    // 회고 입력 버튼 비활성화 확인
    const retrospectSubmitButton = page.locator("[data-testid=\"retrospect-submit-button\"]");
    await expect(retrospectSubmitButton).toBeDisabled();
  });

  test("수정 모드에서 제목, 내용, 감정 수정 후 저장", async ({ page }) => {
    // 수정 버튼 클릭
    const editButton = page.locator("button", { hasText: "수정" });
    await editButton.click();

    // 제목 수정
    const titleInput = page.locator("[data-testid=\"edit-title-input\"]");
    await titleInput.clear();
    await titleInput.fill("수정된 일기 제목");

    // 내용 수정
    const contentInput = page.locator("[data-testid=\"edit-content-input\"]");
    await contentInput.clear();
    await contentInput.fill("수정된 일기 내용입니다.");

    // 감정 수정 (HAPPY -> SAD)
    const emotionSelect = page.locator("[data-testid=\"edit-emotion-select\"]");
    await emotionSelect.selectOption("SAD");

    // 수정하기 버튼 클릭
    const submitButton = page.locator("button", { hasText: "수정하기" });
    await submitButton.click();

    // 페이지 로드 대기
    await page.waitForSelector("[data-testid=\"diaries-detail\"]", { state: "attached" });

    // 수정된 데이터 확인
    const title = page.locator("[data-testid=\"detail-title\"]");
    const content = page.locator("[data-testid=\"detail-content\"]");
    const emotionText = page.locator("[data-testid=\"detail-emotion-text\"]");

    await expect(title).toHaveText("수정된 일기 제목");
    await expect(content).toHaveText("수정된 일기 내용입니다.");
    await expect(emotionText).toHaveText("슬퍼요");
  });

  test("취소 버튼 클릭 시 수정 모드 종료 및 원래 데이터 유지", async ({ page }) => {
    // 수정 버튼 클릭
    const editButton = page.locator("button", { hasText: "수정" });
    await editButton.click();

    // 제목 수정 시도
    const titleInput = page.locator("[data-testid=\"edit-title-input\"]");
    await titleInput.clear();
    await titleInput.fill("변경된 제목");

    // 취소 버튼 클릭
    const cancelButton = page.locator("button", { hasText: "취소" });
    await cancelButton.click();

    // 일반 모드로 복귀 확인
    const title = page.locator("[data-testid=\"detail-title\"]");
    await expect(title).toHaveText("테스트 일기 제목");

    // 수정 버튼이 다시 표시되는지 확인
    await expect(editButton).toBeVisible();
  });

  test("로컬스토리지에 수정된 데이터 저장 확인", async ({ page }) => {
    // 수정 버튼 클릭
    const editButton = page.locator("button", { hasText: "수정" });
    await editButton.click();

    // 데이터 수정
    await page.locator("[data-testid=\"edit-title-input\"]").fill("저장 테스트 제목");
    await page.locator("[data-testid=\"edit-content-input\"]").fill("저장 테스트 내용");
    await page.locator("[data-testid=\"edit-emotion-select\"]").selectOption("ANGRY");

    // 수정하기 버튼 클릭
    const submitButton = page.locator("button", { hasText: "수정하기" });
    await submitButton.click();

    // 페이지 로드 대기
    await page.waitForSelector("[data-testid=\"diaries-detail\"]", { state: "attached" });

    // 로컬스토리지 데이터 확인
    const savedData = await page.evaluate(() => {
      const diaries = localStorage.getItem("diaries");
      return diaries ? JSON.parse(diaries) : [];
    });

    expect(savedData).toHaveLength(1);
    expect(savedData[0].title).toBe("저장 테스트 제목");
    expect(savedData[0].content).toBe("저장 테스트 내용");
    expect(savedData[0].emotion).toBe("ANGRY");
  });

  test("빈 제목으로 수정 시도 시 저장 불가", async ({ page }) => {
    // 수정 버튼 클릭
    const editButton = page.locator("button", { hasText: "수정" });
    await editButton.click();

    // 제목 비우기
    const titleInput = page.locator("[data-testid=\"edit-title-input\"]");
    await titleInput.clear();

    // 수정하기 버튼 비활성화 확인
    const submitButton = page.locator("button", { hasText: "수정하기" });
    await expect(submitButton).toBeDisabled();
  });

  test("빈 내용으로 수정 시도 시 저장 불가", async ({ page }) => {
    // 수정 버튼 클릭
    const editButton = page.locator("button", { hasText: "수정" });
    await editButton.click();

    // 내용 비우기
    const contentInput = page.locator("[data-testid=\"edit-content-input\"]");
    await contentInput.clear();

    // 수정하기 버튼 비활성화 확인
    const submitButton = page.locator("button", { hasText: "수정하기" });
    await expect(submitButton).toBeDisabled();
  });
});

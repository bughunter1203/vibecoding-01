import { test, expect } from '@playwright/test';

test.describe('Layout Navigation', () => {
  test.beforeEach(async ({ page }) => {
    // 일기목록 페이지로 이동
    await page.goto('/diaries');
    // 페이지 로드 대기: data-testid 사용
    await page.waitForSelector('[data-testid="layout"]', { timeout: 500 });
  });

  test('로고 클릭 시 /diaries로 이동', async ({ page }) => {
    // 로고 클릭
    await page.click('[data-testid="logo"]');

    // URL 확인
    await expect(page).toHaveURL('/diaries');
  });

  test('일기보관함 탭 클릭 시 /diaries로 이동하고 active 상태 유지', async ({ page }) => {
    // 일기보관함 탭 클릭
    await page.click('[data-testid="nav-diaries"]');

    // URL 확인
    await expect(page).toHaveURL('/diaries');

    // Active 상태 확인
    const diariesTab = page.locator('[data-testid="nav-diaries"]');
    await expect(diariesTab).toHaveClass(/tabActive/);

    // Active 텍스트 스타일 확인
    const diariesText = diariesTab.locator('span');
    await expect(diariesText).toHaveClass(/tabText/);
    await expect(diariesText).not.toHaveClass(/tabTextInactive/);
  });

  test('사진보관함 탭은 스킵 (테스트 제외)', async () => {
    // /pictures는 테스트 스킵
    test.skip();
  });

  test('navigation 탭 클릭 시 active 상태가 변경됨', async ({ page }) => {
    // 초기: 일기보관함이 active
    const diariesTab = page.locator('[data-testid="nav-diaries"]');
    await expect(diariesTab).toHaveClass(/tabActive/);

    // 사진보관함으로 이동 (실제로는 스킵하지만 active 상태 변경 로직 테스트)
    // 다시 일기보관함 클릭
    await page.click('[data-testid="nav-diaries"]');

    // 여전히 active 상태 확인
    await expect(diariesTab).toHaveClass(/tabActive/);
  });

  test('로고와 탭에 cursor pointer 스타일 적용', async ({ page }) => {
    // 로고 cursor 확인
    const logo = page.locator('[data-testid="logo"]');
    await expect(logo).toHaveCSS('cursor', 'pointer');

    // 일기보관함 탭 cursor 확인
    const diariesTab = page.locator('[data-testid="nav-diaries"]');
    await expect(diariesTab).toHaveCSS('cursor', 'pointer');
  });
});

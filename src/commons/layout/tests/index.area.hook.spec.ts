import { test, expect } from '@playwright/test';

test.describe('Layout Area Visibility', () => {
  test.beforeEach(async ({ page }) => {
    // 레이아웃 로드: 기본적으로 diaries 페이지 사용
    await page.goto('/diaries');
    await page.waitForSelector('[data-testid="layout"]', { timeout: 500 });
  });

  test('/diaries 페이지: 모든 영역 표시 (DEFAULT_LAYOUT)', async ({ page }) => {
    await page.goto('/diaries');
    await page.waitForSelector('[data-testid="layout"]', { timeout: 500 });

    // Header 영역 표시
    const header = page.locator('[data-testid="layout-header"]');
    await expect(header).toBeVisible();

    // Banner 영역 표시
    const banner = page.locator('[data-testid="layout-banner"]');
    await expect(banner).toBeVisible();

    // Navigation 영역 표시
    const navigation = page.locator('[data-testid="layout-navigation"]');
    await expect(navigation).toBeVisible();

    // Footer 영역 표시
    const footer = page.locator('[data-testid="layout-footer"]');
    await expect(footer).toBeVisible();
  });

  test('/diaries/1 페이지: header+footer만 표시 (DETAIL_LAYOUT)', async ({ page }) => {
    await page.goto('/diaries/1');
    await page.waitForSelector('[data-testid="layout"]', { timeout: 500 });

    // Header 영역 표시
    const header = page.locator('[data-testid="layout-header"]');
    await expect(header).toBeVisible();

    // Banner 영역 숨김
    const banner = page.locator('[data-testid="layout-banner"]');
    await expect(banner).not.toBeVisible();

    // Navigation 영역 숨김
    const navigation = page.locator('[data-testid="layout-navigation"]');
    await expect(navigation).not.toBeVisible();

    // Footer 영역 표시
    const footer = page.locator('[data-testid="layout-footer"]');
    await expect(footer).toBeVisible();
  });

  test('/auth/login 페이지는 테스트 스킵', async () => {
    test.skip();
  });

  test('/auth/signup 페이지는 테스트 스킵', async () => {
    test.skip();
  });

  test('/pictures 페이지는 테스트 스킵', async () => {
    test.skip();
  });

  test('경로 변경 시 영역 표시/숨김 동적 변경', async ({ page }) => {
    // /diaries: 모든 영역 표시
    await page.goto('/diaries');
    await page.waitForSelector('[data-testid="layout"]', { timeout: 500 });

    let banner = page.locator('[data-testid="layout-banner"]');
    let navigation = page.locator('[data-testid="layout-navigation"]');
    await expect(banner).toBeVisible();
    await expect(navigation).toBeVisible();

    // /diaries/1: banner, navigation 숨김
    await page.goto('/diaries/1');
    await page.waitForSelector('[data-testid="layout"]', { timeout: 500 });

    banner = page.locator('[data-testid="layout-banner"]');
    navigation = page.locator('[data-testid="layout-navigation"]');
    await expect(banner).not.toBeVisible();
    await expect(navigation).not.toBeVisible();
  });
});

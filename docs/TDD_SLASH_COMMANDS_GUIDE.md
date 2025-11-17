# TDD Slash Commands Guide

Kent Beck의 테스트 주도 개발(TDD)과 Tidy First 원칙을 따르는 커스텀 Slash 명령어 가이드입니다.

---

## 📚 목차

- [개요](#개요)
- [TDD 원칙](#tdd-원칙)
- [명령어 목록](#명령어-목록)
- [사용 방법](#사용-방법)
- [워크플로우 예시](#워크플로우-예시)
- [베스트 프랙티스](#베스트-프랙티스)

---

## 개요

### TDD란?

**Test-Driven Development (테스트 주도 개발)**은 Kent Beck이 제시한 소프트웨어 개발 방법론으로, 테스트를 먼저 작성하고 그 테스트를 통과하는 최소한의 코드를 구현한 후 리팩토링하는 방식입니다.

### Tidy First란?

**Tidy First (먼저 정리하기)**는 Kent Beck의 원칙으로, 코드 변경을 두 가지 유형으로 분리합니다:
1. **구조적 변경** (Structural Changes): 동작을 변경하지 않고 코드 재배열
2. **동작적 변경** (Behavioral Changes): 실제 기능 추가 또는 수정

### 왜 TDD Slash 명령어인가?

- ✅ TDD 사이클을 체계적으로 따를 수 있음
- ✅ 각 단계에서 해야 할 일이 명확함
- ✅ 실수를 방지하고 규율을 유지
- ✅ plan.md와 연동하여 진행 상황 추적

---

## TDD 원칙

### Red-Green-Refactor 사이클

```
🔴 RED → 🟢 GREEN → ♻️ REFACTOR → 🔴 RED → ...
```

#### 🔴 RED (빨강)
- **목표**: 실패하는 테스트 작성
- **규칙**:
  - 가장 간단한 테스트부터 시작
  - 한 번에 하나의 동작만 테스트
  - 테스트 실패를 확인
  - 구현 코드는 절대 작성하지 않음

#### 🟢 GREEN (초록)
- **목표**: 테스트를 통과하는 최소 코드 작성
- **규칙**:
  - 테스트를 통과할 만큼만 구현
  - 과도한 설계 금지
  - 하드코딩도 허용 (테스트가 통과하면 됨)
  - 모든 테스트가 통과해야 함

#### ♻️ REFACTOR (리팩토링)
- **목표**: 코드 구조 개선 (동작 변경 없음)
- **규칙**:
  - 테스트가 통과 상태일 때만 수행
  - 한 번에 하나의 리팩토링
  - 각 변경 후 테스트 실행
  - 중복 제거 및 명확성 개선

### Tidy First 원칙

#### 구조적 변경 (Structural)
```bash
# 커밋 메시지
refactor: 함수명 변경으로 의도 명확화
refactor: 중복 코드 제거
refactor: 메서드 추출로 가독성 개선
```

**예시**:
- 변수/함수 이름 변경
- 메서드 추출
- 코드 이동
- 중복 제거

#### 동작적 변경 (Behavioral)
```bash
# 커밋 메시지
feat: 페이지네이션 기능 추가
fix: 검색 버그 수정
```

**예시**:
- 새로운 기능 추가
- 버그 수정
- API 변경

#### 분리 원칙
- ❌ 동일한 커밋에 구조적 변경과 동작적 변경 혼합
- ✅ 구조적 변경 먼저, 동작적 변경은 나중에
- ✅ 각각 별도 커밋

---

## 명령어 목록

### 1. `/tdd-red` - Red Phase 🔴

**목적**: 실패하는 테스트 작성

**동작**:
1. plan.md에서 다음 체크되지 않은 테스트 찾기
2. 가장 간단한 실패 테스트 작성
3. 테스트 실행하여 RED 상태 확인
4. 실패 메시지 보고

**사용 시나리오**:
```
사용자: /tdd-red

Claude:
1. plan.md 확인
2. "페이지 로드 시 첫 페이지 표시" 테스트 작성
3. 테스트 실행
4. ❌ Timeout: element not found
   📝 페이지네이션이 첫 페이지를 표시하는지 테스트
```

**주의사항**:
- 구현 코드는 절대 작성하지 않음
- 테스트만 작성
- 실패가 명확하고 유익해야 함

---

### 2. `/tdd-green` - Green Phase 🟢

**목적**: 테스트를 통과하는 최소 코드 작성

**동작**:
1. 현재 실패하는 테스트 확인
2. 테스트를 통과할 최소한의 코드만 구현
3. 테스트 실행하여 통과 확인
4. 다른 테스트가 깨지지 않았는지 검증

**사용 시나리오**:
```
사용자: /tdd-green

Claude:
1. usePagination Hook에 currentPage 상태 추가
2. 테스트 실행
3. ✅ 페이지 로드 시 첫 페이지 표시 - PASS
4. ✅ 모든 테스트 통과 (15/15)
```

**주의사항**:
- 과도한 설계 금지
- 현재 테스트만 통과하면 됨
- 미래 요구사항 예측하지 않음

---

### 3. `/tdd-refactor` - Refactor Phase ♻️

**목적**: 코드 구조 개선 (동작 변경 없음)

**동작**:
1. 모든 테스트가 통과 상태인지 확인
2. 코드 스멜 또는 중복 식별
3. 한 번에 하나의 리팩토링 수행
4. 각 변경 후 테스트 실행

**사용 시나리오**:
```
사용자: /tdd-refactor

Claude:
1. 중복된 calculateTotalPages 로직 발견
2. ITEMS_PER_PAGE 상수로 추출
3. 테스트 실행
4. ♻️ 상수 추출로 중복 제거
5. ✅ 모든 테스트 통과 (15/15)
```

**리팩토링 패턴**:
- Extract Function (함수 추출)
- Rename (이름 변경)
- Remove Duplication (중복 제거)
- Simplify Conditionals (조건문 단순화)
- Improve Naming (명명 개선)

---

### 4. `/tdd-cycle` - Full Cycle 🔄

**목적**: Red → Green → Refactor 전체 사이클 자동 실행

**동작**:
1. plan.md에서 다음 테스트 찾기
2. RED: 실패 테스트 작성
3. 사용자 확인 대기
4. GREEN: 최소 구현
5. 사용자 확인 대기
6. REFACTOR: 필요 시 리팩토링
7. 커밋 제안

**사용 시나리오**:
```
사용자: /tdd-cycle

Claude:
📋 다음 테스트: "페이지 변경 시 올바른 범위의 카드 표시"

🔴 RED Phase
테스트 작성 완료. 실패 확인.
계속하려면 "실행" 또는 확인을 입력하세요.

사용자: 실행

🟢 GREEN Phase
구현 완료. 테스트 통과.
리팩토링이 필요하면 "실행", 아니면 "커밋"을 입력하세요.

사용자: 실행

♻️ REFACTOR Phase
리팩토링 완료. 테스트 통과.
커밋하려면 "커밋"을 입력하세요.
```

---

### 5. `/tdd-status` - Status Check 📊

**목적**: 현재 TDD 상태 및 진행 상황 확인

**동작**:
1. 모든 테스트 실행 (장기 실행 테스트 제외)
2. plan.md 진행 상황 확인
3. 현재 단계 식별 (RED/GREEN/REFACTOR)
4. 다음 액션 제안

**사용 시나리오**:
```
사용자: /tdd-status

Claude:
🧪 Test Results: 15/16 passing (93.8%)
📋 Progress: 8 completed, 8 remaining
🎯 Current Phase: RED (test written, failing as expected)
⚠️ Issues:
   - 1 test failing: "페이지 번호 클릭 시 해당 페이지로 이동"
   - No compiler warnings
💡 Next Step: Run /tdd-green to implement minimum code
```

**보고 항목**:
- 테스트 통과율
- 완료/남은 테스트 수
- 현재 TDD 단계
- 경고/에러 여부
- 다음 권장 액션

---

### 6. `/tdd-commit` - Disciplined Commit 💾

**목적**: TDD 원칙에 따른 커밋

**동작**:
1. 모든 테스트 통과 확인
2. 컴파일러/린터 경고 확인
3. 단일 논리적 단위 확인
4. 커밋 메시지 작성 (구조적 vs 동작적)
5. 커밋 실행

**사용 시나리오**:
```
사용자: /tdd-commit

Claude:
✅ Pre-commit 체크리스트
   ✅ 모든 테스트 통과 (16/16)
   ✅ 컴파일러 경고 없음
   ✅ 린터 에러 없음
   ✅ 단일 논리적 변경

📝 변경 유형: 동작적 변경 (feat)

커밋 메시지:
feat: 페이지네이션 페이지 변경 기능 구현

- handlePageChange 함수 추가
- 페이지 번호 클릭 시 currentPage 업데이트
- 테스트 통과 확인

🤖 Generated with Claude Code
Co-Authored-By: Claude <noreply@anthropic.com>

커밋을 실행할까요?
```

**커밋 유형**:

#### 구조적 변경
```bash
refactor: 함수명 변경으로 의도 명확화
refactor: 중복 코드 제거 및 상수 추출
refactor: 메서드 추출로 가독성 개선
```

#### 동작적 변경
```bash
feat: 페이지네이션 기능 추가
fix: 검색 결과 필터링 버그 수정
test: 페이지네이션 테스트 추가
```

---

## 사용 방법

### 기본 워크플로우

#### 1단계: 실패 테스트 작성 (RED)

```bash
/tdd-red
```

**결과**:
```
🔴 RED Phase

📝 테스트 작성: "한 페이지에 12개 카드 표시"

테스트 코드:
test("한 페이지에 12개 카드 표시", async ({ page }) => {
  await page.goto("/diaries");
  const cards = page.locator("[data-testid^='diary-card-']");
  await expect(cards).toHaveCount(12);
});

❌ 실행 결과: FAIL
Expected: 12
Received: 0

다음: /tdd-green으로 구현하세요.
```

#### 2단계: 최소 구현 (GREEN)

```bash
/tdd-green
```

**결과**:
```
🟢 GREEN Phase

구현:
- paginatedDiaries 변수 추가
- slice(0, 12)로 첫 12개만 반환

✅ 실행 결과: PASS
모든 테스트 통과 (16/16)

다음: /tdd-refactor로 리팩토링하거나 /tdd-commit으로 커밋하세요.
```

#### 3단계: 리팩토링 (REFACTOR)

```bash
/tdd-refactor
```

**결과**:
```
♻️ REFACTOR Phase

리팩토링:
- ITEMS_PER_PAGE = 12 상수 추출
- calculateEndIndex 함수 추출

✅ 실행 결과: PASS
모든 테스트 통과 (16/16)
코드 품질 개선 완료

다음: /tdd-commit으로 커밋하세요.
```

#### 4단계: 커밋

```bash
/tdd-commit
```

**결과**:
```
💾 커밋 실행

커밋 완료: c6626a6
feat: 페이지네이션 12개 단위 표시 기능 구현

다음: /tdd-red로 다음 기능 시작하세요.
```

### 간편한 자동 실행

```bash
/tdd-cycle
```

이후 "실행" 명령어로 각 단계를 자동으로 진행합니다.

```
사용자: /tdd-cycle
Claude: 🔴 테스트 작성 완료...

사용자: 실행
Claude: 🟢 구현 완료...

사용자: 실행
Claude: ♻️ 리팩토링 완료...

사용자: 커밋
Claude: 💾 커밋 완료...
```

---

## 워크플로우 예시

### 예시 1: 새로운 기능 개발

**시나리오**: 페이지네이션 기능 추가

#### Step 1: plan.md 확인

```markdown
# Pagination Feature Plan

## Tests
- [ ] 페이지 로드 시 첫 페이지 표시
- [ ] 한 페이지에 12개 카드 표시
- [ ] 페이지 번호 클릭 시 해당 페이지로 이동
- [ ] 총 페이지 수 계산
```

#### Step 2: RED - 첫 번째 테스트

```bash
/tdd-red
```

```typescript
// 생성된 테스트
test("페이지 로드 시 첫 페이지 표시", async ({ page }) => {
  await page.goto("/diaries");
  const pagination = page.locator("[data-testid='pagination-page-1']");
  await expect(pagination).toHaveClass(/active/);
});

// ❌ FAIL: element not found
```

#### Step 3: GREEN - 최소 구현

```bash
/tdd-green
```

```typescript
// 추가된 코드
const [currentPage, setCurrentPage] = useState(1);

// ✅ PASS
```

#### Step 4: REFACTOR - 필요 없음

테스트가 단순하고 구현도 최소라서 리팩토링 불필요.

#### Step 5: COMMIT

```bash
/tdd-commit
```

```bash
feat: 페이지네이션 첫 페이지 기본 표시 기능 구현

- currentPage 상태 추가
- 기본값 1로 설정
- 테스트 통과 확인
```

#### Step 6: 다음 테스트 (RED)

```bash
/tdd-red
```

```typescript
test("한 페이지에 12개 카드 표시", async ({ page }) => {
  await page.goto("/diaries");
  const cards = page.locator("[data-testid^='diary-card-']");
  await expect(cards).toHaveCount(12);
});

// ❌ FAIL: Expected 12, received 36
```

#### Step 7: GREEN - 구현

```bash
/tdd-green
```

```typescript
const paginatedDiaries = diaries.slice(0, 12);

// ✅ PASS
```

#### Step 8: REFACTOR - 상수 추출

```bash
/tdd-refactor
```

```typescript
const ITEMS_PER_PAGE = 12;
const paginatedDiaries = diaries.slice(0, ITEMS_PER_PAGE);

// ✅ PASS (리팩토링 후에도)
```

#### Step 9: COMMIT (구조적)

```bash
/tdd-commit
```

```bash
refactor: 페이지당 아이템 수 상수로 추출

- ITEMS_PER_PAGE = 12 상수 정의
- 매직 넘버 제거
```

#### Step 10: COMMIT (동작적)

```bash
/tdd-commit
```

```bash
feat: 페이지네이션 12개 단위 표시 기능 구현

- paginatedDiaries slice 로직 추가
- ITEMS_PER_PAGE 상수 활용
- 테스트 통과 확인
```

---

### 예시 2: 버그 수정

**시나리오**: 검색 결과가 정확하지 않은 버그

#### Step 1: API 레벨 테스트 작성

```bash
/tdd-red
```

```typescript
test("검색어 '행복'으로 검색 시 제목에 '행복'이 포함된 일기만 반환", async ({ page }) => {
  await page.goto("/diaries");
  const searchInput = page.locator("[data-testid='search-input']");
  await searchInput.fill("행복");
  await searchInput.press("Enter");

  const cards = page.locator("[data-testid^='diary-card-']");
  const count = await cards.count();

  for (let i = 0; i < count; i++) {
    const title = await cards.nth(i).locator("[data-testid^='title-text-']").textContent();
    expect(title).toContain("행복");
  }
});

// ❌ FAIL: "슬픈 하루"에서 실패
```

#### Step 2: 단위 테스트 작성

```bash
/tdd-red
```

```typescript
test("useSearch Hook: 검색어가 제목에 정확히 포함되는지 확인", () => {
  const diaries = [
    { id: 1, title: "행복한 하루", content: "...", emotion: "HAPPY" },
    { id: 2, title: "슬픈 하루", content: "행복", emotion: "SAD" },
  ];

  const { filteredDiaries } = useSearch(diaries);
  handleSearch("행복");

  expect(filteredDiaries).toHaveLength(1);
  expect(filteredDiaries[0].title).toBe("행복한 하루");
});

// ❌ FAIL: Expected 1, received 2
```

#### Step 3: 버그 수정 (GREEN)

```bash
/tdd-green
```

```typescript
// 수정 전
const filteredDiaries = diaries.filter((diary) =>
  diary.title.includes(keyword) || diary.content.includes(keyword)
);

// 수정 후
const filteredDiaries = diaries.filter((diary) =>
  diary.title.includes(keyword)
);

// ✅ PASS (양쪽 테스트 모두)
```

#### Step 4: COMMIT

```bash
/tdd-commit
```

```bash
fix: 검색 기능이 제목만 검색하도록 수정

- content 검색 조건 제거
- title만 검색하도록 변경
- API 및 단위 테스트 통과 확인
```

---

## 베스트 프랙티스

### 1. 작은 단계로 진행

❌ **나쁜 예**:
```typescript
// 한 번에 모든 기능 구현
test("페이지네이션 전체 기능", async ({ page }) => {
  // 50줄의 복잡한 테스트
});
```

✅ **좋은 예**:
```typescript
// 작은 단계로 분할
test("페이지 로드 시 첫 페이지 표시", ...);
test("한 페이지에 12개 카드 표시", ...);
test("페이지 번호 클릭 시 해당 페이지로 이동", ...);
```

### 2. 최소 구현

❌ **나쁜 예**:
```typescript
// 미래를 예측한 과도한 구현
const usePagination = (diaries, options) => {
  const { itemsPerPage = 12, enableInfiniteScroll, cacheStrategy } = options;
  // 복잡한 로직...
};
```

✅ **좋은 예**:
```typescript
// 현재 테스트만 통과
const usePagination = (diaries) => {
  const paginatedDiaries = diaries.slice(0, 12);
  return { paginatedDiaries };
};
```

### 3. 명확한 테스트 이름

❌ **나쁜 예**:
```typescript
test("test1", ...);
test("pagination works", ...);
```

✅ **좋은 예**:
```typescript
test("페이지 로드 시 첫 페이지가 활성화 상태로 표시됨", ...);
test("한 페이지에 정확히 12개의 일기 카드가 표시됨", ...);
```

### 4. 구조적 변경과 동작적 변경 분리

❌ **나쁜 예**:
```bash
# 하나의 커밋에 모든 변경 포함
feat: 페이지네이션 기능 추가 및 리팩토링

- 페이지네이션 Hook 추가
- 기존 함수명 변경
- 중복 코드 제거
- 새로운 기능 구현
```

✅ **좋은 예**:
```bash
# 첫 번째 커밋: 구조적 변경
refactor: 함수명 변경 및 중복 코드 제거

- calculatePages → getTotalPages로 이름 변경
- ITEMS_PER_PAGE 상수 추출

# 두 번째 커밋: 동작적 변경
feat: 페이지네이션 Hook 구현

- usePagination Hook 추가
- 페이지당 12개 아이템 표시
- 테스트 통과 확인
```

### 5. 테스트는 항상 통과 상태 유지

❌ **나쁜 예**:
```bash
# 테스트가 실패한 상태로 커밋
git commit -m "WIP: 페이지네이션 작업 중"
```

✅ **좋은 예**:
```bash
# 테스트 통과 후 커밋
/tdd-status
# ✅ 모든 테스트 통과 (16/16)

/tdd-commit
# feat: 페이지네이션 기본 기능 구현
```

### 6. 자주 커밋

❌ **나쁜 예**:
```bash
# 하루 종일 작업 후 한 번에 커밋
git commit -m "오늘 작업 내용"
```

✅ **좋은 예**:
```bash
# 작은 단위로 자주 커밋
/tdd-commit  # feat: 첫 페이지 표시
/tdd-commit  # feat: 12개 단위 표시
/tdd-commit  # refactor: 상수 추출
/tdd-commit  # feat: 페이지 변경 기능
```

---

## 문제 해결

### Q: 테스트 작성이 어려워요

**A**: 가장 간단한 케이스부터 시작하세요.

```typescript
// ❌ 복잡한 테스트
test("검색, 필터, 페이지네이션 통합", ...);

// ✅ 단순한 테스트
test("페이지 로드 시 요소가 보이는가?", ...);
```

### Q: 리팩토링을 언제 해야 하나요?

**A**: 중복 코드나 명확하지 않은 이름이 보일 때.

**신호**:
- 같은 코드가 2번 이상 반복
- 함수/변수명이 불명확
- 함수가 20줄 이상
- 복잡한 조건문

### Q: 커밋이 너무 많아요

**A**: 작고 자주 커밋하는 것이 좋습니다.

**장점**:
- 문제 발생 시 롤백 쉬움
- 코드 리뷰 쉬움
- 변경 이력 추적 쉬움

### Q: plan.md를 어떻게 작성하나요?

**A**: 테스트 목록을 체크리스트로 작성하세요.

```markdown
# Pagination Feature Plan

## Tests
- [ ] 페이지 로드 시 첫 페이지 표시
- [ ] 한 페이지에 12개 카드 표시
- [ ] 페이지 번호 클릭 시 해당 페이지로 이동
- [ ] 총 페이지 수 계산
- [ ] 이전/다음 버튼 동작
```

---

## 참고 자료

### Kent Beck의 TDD 원칙

1. **작은 단계로**: 한 번에 하나의 작은 기능만
2. **테스트 먼저**: 구현 전에 테스트 작성
3. **최소 구현**: 테스트를 통과할 만큼만
4. **자주 리팩토링**: 중복 제거, 명확성 개선
5. **빠른 피드백**: 테스트를 자주 실행

### Tidy First 원칙

1. **분리**: 구조적 변경과 동작적 변경 분리
2. **구조 먼저**: 구조적 변경을 먼저 수행
3. **작은 커밋**: 각 변경은 별도 커밋
4. **테스트 유지**: 변경 전후 테스트 통과

---

## 요약

### TDD Slash 명령어 치트시트

| 명령어 | 목적 | 단계 |
|--------|------|------|
| `/tdd-red` | 실패 테스트 작성 | 🔴 RED |
| `/tdd-green` | 최소 구현 | 🟢 GREEN |
| `/tdd-refactor` | 리팩토링 | ♻️ REFACTOR |
| `/tdd-cycle` | 전체 사이클 | 🔄 ALL |
| `/tdd-status` | 상태 확인 | 📊 CHECK |
| `/tdd-commit` | 커밋 | 💾 COMMIT |

### 기본 워크플로우

```
/tdd-red → /tdd-green → /tdd-refactor → /tdd-commit → 반복
```

또는

```
/tdd-cycle → "실행" → "실행" → "커밋" → 반복
```

### 핵심 원칙

1. ✅ Red → Green → Refactor 순서 준수
2. ✅ 작은 단계로 진행
3. ✅ 테스트 먼저, 구현 나중
4. ✅ 최소 구현
5. ✅ 자주 리팩토링
6. ✅ 구조적/동작적 변경 분리
7. ✅ 작고 자주 커밋

---

## 변경 이력

- **2025-11-17**: 초안 작성
  - TDD Slash 명령어 6개 생성
  - 전체 가이드 문서 작성
  - 워크플로우 예시 추가
  - 베스트 프랙티스 정리

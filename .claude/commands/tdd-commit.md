---
description: "TDD Commit: Commit code following TDD discipline"
---

# TDD Disciplined Commit

Commit code following Kent Beck's TDD and Tidy First principles.

## Pre-Commit Checklist:

### ✅ All Tests Pass
- Run all tests (excluding long-running)
- Verify 100% pass rate
- No skipped or ignored tests

### ✅ No Warnings
- No compiler warnings
- No linter errors
- Code quality checks pass

### ✅ Single Logical Unit
- Commit represents ONE logical change
- Either structural OR behavioral (not both)

### ✅ Clear Message
- Follows Conventional Commits format
- Clearly states structural or behavioral change
- Written in Korean (per project rules)

## Commit Types:

### Structural Changes (Tidy First)
```
refactor: [description]

- 함수명 변경으로 의도 명확화
- 중복 코드 제거
- 메서드 추출로 가독성 개선
```

### Behavioral Changes (After Green)
```
feat: [description]

- 새로운 기능 추가
- 테스트 통과 확인
```

### Bug Fixes
```
fix: [description]

- 버그 수정 및 테스트 추가
- 실패 테스트 작성 → 수정 → 통과
```

## Workflow:

1. **Verify Green**
   - All tests passing?
   - No warnings?

2. **Stage Changes**
   - `git add` relevant files only
   - Review staged changes

3. **Write Message**
   - Structural or behavioral?
   - Clear description
   - Korean language

4. **Commit**
   - Execute commit
   - Verify husky hooks pass

## Remember:
- Small, frequent commits
- Separate structural from behavioral
- All tests must pass
- Clear commit messages

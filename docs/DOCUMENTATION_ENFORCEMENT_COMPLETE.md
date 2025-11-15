# ✅ 문서 규칙 강제화 시스템 구축 완료

프로젝트 문서의 규칙을 자동으로 검증하고 강제화하는 시스템이 완성되었습니다.

## 🎯 구현된 기능

### 1. 자동 검증 시스템

#### Git Pre-commit Hook
커밋 전에 자동으로 문서 규칙을 검증합니다:

- ✅ 파일명 규칙 검증
- ✅ mkdocs.yml 등록 여부 확인
- ✅ MkDocs 빌드 테스트
- ✅ 메타데이터 검증 (선택사항)

**위치**: `.husky/pre-commit`

#### 검증 스크립트
독립적으로 실행 가능한 검증 스크립트:

- ✅ YAML 파싱 없이 정규표현식 사용 (성능 향상)
- ✅ 명확한 오류 메시지
- ✅ 해결 방법 자동 제시

**위치**: `scripts/validate-docs.js`

### 2. NPM Scripts

`package.json`에 추가된 명령어:

```json
{
  "scripts": {
    "docs:validate": "node scripts/validate-docs.js",
    "docs:serve": "mkdocs serve",
    "docs:build": "mkdocs build",
    "docs:deploy": "mkdocs gh-deploy",
    "prepare": "husky"
  }
}
```

### 3. 문서 규칙

#### 파일명 규칙

**중요 가이드** (Important Guides):
```
형식: 대문자_언더스코어.md
예시: SKILL_CREATOR_GUIDE.md
      DOCUMENTATION_RULES.md
      FIGMA_TOKENS_PLUGIN_GUIDE.md
```

**일반 가이드** (General Guides):
```
형식: 소문자-하이픈.md
예시: figma-api-automation-guide.md
      claude-skills-guide.md
      untitled-ui-purchased-setup-guide.md
```

#### 제외 파일

다음 파일은 검증에서 제외됩니다:

- `index.md` - MkDocs 홈페이지
- `tags.md` - 태그 목록 페이지
- `README.md` - index.md와 충돌

## 📁 생성된 파일

| 파일 | 용도 | 상태 |
|------|------|------|
| `.husky/pre-commit` | Git pre-commit hook | ✅ 생성 |
| `scripts/validate-docs.js` | 문서 검증 스크립트 | ✅ 생성 |
| `docs/DOCUMENTATION_RULES.md` | 문서 규칙 가이드 | ✅ 생성 |
| `package.json` | NPM scripts 추가 | ✅ 업데이트 |
| `mkdocs.yml` | Navigation 업데이트 | ✅ 업데이트 |

## 🚀 사용 방법

### 수동 검증

```bash
# 문서 규칙 검증만
npm run docs:validate

# MkDocs 빌드 테스트
npm run docs:build
```

### 자동 검증 (Git Commit)

```bash
# 파일 변경
echo "# New Guide" > docs/my-guide.md

# mkdocs.yml에 등록
# (등록하지 않으면 커밋 실패)

# Git 커밋 (자동 검증 실행)
git add docs/my-guide.md mkdocs.yml
git commit -m "docs: 새 가이드 추가"

# 출력:
# 📚 문서 규칙 검증 중...
# ✓ 16개의 문서 파일 발견
# ✓ 18개의 문서가 mkdocs.yml에 등록됨
# 📝 파일명 규칙 검증 중...
# 🏷️  메타데이터 검증 중...
# 📚 Validating MkDocs configuration...
# ✅ 모든 문서가 규칙을 준수합니다!
```

### 검증 실패 예시

#### 1. 파일명 규칙 위반

```bash
# 잘못된 파일명
touch docs/MyNewGuide.md
git add docs/MyNewGuide.md
git commit -m "docs: 가이드 추가"

# 출력:
# ❌ 파일명 규칙 위반: MyNewGuide.md
#   - 중요 가이드: 대문자_언더스코어 (예: SKILL_CREATOR_GUIDE.md)
#   - 일반 가이드: 소문자-하이픈 (예: figma-api-automation-guide.md)
```

#### 2. mkdocs.yml 미등록

```bash
# mkdocs.yml에 등록하지 않음
touch docs/new-guide.md
git add docs/new-guide.md
git commit -m "docs: 가이드 추가"

# 출력:
# ❌ mkdocs.yml에 등록되지 않은 문서:
#    - new-guide.md
#
# 💡 해결 방법: mkdocs.yml의 nav 섹션에 다음을 추가하세요:
#       - New Guide: new-guide.md
```

#### 3. MkDocs 빌드 실패

```bash
# 잘못된 링크 등
git commit -m "docs: 수정"

# 출력:
# 📚 Validating MkDocs configuration...
# WARNING - Doc file 'my-guide.md' contains a link '../nonexistent.md'
# ❌ MkDocs build failed. Please fix the errors above.
```

## 🛡️ 강제화 레벨

### 레벨 1: 경고만 (Warning)

메타데이터 누락 등은 경고만 표시:

```
⚠️  경고 (선택사항):
   new-guide.md: 메타데이터(frontmatter) 없음 (선택사항)
```

커밋은 성공하지만 메타데이터 추가를 권장합니다.

### 레벨 2: 오류 (Error)

다음 항목은 반드시 준수해야 하며, 위반 시 커밋 실패:

1. ✅ 파일명 규칙 준수
2. ✅ mkdocs.yml 등록
3. ✅ MkDocs 빌드 성공

## 🔧 커스터마이징

### 파일명 규칙 변경

`scripts/validate-docs.js` 파일 수정:

```javascript
const NAMING_RULES = {
  important: /^[A-Z][A-Z_]+\.md$/,
  general: /^[a-z][a-z0-9-]+\.md$/,
  custom: /^custom-[a-z]+\.md$/  // ← 새 규칙 추가
};
```

### 제외 파일 추가

```javascript
const EXCLUDED_FILES = [
  'index.md',
  'tags.md',
  'README.md',
  'draft-document.md'  // ← 추가
];
```

### Hook 비활성화

긴급 상황에서만 사용:

```bash
# Pre-commit hook 건너뛰기 (권장하지 않음!)
git commit --no-verify -m "docs: 긴급 수정"
```

## 📊 검증 통계

현재 프로젝트 상태:

```
✓ 15개의 문서 파일 발견
✓ 17개의 문서가 mkdocs.yml에 등록됨
✓ 모든 파일이 파일명 규칙 준수
⚠️ 15개 파일이 메타데이터 없음 (선택사항)
```

## 🎓 워크플로우 예시

### 새 문서 추가 완전 가이드

#### 1단계: 파일 생성

```bash
# 중요 가이드
touch docs/MY_NEW_GUIDE.md

# 또는 일반 가이드
touch docs/my-new-guide.md
```

#### 2단계: 내용 작성

```markdown
---
title: My New Guide
description: 가이드 설명
tags:
  - category
---

# My New Guide

## 개요
...
```

#### 3단계: mkdocs.yml 등록

```yaml
nav:
  - 홈: index.md

  - 적절한 카테고리:
      - 기존 문서: existing-guide.md
      - 새 가이드: my-new-guide.md  # ← 추가
```

#### 4단계: 로컬 확인

```bash
# 검증
npm run docs:validate

# 미리보기
npm run docs:serve
```

#### 5단계: Git 커밋

```bash
git add docs/my-new-guide.md mkdocs.yml
git commit -m "docs: 새 가이드 추가"

# 자동 검증 통과
# ✅ 모든 문서가 규칙을 준수합니다!
```

## 🔍 트러블슈팅

### 문제 1: Husky hook이 실행되지 않음

```bash
# Husky 재초기화
rm -rf .husky
npm run prepare

# Hook 권한 부여
chmod +x .husky/pre-commit
```

### 문제 2: 검증 스크립트 오류

```bash
# Node.js 버전 확인 (v14 이상 필요)
node --version

# 의존성 재설치
npm install
```

### 문제 3: MkDocs 빌드 실패

```bash
# Python 환경 확인
python --version
mkdocs --version

# MkDocs 재설치
pip install --upgrade mkdocs mkdocs-material
```

## 📚 관련 문서

- [DOCUMENTATION_RULES.md](DOCUMENTATION_RULES.md) - 상세 규칙 및 가이드
- [DOCUMENTATION_QUICKSTART.md](DOCUMENTATION_QUICKSTART.md) - 빠른 시작
- [DOCUMENTATION_SYSTEM_COMPLETE.md](DOCUMENTATION_SYSTEM_COMPLETE.md) - 시스템 구축 완료

## 🎯 요약

### 구현된 강제화 메커니즘

| 항목 | 파일 | 강제화 방법 |
|------|------|------------|
| **파일명 규칙** | `scripts/validate-docs.js` | Pre-commit hook |
| **mkdocs.yml 등록** | `scripts/validate-docs.js` | Pre-commit hook |
| **빌드 검증** | `.husky/pre-commit` | Pre-commit hook |
| **메타데이터** | `scripts/validate-docs.js` | 경고만 (선택사항) |

### NPM Scripts

```bash
npm run docs:validate  # 문서 규칙 검증
npm run docs:serve     # 로컬 서버 실행
npm run docs:build     # 빌드
npm run docs:deploy    # GitHub Pages 배포
```

### Git Hooks

- **Pre-commit**: 커밋 전 자동 검증
- **실패 시**: 커밋 차단
- **성공 시**: 커밋 허용

### 검증 항목

1. ✅ **필수**: 파일명 규칙
2. ✅ **필수**: mkdocs.yml 등록
3. ✅ **필수**: MkDocs 빌드 성공
4. ⚠️ **권장**: 메타데이터 (frontmatter)

---

**구축 완료일**: 2025-11-15
**구축자**: Claude Code AI Assistant
**관리팀**: Challenge-02 Team

---

## 🎉 결론

문서 규칙 강제화 시스템이 성공적으로 구축되었습니다!

**이제 다음을 보장할 수 있습니다:**

✅ 모든 문서가 일관된 파일명 규칙을 따름
✅ 모든 문서가 mkdocs.yml에 등록됨
✅ 커밋 전 자동 검증으로 실수 방지
✅ 문서 품질 유지 및 관리 용이
✅ 팀원 간 협업 시 규칙 자동 준수

**시작하기:**

```bash
# 새 문서 추가 시도
touch docs/test-guide.md
git add docs/test-guide.md
git commit -m "docs: 테스트"

# 자동 검증 실행!
```

Happy documenting! 📚✨

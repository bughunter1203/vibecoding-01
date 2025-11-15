# 📋 Documentation Rules & Enforcement

프로젝트 문서 작성 규칙과 자동 검증 시스템입니다.

## 🎯 문서 규칙

### 1. 파일명 규칙

모든 문서는 다음 규칙을 따라야 합니다:

#### 중요 가이드 (Important Guides)

```
형식: 대문자_언더스코어.md
예시:
  ✅ SKILL_CREATOR_GUIDE.md
  ✅ FIGMA_TOKENS_PLUGIN_GUIDE.md
  ✅ DOCUMENTATION_QUICKSTART.md
  ❌ skill-creator-guide.md (소문자 X)
  ❌ SkillCreatorGuide.md (CamelCase X)
```

#### 일반 가이드 (General Guides)

```
형식: 소문자-하이픈.md
예시:
  ✅ figma-api-automation-guide.md
  ✅ claude-skills-guide.md
  ✅ untitled-ui-claude-guide.md
  ❌ FigmaApiAutomation.md (CamelCase X)
  ❌ figma_api_automation.md (언더스코어 X)
```

#### 제외 파일

다음 파일들은 규칙 검증에서 제외됩니다:

- `index.md` - MkDocs 홈페이지
- `tags.md` - 태그 목록 페이지

### 2. mkdocs.yml 등록 규칙

**모든 문서는 반드시 `mkdocs.yml`의 `nav` 섹션에 등록되어야 합니다.**

#### 등록 방법

`mkdocs.yml` 파일의 `nav` 섹션에 추가:

```yaml
nav:
  - 홈: index.md

  - Figma & Design Tokens:
      - Tokens Studio 가이드: FIGMA_TOKENS_PLUGIN_GUIDE.md
      - 새 가이드: my-new-guide.md  # ← 여기에 추가

  - 워크플로우 & 자동화:
      - Figma to React 워크플로우: figma-to-react-optimal-workflow.md

  - Claude & AI Tools:
      - Skill Creator 가이드: SKILL_CREATOR_GUIDE.md

  - 문서 관리:
      - 시스템 구축 완료: DOCUMENTATION_SYSTEM_COMPLETE.md
```

#### 카테고리 선택 가이드

| 카테고리 | 내용 | 예시 |
|---------|------|------|
| **Figma & Design Tokens** | Figma, 디자인 토큰, Tokens Studio 관련 | FIGMA_TOKENS_PLUGIN_GUIDE.md |
| **워크플로우 & 자동화** | 개발 워크플로우, API 자동화 | figma-api-automation-guide.md |
| **Claude & AI Tools** | Claude Code, AI 도구, Skills | SKILL_CREATOR_GUIDE.md |
| **문서 관리** | 문서 시스템, MkDocs 관련 | MKDOCS_SETUP.md |

### 3. 문서 메타데이터 (선택사항, 권장)

문서 상단에 YAML frontmatter를 추가하면 검색 최적화와 태그 기능을 사용할 수 있습니다:

```markdown
---
title: My Guide Title
description: 간단한 설명
tags:
  - figma
  - design-tokens
  - automation
---

# My Guide Title

내용...
```

#### 권장 필드

- `title`: 문서 제목 (SEO 최적화)
- `description`: 문서 설명 (검색 결과에 표시)
- `tags`: 태그 목록 (카테고리화)

## 🔒 자동 검증 시스템

### 1. Git Pre-commit Hook

커밋 전에 자동으로 문서 규칙을 검증합니다.

#### 설정 방법

```bash
# Husky 및 js-yaml 설치
npm install --save-dev husky js-yaml

# Husky 초기화
npm run prepare

# Pre-commit hook 활성화 (이미 설정됨)
chmod +x .husky/pre-commit
```

#### 검증 항목

Pre-commit hook은 다음을 자동 검증합니다:

1. ✅ 파일명 규칙 준수 여부
2. ✅ mkdocs.yml 등록 여부
3. ✅ YAML frontmatter 유효성 (선택사항)
4. ✅ MkDocs 빌드 성공 여부

#### 작동 방식

```bash
git add docs/my-new-guide.md
git commit -m "docs: 새 가이드 추가"

# 자동 실행:
# 📚 문서 규칙 검증 중...
# ✓ 12개의 문서 파일 발견
# ✓ 12개의 문서가 mkdocs.yml에 등록됨
# 📝 파일명 규칙 검증 중...
# 🏷️  메타데이터 검증 중...
# 📚 Validating MkDocs configuration...
# ✅ 모든 문서가 규칙을 준수합니다!
```

#### 오류 예시

```bash
# 등록되지 않은 문서가 있는 경우:
❌ mkdocs.yml에 등록되지 않은 문서:
   - my-new-guide.md

💡 해결 방법: mkdocs.yml의 nav 섹션에 다음을 추가하세요:
      - My New Guide: my-new-guide.md

# 파일명 규칙 위반:
❌ 파일명 규칙 위반: MyNewGuide.md
  - 중요 가이드: 대문자_언더스코어 (예: SKILL_CREATOR_GUIDE.md)
  - 일반 가이드: 소문자-하이픈 (예: figma-api-automation-guide.md)
```

### 2. 수동 검증

커밋 전에 수동으로 검증할 수도 있습니다:

```bash
# 문서 규칙 검증만
npm run docs:validate

# MkDocs 빌드 테스트
npm run docs:build

# 엄격 모드 (경고를 에러로 처리)
mkdocs build --strict
```

### 3. CI/CD 통합 (선택사항)

GitHub Actions에서도 검증할 수 있습니다:

`.github/workflows/docs-validation.yml`:

```yaml
name: Validate Documentation

on:
  pull_request:
    paths:
      - 'docs/**'
      - 'mkdocs.yml'

jobs:
  validate:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3

      - uses: actions/setup-node@v3
        with:
          node-version: 18

      - uses: actions/setup-python@v4
        with:
          python-version: 3.x

      - name: Install dependencies
        run: |
          npm install
          pip install mkdocs mkdocs-material

      - name: Validate docs
        run: npm run docs:validate

      - name: Build docs
        run: npm run docs:build
```

## 📝 새 문서 추가 워크플로우

### 단계별 가이드

#### 1. 문서 파일 생성

```bash
# docs/ 디렉토리에 파일 생성
touch docs/my-new-guide.md
```

**파일명 규칙 선택:**
- 중요 가이드: `MY_NEW_GUIDE.md`
- 일반 가이드: `my-new-guide.md`

#### 2. 문서 내용 작성

```markdown
---
title: My New Guide
description: 새로운 가이드 설명
tags:
  - category1
  - category2
---

# My New Guide

## 개요

설명...

## 사용 방법

...
```

#### 3. mkdocs.yml에 등록

`mkdocs.yml` 파일 수정:

```yaml
nav:
  - 홈: index.md

  - 적절한 카테고리:
      - 기존 문서: existing-guide.md
      - 새 가이드: my-new-guide.md  # ← 추가
```

#### 4. 로컬에서 확인

```bash
# 개발 서버 시작
npm run docs:serve

# 브라우저에서 확인
open http://127.0.0.1:8000
```

#### 5. 검증 및 커밋

```bash
# 문서 규칙 검증
npm run docs:validate

# Git 커밋 (pre-commit hook 자동 실행)
git add docs/my-new-guide.md mkdocs.yml
git commit -m "docs: 새 가이드 추가"

# 자동 검증 통과 후 커밋 완료
```

## 🛠️ 검증 스크립트 상세

### scripts/validate-docs.js

이 스크립트는 다음을 수행합니다:

#### 1. 문서 파일 검색

```javascript
// docs/ 디렉토리의 모든 .md 파일 찾기
// (stylesheets/, javascripts/ 제외)
const markdownFiles = findMarkdownFiles(DOCS_DIR);
```

#### 2. Navigation 파싱

```javascript
// mkdocs.yml의 nav 섹션에서 등록된 파일 추출
const navFiles = parseNavigation();
```

#### 3. 등록 여부 확인

```javascript
// 등록되지 않은 파일 찾기
const unregisteredFiles = markdownFiles.filter(
  file => !navFiles.has(file)
);
```

#### 4. 파일명 규칙 검증

```javascript
// 파일명이 규칙을 준수하는지 확인
const result = validateFileName(file);
```

#### 5. 메타데이터 검증

```javascript
// YAML frontmatter 파싱 및 검증
const result = validateMetadata(filePath);
```

### 커스터마이징

검증 규칙을 변경하려면 `scripts/validate-docs.js` 수정:

```javascript
// 제외 파일 추가
const EXCLUDED_FILES = [
  'index.md',
  'tags.md',
  'draft-document.md'  // ← 추가
];

// 파일명 규칙 변경
const NAMING_RULES = {
  important: /^[A-Z][A-Z_]+\.md$/,
  general: /^[a-z][a-z0-9-]+\.md$/,
  custom: /^custom-[a-z]+\.md$/  // ← 새 규칙 추가
};
```

## 🚨 Hook 비활성화 (긴급 상황용)

긴급하게 검증을 건너뛰어야 하는 경우:

```bash
# Pre-commit hook 건너뛰기 (권장하지 않음!)
git commit --no-verify -m "docs: 긴급 수정"
```

**주의:** 가능한 한 사용하지 마세요. 문서 일관성이 깨질 수 있습니다.

## 📊 유용한 명령어

```bash
# 문서 규칙 검증
npm run docs:validate

# MkDocs 개발 서버 실행
npm run docs:serve

# MkDocs 빌드
npm run docs:build

# GitHub Pages 배포
npm run docs:deploy

# Husky hooks 재설정
npm run prepare
```

## 🔧 트러블슈팅

### 문제 1: Pre-commit hook이 실행되지 않음

```bash
# Husky 재설치
rm -rf .husky
npm run prepare

# Hook 실행 권한 부여
chmod +x .husky/pre-commit
```

### 문제 2: js-yaml 모듈을 찾을 수 없음

```bash
# devDependencies 설치
npm install --save-dev js-yaml
```

### 문제 3: MkDocs 빌드 실패

```bash
# Python 환경 확인
python --version

# MkDocs 재설치
pip install --upgrade mkdocs mkdocs-material
```

### 문제 4: 검증 스크립트 오류

```bash
# Node.js 버전 확인 (v14 이상 필요)
node --version

# 스크립트 실행 권한 확인
chmod +x scripts/validate-docs.js
```

## 📚 관련 문서

- [DOCUMENTATION_QUICKSTART.md](DOCUMENTATION_QUICKSTART.md) - 빠른 시작 가이드
- [MKDOCS_SETUP.md](MKDOCS_SETUP.md) - MkDocs 상세 설정
- [DOCUMENTATION_SYSTEM_COMPLETE.md](DOCUMENTATION_SYSTEM_COMPLETE.md) - 시스템 구축 완료

## 🎯 요약

### 필수 규칙

1. ✅ 파일명은 대문자_언더스코어 또는 소문자-하이픈
2. ✅ 모든 문서는 mkdocs.yml에 등록
3. ✅ MkDocs 빌드가 성공해야 함

### 권장 사항

1. 📋 YAML frontmatter 추가 (title, description, tags)
2. 🏷️ 적절한 태그 사용
3. 📝 명확한 카테고리 선택

### 자동화

- Git pre-commit hook으로 자동 검증
- npm scripts로 수동 검증 가능
- CI/CD 통합 가능

---

**최종 업데이트**: 2025-11-15
**작성자**: Challenge-02 Team

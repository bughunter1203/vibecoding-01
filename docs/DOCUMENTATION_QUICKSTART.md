# 📚 Documentation Quick Start

프로젝트 문서를 MkDocs로 관리하는 빠른 시작 가이드입니다.

## ✅ 설정 완료

다음 항목들이 이미 설정되었습니다:

- ✅ MkDocs + Material 테마 설치 완료
- ✅ `mkdocs.yml` 설정 파일 생성 완료
- ✅ 15개 문서 파일 인덱싱 완료
- ✅ 한국어/영어 검색 기능 활성화
- ✅ 다크/라이트 모드 지원
- ✅ 코드 하이라이팅 및 Mermaid 다이어그램 지원

## 🚀 로컬에서 문서 확인

### 1. 개발 서버 시작

```bash
mkdocs serve
```

브라우저에서 http://127.0.0.1:8000 접속

**특징:**
- 📝 파일 저장 시 자동 리로드
- 🔍 실시간 검색 기능
- 🎨 Material Design 테마

### 2. 다른 포트로 실행

```bash
mkdocs serve -a localhost:8080
```

## 📖 문서 검색 방법

### 방법 1: MkDocs 웹사이트 (권장)

```bash
mkdocs serve
```

웹사이트 상단 검색창에서:
- **한국어 검색**: "토큰", "Figma", "Claude"
- **영어 검색**: "tokens", "workflow", "automation"
- **실시간 자동완성** 제공

### 방법 2: IDE에서 @-mention

```bash
# Claude Code에서 문서 참조
@docs/FIGMA_TOKENS_PLUGIN_GUIDE.md
@docs/SKILL_CREATOR_GUIDE.md
@docs/MKDOCS_SETUP.md
```

### 방법 3: Grep 검색

```bash
# 키워드로 문서 검색
grep -r "Tokens Studio" docs/
grep -r "Figma API" docs/
grep -r "Claude Skills" docs/

# 특정 파일 타입만 검색
grep -r --include="*.md" "design tokens" docs/
```

### 방법 4: 문서 홈페이지 참조

[MkDocs 문서 사이트](http://127.0.0.1:8000/docs/)에서 카테고리별 문서 목록 확인

## 📂 문서 구조

```
docs/
├── index.md                          # 홈페이지 (MkDocs 전용)
├── README.md                         # 문서 허브 (GitHub/IDE용)
├── MKDOCS_SETUP.md                   # MkDocs 설정 가이드
├── tags.md                           # 태그 목록
│
├── Figma & Design Tokens (6개 문서)
│   ├── FIGMA_TOKENS_PLUGIN_GUIDE.md
│   ├── FIGMA_SETUP_COMPLETE.md
│   ├── FIGMA_API_PLAN.md
│   ├── FIGMA_PLUGIN_ALTERNATIVE.md
│   ├── TOKENS_STUDIO_IMPLEMENTATION_PLAN.md
│   └── figma-collection-primitive-guide.md
│
├── 워크플로우 & 자동화 (2개 문서)
│   ├── figma-to-react-optimal-workflow.md
│   └── figma-api-automation-guide.md
│
├── Claude & AI Tools (4개 문서)
│   ├── SKILL_CREATOR_GUIDE.md
│   ├── claude-skills-guide.md
│   ├── untitled-ui-claude-guide.md
│   └── untitled-ui-purchased-setup-guide.md
│
└── 에셋
    ├── stylesheets/
    │   └── extra.css
    └── javascripts/
        └── extra.js
```

## 📝 새 문서 추가 방법

### 1. Markdown 파일 생성

```bash
# docs/ 디렉토리에 새 파일 생성
touch docs/my-new-guide.md
```

### 2. 파일명 규칙

- **중요 가이드**: 대문자 (예: `SKILL_CREATOR_GUIDE.md`)
- **일반 가이드**: 소문자-하이픈 (예: `figma-api-automation-guide.md`)

### 3. 문서 메타데이터 추가 (선택사항)

```markdown
---
title: My New Guide
description: 가이드 설명
tags:
  - figma
  - automation
---

# My New Guide

내용...
```

### 4. Navigation 추가

`mkdocs.yml` 파일의 `nav` 섹션에 추가:

```yaml
nav:
  - 홈: index.md

  - Figma & Design Tokens:
      - Tokens Studio 가이드: FIGMA_TOKENS_PLUGIN_GUIDE.md
      - 새 가이드: my-new-guide.md  # ← 추가
```

### 5. 빌드 및 확인

```bash
# 개발 서버에서 확인
mkdocs serve

# 빌드 테스트
mkdocs build
```

## 🔧 문서 수정 방법

### 1. 기존 문서 편집

IDE나 텍스트 에디터로 `docs/` 디렉토리의 Markdown 파일 수정

### 2. 실시간 미리보기

```bash
mkdocs serve
```

서버 실행 중에 파일 저장하면 자동 리로드

### 3. 빌드 확인

```bash
# 경고 및 에러 확인
mkdocs build

# 엄격 모드 (경고를 에러로 처리)
mkdocs build --strict
```

## 🌐 배포 방법

### GitHub Pages 배포 (권장)

```bash
# 원클릭 배포
mkdocs gh-deploy

# 커밋 메시지 커스터마이징
mkdocs gh-deploy -m "docs: 문서 업데이트 {sha} [ci skip]"
```

**GitHub Pages 설정:**
1. GitHub Repository → Settings → Pages
2. Source: `gh-pages` 브랜치 선택
3. 5분 후 사이트 확인: `https://yourusername.github.io/challenge-02/`

### Netlify 배포

1. Netlify 계정 연결
2. Build command: `mkdocs build`
3. Publish directory: `site`

### Vercel 배포

1. Vercel 프로젝트 생성
2. Build command: `pip install -r requirements.txt && mkdocs build`
3. Output directory: `site`

## 🎨 커스터마이징

### 테마 색상 변경

`mkdocs.yml` 파일 수정:

```yaml
theme:
  palette:
    - scheme: default
      primary: indigo  # blue, green, purple 등으로 변경 가능
      accent: indigo
```

### 로고 추가

```yaml
theme:
  logo: assets/logo.png
  favicon: assets/favicon.png
```

### 커스텀 CSS

`docs/stylesheets/extra.css` 파일 수정

### 커스텀 JavaScript

`docs/javascripts/extra.js` 파일 수정

## 🔍 검색 최적화

### 검색 언어 설정

`mkdocs.yml`에서 이미 설정됨:

```yaml
plugins:
  - search:
      lang:
        - ko  # 한국어
        - en  # 영어
```

### 검색에서 제외

특정 문서를 검색에서 제외하려면 `mkdocs.yml`:

```yaml
plugins:
  - search:
      exclude_docs:
        - drafts/*
```

## 📊 유용한 명령어

```bash
# 버전 확인
mkdocs --version

# 새 프로젝트 초기화 (이미 완료됨)
mkdocs new .

# 개발 서버 시작
mkdocs serve

# 다른 포트로 서버 시작
mkdocs serve -a localhost:8080

# 빌드
mkdocs build

# 기존 빌드 삭제 후 재빌드
mkdocs build --clean

# 엄격 모드 빌드
mkdocs build --strict

# GitHub Pages 배포
mkdocs gh-deploy

# 도움말
mkdocs --help
```

## 🆘 트러블슈팅

### 문제 1: MkDocs 명령어를 찾을 수 없음

```bash
pip install mkdocs mkdocs-material
```

### 문제 2: 검색이 작동하지 않음

`mkdocs.yml`에서 search 플러그인 확인:

```yaml
plugins:
  - search:
      lang:
        - ko
        - en
```

### 문제 3: 이미지가 표시되지 않음

상대 경로 사용:

```markdown
# 절대 경로 (X)
![이미지](/docs/assets/image.png)

# 상대 경로 (O)
![이미지](assets/image.png)
```

### 문제 4: 빌드 경고

경고는 정보성 메시지이므로 무시 가능. 엄격하게 관리하려면:

```bash
mkdocs build --strict
```

## 📚 추가 학습 자료

- [MkDocs 설정 가이드](MKDOCS_SETUP.md) - 상세 설정 및 고급 기능
- [MkDocs 공식 문서](https://www.mkdocs.org/)
- [Material for MkDocs 문서](https://squidfunk.github.io/mkdocs-material/)
- [Markdown 문법](https://www.markdownguide.org/basic-syntax/)

## 📞 문의

문서 관련 문의사항:
- GitHub Issues 생성
- 프로젝트 관리자에게 연락

---

**최종 업데이트**: 2025-11-15
**작성자**: Challenge-02 Team

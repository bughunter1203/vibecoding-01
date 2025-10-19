This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

### Development Server

Run the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

### Storybook

Run Storybook for component development:

```bash
npm run storybook
```

Open [http://localhost:6006](http://localhost:6006) to view the Storybook.

### stageWise (AI Coding Assistant)

stageWise는 개발 중인 앱을 위한 AI 코딩 어시스턴트입니다.

#### Storybook과 함께 사용 (권장)

1. 먼저 Storybook을 실행합니다:

```bash
npm run storybook
```

2. 새 터미널에서 stageWise를 실행합니다:

```bash
npm run stagewise:storybook
```

3. 브라우저에서 [http://localhost:6007](http://localhost:6007) 을 엽니다.
   - stageWise 툴바가 화면 하단에 나타납니다.
   - 컴포넌트를 선택하고 AI에게 질문하거나 수정 요청을 할 수 있습니다.

#### Next.js 개발 서버와 함께 사용

1. 먼저 개발 서버를 실행합니다:

```bash
npm run dev
```

2. 새 터미널에서 stageWise를 실행합니다:

```bash
npm run stagewise
```

3. 브라우저에서 stageWise가 제공하는 URL을 엽니다 (기본: <http://localhost:6007>).

## Project Structure

```text
src/
├── app/              # Next.js App Router
├── commons/
│   ├── components/   # 재사용 가능한 UI 컴포넌트
│   │   ├── button/
│   │   ├── input/
│   │   ├── pagination/
│   │   ├── searchbar/
│   │   ├── selectbox/
│   │   └── toggle/
│   ├── constants/    # 상수 정의 (colors, typography, urls, enums)
│   └── providers/    # React Context Providers
│       ├── modal/
│       ├── next-themes/
│       └── react-query/
└── ...
```

## Available Scripts

- `npm run dev` - Next.js 개발 서버 실행
- `npm run build` - 프로덕션 빌드
- `npm run start` - 프로덕션 서버 실행
- `npm run lint` - ESLint 실행
- `npm run storybook` - Storybook 개발 서버 실행
- `npm run build-storybook` - Storybook 정적 빌드
- `npm run stagewise` - stageWise 실행 (stagewise.json 설정 기반)
- `npm run stagewise:storybook` - Storybook용 stageWise 실행

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.

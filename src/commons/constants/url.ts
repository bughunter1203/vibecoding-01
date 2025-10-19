/**
 * URL Route Management System
 * 프로젝트의 모든 URL 경로를 중앙에서 관리
 * - 다이나믹 라우팅 지원
 * - 접근 권한 관리
 * - 레이아웃 설정 관리
 */

/**
 * 접근 권한 타입
 */
export enum AccessLevel {
  PUBLIC = 'PUBLIC',        // 누구나 접근 가능
  MEMBER_ONLY = 'MEMBER_ONLY', // 회원 전용
}

/**
 * 레이아웃 설정 인터페이스
 */
export interface LayoutConfig {
  header: {
    visible: boolean;
    logo: boolean;
    darkModeToggle: boolean;
  };
  banner: boolean;
  navigation: boolean;
  footer: boolean;
}

/**
 * 라우트 메타데이터 인터페이스
 */
export interface RouteMetadata {
  path: string;
  accessLevel: AccessLevel;
  layout: LayoutConfig;
  description?: string;
}

/**
 * URL 경로 상수
 */
export const PATHS = {
  // Auth
  AUTH: {
    LOGIN: '/auth/login',
    SIGNUP: '/auth/signup',
  },
  // Diaries
  DIARIES: {
    LIST: '/diaries',
    DETAIL: '/diaries/[id]',
  },
  // Pictures
  PICTURES: {
    LIST: '/pictures',
  },
} as const;

/**
 * 기본 레이아웃 설정
 */
const DEFAULT_LAYOUT: LayoutConfig = {
  header: {
    visible: true,
    logo: true,
    darkModeToggle: false,
  },
  banner: true,
  navigation: true,
  footer: true,
};

/**
 * 최소 레이아웃 (로그인/회원가입용)
 */
const MINIMAL_LAYOUT: LayoutConfig = {
  header: {
    visible: false,
    logo: false,
    darkModeToggle: false,
  },
  banner: false,
  navigation: false,
  footer: false,
};

/**
 * 상세 페이지 레이아웃
 */
const DETAIL_LAYOUT: LayoutConfig = {
  header: {
    visible: true,
    logo: true,
    darkModeToggle: false,
  },
  banner: false,
  navigation: false,
  footer: true,
};

/**
 * 라우트 설정
 */
export const ROUTES: Record<string, RouteMetadata> = {
  // 1) 로그인
  LOGIN: {
    path: PATHS.AUTH.LOGIN,
    accessLevel: AccessLevel.PUBLIC,
    layout: MINIMAL_LAYOUT,
    description: '로그인',
  },

  // 2) 회원가입
  SIGNUP: {
    path: PATHS.AUTH.SIGNUP,
    accessLevel: AccessLevel.PUBLIC,
    layout: MINIMAL_LAYOUT,
    description: '회원가입',
  },

  // 3) 일기목록
  DIARIES_LIST: {
    path: PATHS.DIARIES.LIST,
    accessLevel: AccessLevel.PUBLIC,
    layout: DEFAULT_LAYOUT,
    description: '일기목록',
  },

  // 4) 일기상세
  DIARIES_DETAIL: {
    path: PATHS.DIARIES.DETAIL,
    accessLevel: AccessLevel.MEMBER_ONLY,
    layout: DETAIL_LAYOUT,
    description: '일기상세',
  },

  // 5) 사진목록
  PICTURES_LIST: {
    path: PATHS.PICTURES.LIST,
    accessLevel: AccessLevel.PUBLIC,
    layout: DEFAULT_LAYOUT,
    description: '사진목록',
  },
} as const;

/**
 * Helper Functions
 */

/**
 * 다이나믹 라우트 URL 생성
 * @example
 * generatePath('/diaries/[id]', { id: '123' }) => '/diaries/123'
 */
export const generatePath = (
  path: string,
  params: Record<string, string | number>
): string => {
  let result = path;
  Object.entries(params).forEach(([key, value]) => {
    result = result.replace(`[${key}]`, String(value));
  });
  return result;
};

/**
 * 일기 상세 URL 생성
 */
export const getDiaryDetailUrl = (id: string | number): string => {
  return generatePath(PATHS.DIARIES.DETAIL, { id });
};

/**
 * 경로로부터 라우트 메타데이터 찾기
 */
export const findRouteByPath = (path: string): RouteMetadata | undefined => {
  return Object.values(ROUTES).find((route) => {
    // 다이나믹 라우트 패턴 매칭
    const pattern = route.path.replace(/\[([^\]]+)\]/g, '[^/]+');
    const regex = new RegExp(`^${pattern}$`);
    return regex.test(path);
  });
};

/**
 * 현재 경로가 회원 전용인지 확인
 */
export const isAuthRequired = (path: string): boolean => {
  const route = findRouteByPath(path);
  return route?.accessLevel === AccessLevel.MEMBER_ONLY;
};

/**
 * 현재 경로의 레이아웃 설정 가져오기
 */
export const getLayoutConfig = (path: string): LayoutConfig | undefined => {
  const route = findRouteByPath(path);
  return route?.layout;
};

/**
 * URL 유효성 검사
 */
export const isValidPath = (path: string): boolean => {
  return findRouteByPath(path) !== undefined;
};

/**
 * 모든 라우트 경로 목록 반환
 */
export const getAllPaths = (): string[] => {
  return Object.values(ROUTES).map((route) => route.path);
};

/**
 * Public 라우트 목록 반환
 */
export const getPublicPaths = (): string[] => {
  return Object.values(ROUTES)
    .filter((route) => route.accessLevel === AccessLevel.PUBLIC)
    .map((route) => route.path);
};

/**
 * Member Only 라우트 목록 반환
 */
export const getMemberOnlyPaths = (): string[] => {
  return Object.values(ROUTES)
    .filter((route) => route.accessLevel === AccessLevel.MEMBER_ONLY)
    .map((route) => route.path);
};

/**
 * 라우트 이름으로 경로 가져오기
 */
export const getPathByRouteName = (routeName: keyof typeof ROUTES): string => {
  return ROUTES[routeName].path;
};

/**
 * Default Export
 */
const urlModule = {
  PATHS,
  ROUTES,
  AccessLevel,
  generatePath,
  getDiaryDetailUrl,
  findRouteByPath,
  isAuthRequired,
  getLayoutConfig,
  isValidPath,
  getAllPaths,
  getPublicPaths,
  getMemberOnlyPaths,
  getPathByRouteName,
};

export default urlModule;

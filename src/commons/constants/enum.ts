/**
 * Enum Constants
 * 상수 정의 Enum 파일
 */

import { red, blue, gray, yellow, green } from './color';

/**
 * Emotion Enum
 * 감정 상태 enum
 */
export enum Emotion {
  HAPPY = 'HAPPY',
  SAD = 'SAD',
  ANGRY = 'ANGRY',
  SURPRISE = 'SURPRISE',
  ETC = 'ETC',
}

/**
 * Diary Filter Enum
 * 일기 감정 필터 enum
 */
export enum DiaryFilter {
  ALL = 'ALL',
  HAPPY = 'HAPPY',
  SAD = 'SAD',
  ANGRY = 'ANGRY',
  SURPRISE = 'SURPRISE',
}

/**
 * Emotion Data Interface
 * 감정 데이터 인터페이스
 */
export interface EmotionData {
  label: string;
  imageMedium: string;
  imageSmall: string;
  color: string;
}

/**
 * Emotion Image Size Type
 */
export type EmotionImageSize = 'medium' | 'small';

/**
 * Emotion Configuration
 * 감정 설정 데이터
 */
export const EMOTION_CONFIG: Record<Emotion, EmotionData> = {
  [Emotion.HAPPY]: {
    label: '행복해요',
    imageMedium: 'emotion-happy-m.png',
    imageSmall: 'emotion-happy-s.png',
    color: red.red60,
  },
  [Emotion.SAD]: {
    label: '슬퍼요',
    imageMedium: 'emotion-sad-m.png',
    imageSmall: 'emotion-sad-s.png',
    color: blue.blue60,
  },
  [Emotion.ANGRY]: {
    label: '화나요',
    imageMedium: 'emotion-angry-m.png',
    imageSmall: 'emotion-angry-s.png',
    color: gray.gray60,
  },
  [Emotion.SURPRISE]: {
    label: '놀랐어요',
    imageMedium: 'emotion-surprise-m.png',
    imageSmall: 'emotion-surprise-s.png',
    color: yellow.yellow60,
  },
  [Emotion.ETC]: {
    label: '기타',
    imageMedium: 'emotion-etc-m.png',
    imageSmall: 'emotion-etc-s.png',
    color: green.green60,
  },
} as const;

/**
 * Helper Functions
 */

/**
 * 감정 라벨을 가져옴
 */
export const getEmotionLabel = (emotion: Emotion): string => {
  return EMOTION_CONFIG[emotion].label;
};

/**
 * 감정 이미지를 가져옴
 */
export const getEmotionImage = (
  emotion: Emotion,
  size: EmotionImageSize = 'medium'
): string => {
  return size === 'medium'
    ? EMOTION_CONFIG[emotion].imageMedium
    : EMOTION_CONFIG[emotion].imageSmall;
};

/**
 * 감정 색상을 가져옴
 */
export const getEmotionColor = (emotion: Emotion): string => {
  return EMOTION_CONFIG[emotion].color;
};

/**
 * 감정 전체 데이터를 가져옴
 */
export const getEmotionData = (emotion: Emotion): EmotionData => {
  return EMOTION_CONFIG[emotion];
};

/**
 * 모든 감정을 가져옴
 */
export const getAllEmotions = (): Emotion[] => {
  return Object.values(Emotion);
};

/**
 * 라벨로부터 Emotion enum 찾기
 */
export const findEmotionByLabel = (label: string): Emotion | undefined => {
  const entry = Object.entries(EMOTION_CONFIG).find(
    ([, data]) => data.label === label
  );
  return entry ? (entry[0] as Emotion) : undefined;
};

/**
 * Emotion 유효성 검증
 */
export const isValidEmotion = (value: string): value is Emotion => {
  return Object.values(Emotion).includes(value as Emotion);
};

/**
 * Type Guards
 */
export const isEmotion = (value: unknown): value is Emotion => {
  return typeof value === 'string' && isValidEmotion(value);
};

/**
 * PictureFilter Enum
 * 사진 필터 상태 enum
 */
export enum PictureFilter {
  DEFAULT = 'DEFAULT',
  LANDSCAPE = 'LANDSCAPE',
  PORTRAIT = 'PORTRAIT',
}

/**
 * Picture Filter Size Interface
 * 사진 필터 크기 인터페이스
 */
export interface PictureFilterSize {
  width: number;
  height: number;
}

/**
 * Picture Filter Configuration
 * 사진 필터 설정 데이터 (데스크톱)
 */
export const PICTURE_FILTER_SIZE_MAP: Record<PictureFilter, PictureFilterSize> = {
  [PictureFilter.DEFAULT]: { width: 640, height: 640 },
  [PictureFilter.LANDSCAPE]: { width: 640, height: 480 },
  [PictureFilter.PORTRAIT]: { width: 480, height: 640 },
} as const;

/**
 * Picture Filter Configuration (Mobile)
 * 사진 필터 설정 데이터 (모바일, ≤767px)
 */
export const PICTURE_FILTER_SIZE_MAP_MOBILE: Record<PictureFilter, PictureFilterSize> = {
  [PictureFilter.DEFAULT]: { width: 280, height: 280 },
  [PictureFilter.LANDSCAPE]: { width: 280, height: 210 },
  [PictureFilter.PORTRAIT]: { width: 280, height: 372 },
} as const;

/**
 * Picture Filter Helper Functions
 */

/**
 * 필터에 따른 이미지 크기를 가져옴
 */
export const getPictureFilterSize = (filter: PictureFilter): PictureFilterSize => {
  return PICTURE_FILTER_SIZE_MAP[filter];
};

/**
 * 모든 필터를 가져옴
 */
export const getAllPictureFilters = (): PictureFilter[] => {
  return Object.values(PictureFilter);
};

/**
 * PictureFilter 유효성 검증
 */
export const isValidPictureFilter = (value: string): value is PictureFilter => {
  return Object.values(PictureFilter).includes(value as PictureFilter);
};

/**
 * Type Guards
 */
export const isPictureFilter = (value: unknown): value is PictureFilter => {
  return typeof value === 'string' && isValidPictureFilter(value);
};

/**
 * Default Export
 */
const emotionModule = {
  Emotion,
  EMOTION_CONFIG,
  getEmotionLabel,
  getEmotionImage,
  getEmotionColor,
  getEmotionData,
  getAllEmotions,
  findEmotionByLabel,
  isValidEmotion,
  isEmotion,
};

export default emotionModule;

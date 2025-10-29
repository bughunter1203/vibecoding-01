"use client";

import { useState } from "react";
import styles from "./styles.module.css";
import Input from "@/commons/components/input";
import Button from "@/commons/components/button";
import { Emotion, getAllEmotions, EMOTION_CONFIG } from "@/commons/constants/enum";

interface DiariesNewProps {
  onClose?: () => void;
}

export default function DiariesNew({ onClose }: DiariesNewProps) {
  const [selectedEmotion, setSelectedEmotion] = useState<Emotion>(Emotion.HAPPY);
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");

  const emotions = getAllEmotions();

  return (
    <div className={styles.wrapper}>
      {/* Header: full * 24 */}
      <div className={styles.header}>
        <h1 className={styles.headerTitle} data-testid="modal-title">일기 쓰기</h1>
      </div>

      {/* Gap: full * 40 */}
      <div className={styles.gap1}></div>

      {/* Emotion Box: full * 64 */}
      <div className={styles.emotionBox}>
        <p className={styles.emotionQuestion}>오늘 기분은 어땠나요?</p>
        <div className={styles.emotionRadioGroup}>
          {emotions.map((emotion) => (
            <label key={emotion} className={styles.emotionLabel}>
              <input
                type="radio"
                name="emotion"
                value={emotion}
                checked={selectedEmotion === emotion}
                onChange={() => setSelectedEmotion(emotion)}
                className={styles.emotionRadio}
              />
              <span className={styles.emotionText}>{EMOTION_CONFIG[emotion].label}</span>
            </label>
          ))}
        </div>
      </div>

      {/* Gap: full * 40 */}
      <div className={styles.gap2}></div>

      {/* Input Title: full * 76 */}
      <div className={styles.inputTitle}>
        <label className={styles.inputLabel}>제목</label>
        <Input
          variant="primary"
          theme="light"
          size="medium"
          placeholder="제목을 입력합니다."
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className={styles.titleInput}
        />
      </div>

      {/* Gap: full * 24 */}
      <div className={styles.gap3}></div>

      {/* Input Content: full * 156 */}
      <div className={styles.inputContent}>
        <label className={styles.inputLabel}>내용</label>
        <textarea
          className={styles.contentTextarea}
          placeholder="내용을 입력합니다."
          value={content}
          onChange={(e) => setContent(e.target.value)}
        />
      </div>

      {/* Gap: full * 40 */}
      <div className={styles.gap4}></div>

      {/* Footer: full * 48 */}
      <div className={styles.footer}>
        <Button
          variant="tertiary"
          theme="light"
          size="medium"
          className={styles.closeButton}
          onClick={onClose}
          data-testid="modal-close-button"
        >
          닫기
        </Button>
        <Button
          variant="primary"
          theme="light"
          size="medium"
          className={styles.submitButton}
        >
          등록하기
        </Button>
      </div>
    </div>
  );
}

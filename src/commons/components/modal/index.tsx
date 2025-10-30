import styles from "./styles.module.css";
import Button from "@/commons/components/button";

type ModalVariant = "info" | "danger";
type ModalActions = "single" | "dual";
type ModalTheme = "light" | "dark";

interface ModalProps {
  variant?: ModalVariant;
  actions?: ModalActions;
  theme?: ModalTheme;
  title: string;
  description: string;
  onConfirm?: () => void;
  onCancel?: () => void;
  confirmText?: string;
  cancelText?: string;
}

export default function Modal({
  variant = "info",
  actions = "single",
  theme = "light",
  title,
  description,
  onConfirm,
  onCancel,
  confirmText = "확인",
  cancelText = "취소",
}: ModalProps) {
  const modalClass = [
    styles.modal,
    styles[`variant-${variant}`],
    styles[`theme-${theme}`],
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <div className={modalClass}>
      {/* 텍스트 영역 */}
      <div className={styles.textArea}>
        <h2 className={styles.title}>{title}</h2>
        <p className={styles.description}>{description}</p>
      </div>

      {/* 버튼 영역 */}
      {actions === "single" ? (
        <div className={styles.buttonAreaSingle}>
          <Button
            variant="primary"
            size="medium"
            theme="light"
            onClick={onConfirm}
            className={styles.buttonSingle}
          >
            {confirmText}
          </Button>
        </div>
      ) : (
        <div className={styles.buttonAreaDual}>
          <Button
            variant="secondary"
            size="medium"
            theme="light"
            onClick={onCancel}
            className={styles.buttonDual}
            data-testid="continue-button"
          >
            {cancelText}
          </Button>
          <Button
            variant="primary"
            size="medium"
            theme="light"
            onClick={onConfirm}
            className={styles.buttonDual}
            data-testid="cancel-button"
          >
            {confirmText}
          </Button>
        </div>
      )}
    </div>
  );
}

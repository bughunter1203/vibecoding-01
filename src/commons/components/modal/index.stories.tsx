import type { Meta, StoryObj } from "@storybook/nextjs";
import Modal from "./index";

const meta = {
  title: "Components/Modal",
  component: Modal,
  parameters: {
    layout: "centered",
  },
  tags: ["autodocs"],
  argTypes: {
    variant: {
      control: "select",
      options: ["info", "danger"],
    },
    actions: {
      control: "select",
      options: ["single", "dual"],
    },
    theme: {
      control: "select",
      options: ["light", "dark"],
    },
  },
} satisfies Meta<typeof Modal>;

export default meta;
type Story = StoryObj<typeof meta>;

export const InfoSingle: Story = {
  args: {
    variant: "info",
    actions: "single",
    theme: "light",
    title: "일기 등록 완료",
    description: "등록이 완료 되었습니다.",
    confirmText: "확인",
    onConfirm: () => console.log("확인 클릭"),
  },
};

export const InfoDual: Story = {
  args: {
    variant: "info",
    actions: "dual",
    theme: "light",
    title: "일기 등록 취소",
    description: "일기 등록을 취소 하시겠어요?",
    confirmText: "등록 취소",
    cancelText: "계속 작성",
    onConfirm: () => console.log("확인 클릭"),
    onCancel: () => console.log("취소 클릭"),
  },
};

export const DangerSingle: Story = {
  args: {
    variant: "danger",
    actions: "single",
    theme: "light",
    title: "일기 삭제",
    description: "정말로 삭제하시겠습니까?",
    confirmText: "삭제",
    onConfirm: () => console.log("삭제 클릭"),
  },
};

export const DangerDual: Story = {
  args: {
    variant: "danger",
    actions: "dual",
    theme: "light",
    title: "일기 삭제",
    description: "삭제된 일기는 복구할 수 없습니다.",
    confirmText: "삭제",
    cancelText: "취소",
    onConfirm: () => console.log("삭제 클릭"),
    onCancel: () => console.log("취소 클릭"),
  },
};

export const DarkTheme: Story = {
  args: {
    variant: "info",
    actions: "single",
    theme: "dark",
    title: "다크 테마 모달",
    description: "다크 테마가 적용된 모달입니다.",
    confirmText: "확인",
    onConfirm: () => console.log("확인 클릭"),
  },
  parameters: {
    backgrounds: { default: "dark" },
  },
};

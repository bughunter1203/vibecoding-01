import type { Meta, StoryObj } from '@storybook/nextjs';
import Selectbox from './index';

const meta = {
  title: 'Components/Selectbox',
  component: Selectbox,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    variant: {
      control: 'select',
      options: ['primary', 'secondary', 'tertiary'],
    },
    size: {
      control: 'select',
      options: ['small', 'medium', 'large'],
    },
    theme: {
      control: 'select',
      options: ['light', 'dark'],
    },
  },
  decorators: [
    (Story) => (
      <div style={{ width: '320px' }}>
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof Selectbox>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Primary: Story = {
  args: {
    variant: 'primary',
    size: 'medium',
    theme: 'light',
    children: (
      <>
        <option value="">옵션을 선택하세요</option>
        <option value="1">옵션 1</option>
        <option value="2">옵션 2</option>
        <option value="3">옵션 3</option>
      </>
    ),
  },
};

export const Secondary: Story = {
  args: {
    variant: 'secondary',
    size: 'medium',
    theme: 'light',
    children: (
      <>
        <option value="">옵션을 선택하세요</option>
        <option value="1">옵션 1</option>
        <option value="2">옵션 2</option>
        <option value="3">옵션 3</option>
      </>
    ),
  },
};

export const Tertiary: Story = {
  args: {
    variant: 'tertiary',
    size: 'medium',
    theme: 'light',
    children: (
      <>
        <option value="">옵션을 선택하세요</option>
        <option value="1">옵션 1</option>
        <option value="2">옵션 2</option>
        <option value="3">옵션 3</option>
      </>
    ),
  },
};

export const Small: Story = {
  args: {
    variant: 'primary',
    size: 'small',
    theme: 'light',
    children: (
      <>
        <option value="">작은 선택</option>
        <option value="1">옵션 1</option>
        <option value="2">옵션 2</option>
      </>
    ),
  },
};

export const Medium: Story = {
  args: {
    variant: 'primary',
    size: 'medium',
    theme: 'light',
    children: (
      <>
        <option value="">중간 선택</option>
        <option value="1">옵션 1</option>
        <option value="2">옵션 2</option>
      </>
    ),
  },
};

export const Large: Story = {
  args: {
    variant: 'primary',
    size: 'large',
    theme: 'light',
    children: (
      <>
        <option value="">큰 선택</option>
        <option value="1">옵션 1</option>
        <option value="2">옵션 2</option>
      </>
    ),
  },
};

export const Dark: Story = {
  args: {
    variant: 'primary',
    size: 'medium',
    theme: 'dark',
    children: (
      <>
        <option value="">다크 선택</option>
        <option value="1">옵션 1</option>
        <option value="2">옵션 2</option>
      </>
    ),
  },
  parameters: {
    backgrounds: { default: 'dark' },
  },
};

export const Disabled: Story = {
  args: {
    variant: 'primary',
    size: 'medium',
    theme: 'light',
    disabled: true,
    children: (
      <>
        <option value="">비활성 선택</option>
        <option value="1">옵션 1</option>
        <option value="2">옵션 2</option>
      </>
    ),
  },
};

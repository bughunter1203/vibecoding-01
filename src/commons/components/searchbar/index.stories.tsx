import type { Meta, StoryObj } from '@storybook/nextjs';
import Searchbar from './index';

const meta = {
  title: 'Components/Searchbar',
  component: Searchbar,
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
      <div style={{ width: '400px' }}>
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof Searchbar>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Primary: Story = {
  args: {
    variant: 'primary',
    size: 'medium',
    theme: 'light',
    placeholder: '검색어를 입력하세요',
    onSearch: (value) => console.log('Search:', value),
  },
};

export const Secondary: Story = {
  args: {
    variant: 'secondary',
    size: 'medium',
    theme: 'light',
    placeholder: '검색어를 입력하세요',
    onSearch: (value) => console.log('Search:', value),
  },
};

export const Tertiary: Story = {
  args: {
    variant: 'tertiary',
    size: 'medium',
    theme: 'light',
    placeholder: '검색어를 입력하세요',
    onSearch: (value) => console.log('Search:', value),
  },
};

export const Small: Story = {
  args: {
    variant: 'primary',
    size: 'small',
    theme: 'light',
    placeholder: '작은 검색',
    onSearch: (value) => console.log('Search:', value),
  },
};

export const Medium: Story = {
  args: {
    variant: 'primary',
    size: 'medium',
    theme: 'light',
    placeholder: '중간 검색',
    onSearch: (value) => console.log('Search:', value),
  },
};

export const Large: Story = {
  args: {
    variant: 'primary',
    size: 'large',
    theme: 'light',
    placeholder: '큰 검색',
    onSearch: (value) => console.log('Search:', value),
  },
};

export const Dark: Story = {
  args: {
    variant: 'primary',
    size: 'medium',
    theme: 'dark',
    placeholder: '다크 검색',
    onSearch: (value) => console.log('Search:', value),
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
    placeholder: '비활성 검색',
    disabled: true,
    onSearch: (value) => console.log('Search:', value),
  },
};

export const WithValue: Story = {
  args: {
    variant: 'primary',
    size: 'medium',
    theme: 'light',
    value: '입력된 검색어',
    readOnly: true,
    onSearch: (value) => console.log('Search:', value),
  },
};

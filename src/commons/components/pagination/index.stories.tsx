import type { Meta, StoryObj } from '@storybook/nextjs';
import { useState } from 'react';
import Pagination from './index';

const meta = {
  title: 'Components/Pagination',
  component: Pagination,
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
    currentPage: {
      control: 'number',
    },
    totalPages: {
      control: 'number',
    },
  },
} satisfies Meta<typeof Pagination>;

export default meta;
type Story = StoryObj<typeof meta>;

const PaginationWithState = (args: React.ComponentProps<typeof Pagination>) => {
  const [currentPage, setCurrentPage] = useState(args.currentPage || 1);
  return (
    <Pagination
      {...args}
      currentPage={currentPage}
      onPageChange={setCurrentPage}
    />
  );
};

export const Primary: Story = {
  render: PaginationWithState,
  args: {
    variant: 'primary',
    size: 'medium',
    theme: 'light',
    currentPage: 1,
    totalPages: 10,
    onPageChange: () => {},
  },
};

export const Secondary: Story = {
  render: PaginationWithState,
  args: {
    variant: 'secondary',
    size: 'medium',
    theme: 'light',
    currentPage: 1,
    totalPages: 10,
    onPageChange: () => {},
  },
};

export const Tertiary: Story = {
  render: PaginationWithState,
  args: {
    variant: 'tertiary',
    size: 'medium',
    theme: 'light',
    currentPage: 1,
    totalPages: 10,
    onPageChange: () => {},
  },
};

export const Small: Story = {
  render: PaginationWithState,
  args: {
    variant: 'primary',
    size: 'small',
    theme: 'light',
    currentPage: 1,
    totalPages: 10,
    onPageChange: () => {},
  },
};

export const Medium: Story = {
  render: PaginationWithState,
  args: {
    variant: 'primary',
    size: 'medium',
    theme: 'light',
    currentPage: 1,
    totalPages: 10,
    onPageChange: () => {},
  },
};

export const Large: Story = {
  render: PaginationWithState,
  args: {
    variant: 'primary',
    size: 'large',
    theme: 'light',
    currentPage: 1,
    totalPages: 10,
    onPageChange: () => {},
  },
};

export const Dark: Story = {
  render: PaginationWithState,
  args: {
    variant: 'primary',
    size: 'medium',
    theme: 'dark',
    currentPage: 1,
    totalPages: 10,
    onPageChange: () => {},
  },
  parameters: {
    backgrounds: { default: 'dark' },
  },
};

export const MiddlePage: Story = {
  render: PaginationWithState,
  args: {
    variant: 'primary',
    size: 'medium',
    theme: 'light',
    currentPage: 5,
    totalPages: 10,
    onPageChange: () => {},
  },
};

export const FewPages: Story = {
  render: PaginationWithState,
  args: {
    variant: 'primary',
    size: 'medium',
    theme: 'light',
    currentPage: 2,
    totalPages: 3,
    onPageChange: () => {},
  },
};

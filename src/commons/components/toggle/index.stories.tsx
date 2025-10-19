import type { Meta, StoryObj } from '@storybook/nextjs';
import { useState } from 'react';
import Toggle from './index';

const meta = {
  title: 'Components/Toggle',
  component: Toggle,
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
} satisfies Meta<typeof Toggle>;

export default meta;
type Story = StoryObj<typeof meta>;

const ToggleWithState = (args: React.ComponentProps<typeof Toggle>) => {
  const [checked, setChecked] = useState(args.checked || false);
  return (
    <Toggle
      {...args}
      checked={checked}
      onChange={(e) => setChecked(e.target.checked)}
    />
  );
};

export const Primary: Story = {
  render: ToggleWithState,
  args: {
    variant: 'primary',
    size: 'medium',
    theme: 'light',
    checked: false,
  },
};

export const Secondary: Story = {
  render: ToggleWithState,
  args: {
    variant: 'secondary',
    size: 'medium',
    theme: 'light',
    checked: false,
  },
};

export const Tertiary: Story = {
  render: ToggleWithState,
  args: {
    variant: 'tertiary',
    size: 'medium',
    theme: 'light',
    checked: false,
  },
};

export const Small: Story = {
  render: ToggleWithState,
  args: {
    variant: 'primary',
    size: 'small',
    theme: 'light',
    checked: false,
  },
};

export const Medium: Story = {
  render: ToggleWithState,
  args: {
    variant: 'primary',
    size: 'medium',
    theme: 'light',
    checked: false,
  },
};

export const Large: Story = {
  render: ToggleWithState,
  args: {
    variant: 'primary',
    size: 'large',
    theme: 'light',
    checked: false,
  },
};

export const Dark: Story = {
  render: ToggleWithState,
  args: {
    variant: 'primary',
    size: 'medium',
    theme: 'dark',
    checked: false,
  },
  parameters: {
    backgrounds: { default: 'dark' },
  },
};

export const Checked: Story = {
  render: ToggleWithState,
  args: {
    variant: 'primary',
    size: 'medium',
    theme: 'light',
    checked: true,
  },
};

export const Disabled: Story = {
  args: {
    variant: 'primary',
    size: 'medium',
    theme: 'light',
    checked: false,
    disabled: true,
  },
};

export const DisabledChecked: Story = {
  args: {
    variant: 'primary',
    size: 'medium',
    theme: 'light',
    checked: true,
    disabled: true,
  },
};

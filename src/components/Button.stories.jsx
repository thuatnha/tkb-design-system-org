import React from "react";
import { Button } from "./Button";

export default {
  title: "components/Button",
  component: Button,
  tags: ["autodocs"],
  argTypes: {
    variant: {
      control: { type: "select" },
      options: [
        "primary",
        "secondary",
        "outline",
        "ghost",
        "brand",
        "brand-reverse",
      ],
    },
    size: {
      control: { type: "select" },
      options: ["sm", "md", "lg"],
    },
    disabled: {
      control: { type: "boolean" },
    },
    label: {
      control: { type: "text" },
    },
    onClick: { action: "clicked" },
  },
};

// Brand Story
export const Brand = {
  args: {
    variant: "brand",
    label: "Brand Green",
  },
};

// Brand Reverse Story
export const BrandReverse = {
  args: {
    variant: "brand-reverse",
    label: "Brand Reverse White",
  },
};

// Primary Story
export const Primary = {
  args: {
    variant: "primary",
    label: "Primary Button",
  },
};

// Secondary Story
export const Secondary = {
  args: {
    variant: "secondary",
    label: "Secondary Button",
  },
};

// Outline Story
export const Outline = {
  args: {
    variant: "outline",
    label: "Outline Button",
  },
};

// Ghost Story
export const Ghost = {
  args: {
    variant: "ghost",
    label: "Ghost Button",
  },
};

// Custom children story
export const WithIcon = {
  render: (args) => (
    <Button {...args}>
      <svg
        className="w-5 h-5"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="2"
          d="M12 4v16m8-8H4"
        />
      </svg>
      {args.label}
    </Button>
  ),
  args: {
    variant: "primary",
    label: "Add Item",
  },
};

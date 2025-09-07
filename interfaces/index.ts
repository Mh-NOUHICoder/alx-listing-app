/**
 * interfaces/index.ts
 * Centralized TypeScript interfaces used across the app.
 */

export interface CardProps {
  id?: string | number;
  title: string;
  description?: string;
  imageUrl?: string;
}

export interface ButtonProps {
  label: string;
  onClick?: () => void | Promise<void>;
  className?: string;
  disabled?: boolean;
}

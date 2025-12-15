import React from "react";
import "./button.scss";
import clsx from "clsx";

type ButtonVariant = "primary" | "secondary";
type ButtonSize = "md" | "lg";

interface ButtonProps {
  label: string;
  variant?: ButtonVariant;
  size?: ButtonSize;
  icon?: React.ReactNode;
  onClick?: () => void;
  disabled?: boolean;
  className?: string;
}

export default function Button({
  label,
  variant = "primary",
  size = "md",
  icon,
  onClick,
  disabled = false,
  className,
}: ButtonProps) {
  return (
    <button
      className={clsx(
        "button",
        `button--${variant}`,
        `button--${size}`,
        className
      )}
      onClick={onClick}
      disabled={disabled}
      aria-label={label}
    >
      <span className="button__label">{label}</span>

      {icon && <span className="button__icon">{icon}</span>}
    </button>
  );
}

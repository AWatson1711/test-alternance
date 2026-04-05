import "./button.scss";
import type { JSX } from "react";

interface ButtonProps {
  label?: string;
  onClick?: () => void;
  variant?: string;
  disabled?: boolean;
  IconeLeft?: {
    icon: JSX.Element;
    size?: number;
  };
  IconeRight?: {
    icon: JSX.Element;
    size?: number;
  };
  IconeInBorder?: {
    icon: JSX.Element;
    size?: number;
  };
  addon?: string;
  count?: number;
  badge?: string;
}

const Button = ({
  label = "Bouton",
  onClick,
  variant = "primary",
  disabled = false,
  IconeLeft,
  IconeInBorder,
  IconeRight,
  count,
  addon,
  badge,
}: ButtonProps) => {
  return (
    <button
      onClick={onClick}
      className={`btn ${variant} flex`}
      disabled={disabled}
    >
      <div className="flex group">
        {IconeLeft && IconeLeft?.icon}
        {label}
        {IconeRight && IconeRight?.icon}
        <span className={badge}>{count}</span>
      </div>
      <div className={addon}>{IconeInBorder && IconeInBorder?.icon}</div>
    </button>
  );
};

export default Button;

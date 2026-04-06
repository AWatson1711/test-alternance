import type { Icon } from "@phosphor-icons/react";
import "./button.scss";

interface ButtonProps {
  label?: string;
  onClick?: () => void;
  variant?: string;
  disabled?: boolean;
  IconeLeft?: Icon;
  IconeRight?: Icon;
  IconeInBorder?: Icon;
  addon?: string;
  count?: number;
  size?: "m" | "xs" | "s";
}

const Button = ({
  label,
  onClick,
  variant = "primary",
  disabled = false,
  IconeLeft,
  IconeInBorder,
  IconeRight,
  count,
  size = "xs",
}: // addon,
ButtonProps) => {
  return (
    <button
      onClick={onClick}
      className={`btn ${variant} flex ${size}`}
      disabled={disabled}
    >
      <div className="flex group">
        {IconeLeft && <IconeLeft className="icon" />}
        {label}
        {IconeRight && <IconeRight className="icon" />}
        {count !== undefined && <span className="badge">{count}</span>}
      </div>
      {IconeInBorder && (
        <div className={"addon flex"}>{<IconeInBorder className="icon" />}</div>
      )}
    </button>
  );
};

export default Button;

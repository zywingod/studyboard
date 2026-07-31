import { ButtonHTMLAttributes } from "react";

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "primary" | "secondary";
};

export default function Button({
    variant = "primary",
    className = "",
    ...props
  }: ButtonProps) {
    const baseClasses = "px-4 py-2 rounded-md text-sm ffont-medium transition-colors";
    const style = 
        variant === "primary"
        ? "bg-blue-600 text-white hover:bg-blue-700"
        : "bg-gray-200 text-gray-800 hover:bg-gray-300";

    return (
        <button className={`${baseClasses} ${style} ${className}`} {...props} />
    );
}
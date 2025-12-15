import React from "react";
import clsx from "clsx";

type ButtonVariant = "primary" | "secondary" | "danger" | "success";
type ButtonSize = "sm" | "md" | "lg";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
	variant?: ButtonVariant;
	size?: ButtonSize;
	className?: string;
}

const variantClasses: Record<ButtonVariant, string> = {
	primary: "bg-blue-500 hover:bg-blue-600 text-white",
	secondary: "bg-gray-500 hover:bg-gray-600 text-white",
	danger: "bg-red-500 hover:bg-red-600 text-white",
	success: "bg-green-500 hover:bg-green-600 text-white",
};

const sizeClasses: Record<ButtonSize, string> = {
	sm: "px-2 py-1 text-sm",
	md: "px-4 py-2 text-base",
	lg: "px-6 py-3 text-lg",
};

const Button: React.FC<ButtonProps> = ({
	variant = "primary",
	size = "md",
	className,
	...props
}) => {
	const isFullWidth = className?.includes("w-full");

	return (
		<button
			className={clsx(
				"rounded font-medium transition-transform transition-colors shadow-md",
				isFullWidth
					? "active:scale-99 active:shadow-sm" // softer press effect
					: "active:scale-95 active:shadow-sm", // normal press effect
				variantClasses[variant],
				sizeClasses[size],
				className
			)}
			{...props}
		/>
	);
};

export default Button;

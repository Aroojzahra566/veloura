import { type ReactNode } from "react";

interface ContainerProps {
  children: ReactNode;
  className?: string;
  as?: "div" | "section";
}

export function Container({
  children,
  className = "",
  as: Tag = "div",
}: ContainerProps) {
  return (
    <Tag className={`site-container mx-auto w-full max-w-[1400px] px-6 lg:px-10 ${className}`}>
      {children}
    </Tag>
  );
}

import { ReactNode } from "react";

interface GlassCardProps {
  children: ReactNode;
  className?: string;
  hover?: boolean;
}

export default function GlassCard({
  children,
  className = "",
  hover = true,
}: GlassCardProps) {
  return (
    <div
      className={`glass rounded-2xl p-6 ${
        hover
          ? "transition-all duration-300 ease-out hover:shadow-lg hover:-translate-y-2"
          : ""
      } ${className}`}
    >
      {children}
    </div>
  );
}

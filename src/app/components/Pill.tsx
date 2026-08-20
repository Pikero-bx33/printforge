import type { PillProps } from "@/app/types/index";

export default function Pill({ children, className = "", ...restProps }: PillProps) {
  return (
    <span
      className={`inline-block bg-transparent border border-gray-400 rounded-full px-3 py-1 text-sm text-gray-800 ${className}`}
      {...restProps}
    >
      {children}
    </span>
  )
}

import type { SelectHTMLAttributes } from "react";
import type { ReactNode } from "react";

/**
 * A native select with the arrow removed, so the dropdown icon is always
 * placed inside the field with a right padding instead of touching the edge.
 */
export default function SelectField({
  className = "",
  children,
  ...props
}: SelectHTMLAttributes<HTMLSelectElement> & { children: ReactNode }) {
  return (
    <div className="relative">
      <select
        {...props}
        className={`w-full appearance-none pr-12 ${className}`}
      >
        {children}
      </select>
      <svg
        aria-hidden
        viewBox="0 0 20 20"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 h-4 w-4"
        style={{ color: "#ec4b67" }}
      >
        <path
          d="M5 7.5L10 12.5L15 7.5"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </div>
  );
}

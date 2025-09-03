
import { SVGProps } from "react";

export function IconRust(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" {...props}>
      <path
        d="M3 12h18M3 6h12M9 18h12M12 3v18"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M12 12a3 3 0 1 0 6 0a3 3 0 1 0-6 0z"
        stroke="currentColor"
        strokeWidth="2"
      />
    </svg>
  );
}

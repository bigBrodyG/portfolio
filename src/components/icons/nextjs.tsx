
import { SVGProps } from "react";

export function IconNextjs(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      aria-label="Next.js logomark"
      role="img"
      viewBox="0 0 180 180"
      {...props}
    >
      <mask
        id="a"
        style={{ maskType: "alpha" }}
        maskUnits="userSpaceOnUse"
        x="0"
        y="0"
        width="180"
        height="180"
      >
        <circle cx="90" cy="90" r="90" fill="currentColor"></circle>
      </mask>
      <g mask="url(#a)">
        <circle
          cx="90"
          cy="90"
          r="90"
          fill="currentColor"
          className="text-primary-foreground"
        ></circle>
        <path
          d="M149.509 157.52L69.142 54H54v71.94h15.114V78.343l74.395 99.177H149.51z"
          fill="hsl(var(--background))"
        ></path>
        <path d="M111 54h15.114v72h-15.114z" fill="hsl(var(--background))"></path>
      </g>
    </svg>
  );
}

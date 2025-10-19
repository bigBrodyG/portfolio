import { SVGProps } from "react";

export function IconBurpsuite(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 128 128" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Burp Suite logo" {...props}>
      <rect width="128" height="128" rx="26" fill="#ff7043" />
      <path
        d="M42 36h24l-10 24h16L46 92l8-28H42z"
        fill="#fff"
        fillOpacity="0.92"
      />
      <path
        d="M74 36h12l-8 20h15L82 92l4-26H70z"
        fill="#fff"
        fillOpacity="0.78"
      />
    </svg>
  );
}

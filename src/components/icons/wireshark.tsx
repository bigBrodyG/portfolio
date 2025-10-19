import { SVGProps } from "react";

export function IconWireshark(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 128 128" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Wireshark logo" {...props}>
      <defs>
        <linearGradient id="wsGradient" x1="0" x2="1" y1="1" y2="0">
          <stop offset="0" stopColor="#1e3a8a" />
          <stop offset="1" stopColor="#38bdf8" />
        </linearGradient>
      </defs>
      <rect width="128" height="128" rx="26" fill="url(#wsGradient)" />
      <path
        d="M34 84c8-26.5 29.5-50 60-60-7 16-9.5 29-6.5 38 3.5 9.5 12.5 14.5 27 15.5-9.5 12-25 18.5-46.5 18.5S37.5 94.5 34 84z"
        fill="#e0f2fe"
        fillOpacity="0.85"
      />
    </svg>
  );
}

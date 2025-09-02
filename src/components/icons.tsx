import type { SVGProps } from 'react';

export function GutIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <path d="M12 2c-4 0-6 2.5-6 5.5S8 13.5 12 13.5s6-2.5 6-6S16 2 12 2z" />
      <path d="M12 13.5c-4 0-6 2.5-6 5.5S8 22 12 22s6-2.5 6-5.5c0-3-2-5.5-6-5.5z" />
      <path d="M12 2v20" />
    </svg>
  );
}

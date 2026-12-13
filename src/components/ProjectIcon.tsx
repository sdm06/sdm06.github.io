import type { SVGProps } from 'react';

type ProjectIconProps = SVGProps<SVGSVGElement> & {
  projectId: string;
};

export function ProjectIcon({ projectId, ...props }: ProjectIconProps) {
  const common = {
    'aria-hidden': true as const,
    focusable: 'false' as const,
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 1.7,
    strokeLinecap: 'round' as const,
    strokeLinejoin: 'round' as const,
    ...props,
  };

  switch (projectId) {
    case 'secure-supply-chain-inventory':
      return (
        <svg {...common}>
          <path d="M12 3 5 6v5c0 4.4 2.9 8.5 7 10 4.1-1.5 7-5.6 7-10V6l-7-3Z" />
          <path d="m9 12 2 2 4-4" />
        </svg>
      );
    case 'chatserver':
      return (
        <svg {...common}>
          <rect x="3" y="4" width="18" height="16" rx="2" />
          <path d="m7 9 3 3-3 3M13 15h4" />
        </svg>
      );
    case 'netlens':
      return (
        <svg {...common}>
          <circle cx="12" cy="12" r="8" />
          <circle cx="12" cy="12" r="3" />
          <path d="M12 4v3M20 12h-3M12 20v-3M4 12h3" />
        </svg>
      );
    case 'password-manager':
      return (
        <svg {...common}>
          <circle cx="8" cy="15" r="4" />
          <path d="m11 12 8-8M17 6l3 3M14 9l2 2" />
        </svg>
      );
    case 'quizloop':
      return (
        <svg {...common}>
          <path d="M9 6h11M9 12h11M9 18h11" />
          <path d="m3 6 1.5 1.5L7 5M3 12l1.5 1.5L7 11M3 18l1.5 1.5L7 17" />
        </svg>
      );
    case 'web-app-template':
      return (
        <svg {...common}>
          <rect x="3" y="4" width="18" height="16" rx="2" />
          <path d="M3 9h18M7 6.5h.01M10 6.5h.01" />
          <path d="M7 13h5M7 16h8" />
        </svg>
      );
    case 'city-traffic-analytics':
      return (
        <svg {...common}>
          <path d="M3 21h18" />
          <path d="M6 21V12M11 21V5M16 21v-7M21 21v-11" />
        </svg>
      );
    case 'secops-scanner':
      return (
        <svg {...common}>
          <path d="M12 3 5 6v5c0 4.4 2.9 8.5 7 10 4.1-1.5 7-5.6 7-10V6l-7-3Z" />
          <circle cx="10.5" cy="11" r="2.5" />
          <path d="m12.5 13 2.5 2.5" />
        </svg>
      );
    default:
      return (
        <svg {...common}>
          <path d="M4 7h6l2 2h8v9a2 2 0 0 1-2 2H4V7Z" />
          <path d="M4 7V5a2 2 0 0 1 2-2h5l2 2h5" />
        </svg>
      );
  }
}

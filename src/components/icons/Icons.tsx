/* eslint-disable react-refresh/only-export-components -- icons are created by a factory */
import React from "react";

/**
 * Icon set drawn by IconMCP (outline style, 16-unit grid).
 *
 * Export names match the previous lucide-react names so call sites only swap
 * their import path. Stroke width is expressed in 24px units like before
 * (default 1.5) and is scaled to the 16-unit grid here.
 */

export interface IconProps extends Omit<
  React.SVGProps<SVGSVGElement>,
  "size" | "strokeWidth"
> {
  size?: number | string;
  strokeWidth?: number | string;
}

export type IconComponent = React.ComponentType<IconProps>;

const DEFAULT_STROKE = 1.5;

function createIcon(displayName: string, children: React.ReactNode) {
  const Icon: IconComponent = ({
    size = 24,
    strokeWidth = DEFAULT_STROKE,
    ...props
  }) => (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={size}
      height={size}
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth={(Number(strokeWidth) * 16) / 24}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      {children}
    </svg>
  );
  Icon.displayName = displayName;
  return Icon;
}

const Dot = ({ cx, cy, r = 0.66 }: { cx: number; cy: number; r?: number }) => (
  <circle cx={cx} cy={cy} r={r} fill="currentColor" stroke="none" />
);

export const Activity = createIcon(
  "Activity",
  <path d="M1.75 8 L4.5 8 L6.25 3 L9.75 13 L11.5 8 L14.25 8" />,
);

export const User = createIcon(
  "User",
  <>
    <circle cx="8" cy="5" r="2.75" />
    <path d="M2.75 13.75 C3.3 11.15 5.4 9.5 8 9.5 C10.6 9.5 12.7 11.15 13.25 13.75" />
  </>,
);
export const UserRound = User;

export const X = createIcon(
  "X",
  <>
    <line x1="3.75" y1="3.75" x2="12.25" y2="12.25" />
    <line x1="12.25" y1="3.75" x2="3.75" y2="12.25" />
  </>,
);

export const AlertCircle = createIcon(
  "AlertCircle",
  <>
    <circle cx="8" cy="8" r="6" />
    <line x1="8" y1="5.25" x2="8" y2="8.75" />
    <Dot cx={8} cy={11.15} />
  </>,
);

export const AlertTriangle = createIcon(
  "AlertTriangle",
  <>
    <path d="M9.311 4.36 L13.012 11.022 C13.567 12.021 12.844 13.25 11.701 13.25 L4.299 13.25 C3.156 13.25 2.433 12.021 2.988 11.022 L6.689 4.36 C7.26 3.332 8.74 3.332 9.311 4.36 Z" />
    <line x1="8" y1="6.25" x2="8" y2="8.75" />
    <Dot cx={8} cy={10.9} />
  </>,
);

const arrowParts = (
  <>
    <line x1="2.75" y1="8" x2="13.25" y2="8" />
    <path d="M8.5 3.25 L13.25 8 L8.5 12.75" />
  </>
);
export const ArrowDown = createIcon(
  "ArrowDown",
  <g transform="rotate(90 8 8)">{arrowParts}</g>,
);
export const ArrowLeft = createIcon(
  "ArrowLeft",
  <g transform="rotate(180 8 8)">{arrowParts}</g>,
);
export const ArrowUp = createIcon(
  "ArrowUp",
  <g transform="rotate(-90 8 8)">{arrowParts}</g>,
);

export const ArrowUpRight = createIcon(
  "ArrowUpRight",
  <>
    <line x1="3.5" y1="12.5" x2="12.5" y2="3.5" />
    <path d="M6 3.5 L12.5 3.5 L12.5 10" />
  </>,
);

export const Award = createIcon(
  "Award",
  <>
    <path d="M6.1 6.75 L4.373 2.843 C4.197 2.446 4.488 2 4.921 2 L11.079 2 C11.512 2 11.803 2.446 11.627 2.843 L9.9 6.75" />
    <circle cx="8" cy="10" r="3.75" />
    <circle cx="8" cy="10" r="1.25" />
  </>,
);

export const CheckCircle = createIcon(
  "CheckCircle",
  <>
    <circle cx="8" cy="8" r="6" />
    <path d="M5.25 8.25 L7.25 10.25 L10.75 6.25" />
  </>,
);
export const CheckCircle2 = CheckCircle;

export const ChevronRight = createIcon(
  "ChevronRight",
  <path d="M5.875 3.75 L10.125 8 L5.875 12.25" />,
);
export const ChevronLeft = createIcon(
  "ChevronLeft",
  <g transform="rotate(180 8 8)">
    <path d="M5.875 3.75 L10.125 8 L5.875 12.25" />
  </g>,
);

export const ClipboardList = createIcon(
  "ClipboardList",
  <>
    <path d="M5.75 3 L4.375 3 C3.616 3 3 3.616 3 4.375 L3 12 C3 13.105 3.895 14 5 14 L11 14 C12.105 14 13 13.105 13 12 L13 4.375 C13 3.616 12.384 3 11.625 3 L10.25 3" />
    <rect x="5.75" y="1.75" width="4.5" height="2.5" rx="0.8" />
    <Dot cx={5.5} cy={7.5} />
    <line x1="7.75" y1="7.5" x2="10.5" y2="7.5" />
    <Dot cx={5.5} cy={10.75} />
    <line x1="7.75" y1="10.75" x2="10.5" y2="10.75" />
  </>,
);

export const Cloud = createIcon(
  "Cloud",
  <path d="M4.75 12 A2.75 2.75 0 0 1 4.5 6.5 A3.5 3.5 0 0 1 11 6 A3 3 0 0 1 11 12 Z" />,
);

export const Code2 = createIcon(
  "Code2",
  <>
    <path d="M5.25 4 L1.75 8 L5.25 12" />
    <path d="M10.75 4 L14.25 8 L10.75 12" />
    <line x1="9.25" y1="2.75" x2="6.75" y2="13.25" />
  </>,
);

export const Coins = createIcon(
  "Coins",
  <>
    <circle cx="6" cy="6" r="4.25" />
    <circle cx="6" cy="6" r="1.75" />
    <path d="M12.15 6.3 A4.25 4.25 0 1 1 6.3 12.15" />
  </>,
);

export const Cpu = createIcon(
  "Cpu",
  <>
    <rect x="4" y="4" width="8" height="8" rx="2" />
    <rect x="6.25" y="6.25" width="3.5" height="3.5" rx="0.6" />
    <line x1="6.5" y1="1.75" x2="6.5" y2="4" />
    <line x1="9.5" y1="1.75" x2="9.5" y2="4" />
    <line x1="6.5" y1="12" x2="6.5" y2="14.25" />
    <line x1="9.5" y1="12" x2="9.5" y2="14.25" />
    <line x1="1.75" y1="6.5" x2="4" y2="6.5" />
    <line x1="1.75" y1="9.5" x2="4" y2="9.5" />
    <line x1="12" y1="6.5" x2="14.25" y2="6.5" />
    <line x1="12" y1="9.5" x2="14.25" y2="9.5" />
  </>,
);

export const CupSoda = createIcon(
  "CupSoda",
  <>
    <rect x="2.75" y="3" width="10.5" height="2.25" rx="0.8" />
    <path d="M3.5 5.25 L12.5 5.25 L11.703 12.227 C11.587 13.237 10.732 14 9.716 14 L6.284 14 C5.268 14 4.413 13.237 4.297 12.227 L3.5 5.25 Z" />
    <line x1="4" y1="9.5" x2="12" y2="9.5" />
    <line x1="8.5" y1="3" x2="9.25" y2="1.75" />
  </>,
);

export const Database = createIcon(
  "Database",
  <>
    <path d="M2.5 4 C2.5 2.9 5 2 8 2 C11 2 13.5 2.9 13.5 4 V12 C13.5 13.1 11 14 8 14 C5 14 2.5 13.1 2.5 12 Z" />
    <path d="M2.5 4 C2.5 5.1 5 6 8 6 C11 6 13.5 5.1 13.5 4" />
    <path d="M2.5 8 C2.5 9.1 5 10 8 10 C11 10 13.5 9.1 13.5 8" />
  </>,
);

export const Flame = createIcon(
  "Flame",
  <path d="M8 14 A4.5 4.5 0 0 1 3.5 9.5 C3.5 6.5 6 5 6.5 2 C8.75 3.5 9.75 5.25 9.5 7.25 C10.25 6.75 10.75 6 11 5.25 C12 6.5 12.5 8 12.5 9.5 A4.5 4.5 0 0 1 8 14 Z" />,
);

export const GraduationCap = createIcon(
  "GraduationCap",
  <>
    <path d="M8.26 3.125 L13.123 5.459 C13.577 5.677 13.577 6.323 13.123 6.541 L8.26 8.875 C8.096 8.954 7.904 8.954 7.74 8.875 L2.877 6.541 C2.423 6.323 2.423 5.677 2.877 5.459 L7.74 3.125 C7.904 3.046 8.096 3.046 8.26 3.125 Z" />
    <path d="M5 7.5 V10.75 C5 12 6.25 12.75 8 12.75 C9.75 12.75 11 12 11 10.75 V7.5" />
    <line x1="13.375" y1="6.375" x2="13.5" y2="10.25" />
  </>,
);

export const History = createIcon(
  "History",
  <>
    <circle cx="8" cy="8" r="6" />
    <path d="M8 4.75 L8 8 L10.5 9.5" />
  </>,
);

export const IceCreamCone = createIcon(
  "IceCreamCone",
  <>
    <path d="M3.75 7 A4.25 4.25 0 1 1 12.25 7 Z" />
    <path d="M4.75 7 L7.459 12.627 C7.677 13.08 8.323 13.08 8.541 12.627 L11.25 7" />
  </>,
);

export const Layers = createIcon(
  "Layers",
  <>
    <path d="M8.381 2.206 L12.701 4.547 C13.26 4.849 13.26 5.651 12.701 5.953 L8.381 8.294 C8.143 8.422 7.857 8.422 7.619 8.294 L3.299 5.953 C2.74 5.651 2.74 4.849 3.299 4.547 L7.619 2.206 C7.857 2.078 8.143 2.078 8.381 2.206 Z" />
    <path d="M2 8 L8 11.25 L14 8" />
    <path d="M2 10.75 L8 14 L14 10.75" />
  </>,
);

export const Mail = createIcon(
  "Mail",
  <>
    <rect x="2" y="3.25" width="12" height="9.5" rx="2" />
    <path d="M2.064 4.76 L8 9 L13.936 4.76" />
  </>,
);

export const MessageSquare = createIcon(
  "MessageSquare",
  <path d="M4.25 3 L11.75 3 C12.855 3 13.75 3.895 13.75 5 L13.75 9.25 C13.75 10.355 12.855 11.25 11.75 11.25 L7.25 11.25 L4.25 13.75 L4.25 11.25 L3.25 11.25 C2.698 11.25 2.25 10.802 2.25 10.25 L2.25 5 C2.25 3.895 3.145 3 4.25 3 Z" />,
);

export const MessagesSquare = createIcon(
  "MessagesSquare",
  <>
    <path d="M4 2 L8 2 C9.105 2 10 2.895 10 4 L10 6.25 C10 7.355 9.105 8.25 8 8.25 L5 8.25 L2 10.75 L2 4 C2 2.895 2.895 2 4 2 Z" />
    <path d="M12 5.25 L12.875 5.25 C13.358 5.25 13.75 5.642 13.75 6.125 L13.75 10.75 C13.75 11.302 13.302 11.75 12.75 11.75 L11.75 11.75 L11.75 14 L9 11.75 L7 11.75 C6.724 11.75 6.5 11.526 6.5 11.25 L6.5 10.75" />
  </>,
);

export const MoreVertical = createIcon(
  "MoreVertical",
  <g transform="rotate(90 8 8)">
    <Dot cx={3.25} cy={8} />
    <Dot cx={8} cy={8} />
    <Dot cx={12.75} cy={8} />
  </g>,
);

export const Plus = createIcon(
  "Plus",
  <>
    <line x1="8" y1="2.75" x2="8" y2="13.25" />
    <line x1="2.75" y1="8" x2="13.25" y2="8" />
  </>,
);

export const Presentation = createIcon(
  "Presentation",
  <>
    <rect x="2" y="2.25" width="12" height="8" rx="2" />
    <path d="M4.75 7.5 L6.75 5.5 L8.75 7 L11.25 4.75" />
    <path d="M5 13.75 L8 10.25 L11 13.75" />
  </>,
);

export const Briefcase = createIcon(
  "Briefcase",
  <>
    <rect x="1.75" y="4.75" width="12.5" height="8.75" rx="2" />
    <path d="M5.75 4.75 L5.75 3.5 C5.75 2.948 6.198 2.5 6.75 2.5 L9.25 2.5 C9.802 2.5 10.25 2.948 10.25 3.5 L10.25 4.75" />
    <line x1="1.75" y1="8.75" x2="14.25" y2="8.75" />
  </>,
);

export const Check = createIcon(
  "Check",
  <path d="M2.75 8.5 L6.25 12 L13.25 4.5" />,
);

export const Clapperboard = createIcon(
  "Clapperboard",
  <>
    <rect x="2.25" y="7.625" width="11.5" height="6.5" rx="2" />
    <path d="M2.25 7.25 L12.703 4.463 C13.139 4.346 13.393 3.892 13.263 3.46 L12.973 2.493 C12.849 2.079 12.418 1.838 12.001 1.95 L2.297 4.537 C1.861 4.654 1.607 5.108 1.737 5.54 L2.25 7.25 Z" />
    <line x1="4.25" y1="4" x2="6.75" y2="6" />
    <line x1="8.25" y1="3" x2="10.75" y2="5" />
  </>,
);

export const CloudOff = createIcon(
  "CloudOff",
  <>
    <path d="M6.576 4.26 A3.5 3.5 0 0 1 11 6 A3 3 0 0 1 13.292 10.936 M9.85 12 L4.75 12 A2.753 2.753 0 0 1 4.276 6.519" />
    <line x1="2.75" y1="2.75" x2="13.25" y2="13.25" />
  </>,
);

export const Coffee = createIcon(
  "Coffee",
  <>
    <rect x="2.75" y="3" width="10.5" height="2.25" rx="0.8" />
    <path d="M3.5 5.25 L12.5 5.25 L11.703 12.227 C11.587 13.237 10.732 14 9.716 14 L6.284 14 C5.268 14 4.413 13.237 4.297 12.227 L3.5 5.25 Z" />
    <line x1="3.875" y1="8.25" x2="12.125" y2="8.25" />
    <line x1="4.25" y1="11.25" x2="11.75" y2="11.25" />
  </>,
);

export const Copy = createIcon(
  "Copy",
  <>
    <rect x="5.25" y="5.25" width="8.5" height="8.5" rx="2" />
    <path d="M3.5 10.75 L2.875 10.75 C2.53 10.75 2.25 10.47 2.25 10.125 L2.25 4.25 C2.25 3.145 3.145 2.25 4.25 2.25 L10.125 2.25 C10.47 2.25 10.75 2.53 10.75 2.875 L10.75 3.5" />
  </>,
);

export const FileText = createIcon(
  "FileText",
  <>
    <path d="M5.25 2 L9 2 L12.75 5.75 L12.75 12 C12.75 13.105 11.855 14 10.75 14 L5.25 14 C4.145 14 3.25 13.105 3.25 12 L3.25 4 C3.25 2.895 4.145 2 5.25 2 Z" />
    <path d="M9 2 L9 4.75 C9 5.302 9.448 5.75 10 5.75 L12.75 5.75" />
    <line x1="5.5" y1="5.75" x2="7" y2="5.75" />
    <line x1="5.5" y1="8.5" x2="10.5" y2="8.5" />
    <line x1="5.5" y1="11" x2="10.5" y2="11" />
  </>,
);

export const GitBranch = createIcon(
  "GitBranch",
  <>
    <line x1="4.75" y1="2" x2="4.75" y2="9.5" />
    <circle cx="4.75" cy="11.25" r="1.75" />
    <circle cx="11.25" cy="4.75" r="1.75" />
    <path d="M11.25 6.5 A4.75 4.75 0 0 1 6.5 11.25" />
  </>,
);

/** IconMCP has no brand marks, so the GitHub mark is drawn here (filled). */
export const Github: IconComponent = ({
  size = 24,
  strokeWidth: _strokeWidth,
  ...props
}) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={size}
    height={size}
    viewBox="0 0 16 16"
    fill="currentColor"
    aria-hidden="true"
    {...props}
  >
    <path d="M8 1.25a6.75 6.75 0 0 0-2.134 13.158c.337.062.46-.146.46-.325 0-.16-.006-.585-.009-1.148-1.87.407-2.265-.9-2.265-.9-.306-.777-.747-.984-.747-.984-.61-.417.046-.409.046-.409.675.047 1.03.693 1.03.693.6 1.028 1.573.731 1.956.559.061-.434.235-.731.427-.899-1.493-.17-3.062-.746-3.062-3.322 0-.734.262-1.334.692-1.804-.069-.17-.3-.853.066-1.78 0 0 .565-.181 1.85.689a6.4 6.4 0 0 1 3.368 0c1.284-.87 1.848-.689 1.848-.689.367.927.136 1.61.067 1.78.431.47.691 1.07.691 1.804 0 2.583-1.572 3.151-3.07 3.318.241.208.456.618.456 1.245 0 .899-.008 1.624-.008 1.845 0 .18.121.39.463.324A6.752 6.752 0 0 0 8 1.25Z" />
  </svg>
);
Github.displayName = "Github";

export const Globe = createIcon(
  "Globe",
  <>
    <circle cx="8" cy="8" r="6" />
    <line x1="2" y1="8" x2="14" y2="8" />
    <ellipse cx="8" cy="8" rx="2.5" ry="6" />
  </>,
);

export const House = createIcon(
  "House",
  <>
    <path d="M3.234 6.15 L6.734 3.286 C7.47 2.683 8.53 2.683 9.266 3.286 L12.766 6.15 C13.231 6.53 13.5 7.098 13.5 7.698 L13.5 11.5 C13.5 12.605 12.605 13.5 11.5 13.5 L4.5 13.5 C3.395 13.5 2.5 12.605 2.5 11.5 L2.5 7.698 C2.5 7.098 2.769 6.53 3.234 6.15 Z" />
    <path d="M6.25 13.5 L6.25 11.2 C6.25 10.537 6.787 10 7.45 10 L8.55 10 C9.213 10 9.75 10.537 9.75 11.2 L9.75 13.5" />
  </>,
);

export const Languages = createIcon(
  "Languages",
  <>
    <line x1="5" y1="2" x2="5" y2="3.5" />
    <line x1="2" y1="3.5" x2="8" y2="3.5" />
    <line x1="2.5" y1="9" x2="6.5" y2="5.25" />
    <line x1="3.25" y1="5.75" x2="4.565" y2="7.065" />
    <rect x="6.75" y="6.75" width="7.5" height="7.5" rx="2" />
    <path d="M8.75 12.25 L10.5 8.5 L12.25 12.25" />
    <line x1="9.375" y1="11" x2="11.625" y2="11" />
  </>,
);

export const Lock = createIcon(
  "Lock",
  <>
    <path d="M5.25 7 V5 A2.75 2.75 0 0 1 10.75 5 V7" />
    <rect x="3" y="7" width="10" height="7" rx="2" />
    <line x1="8" y1="9.75" x2="8" y2="11.25" />
  </>,
);

export const MapPin = createIcon(
  "MapPin",
  <>
    <path d="M8 14 C8 14 3.25 10 3.25 6.75 A4.75 4.75 0 0 1 12.75 6.75 C12.75 10 8 14 8 14 Z" />
    <circle cx="8" cy="6.75" r="1.75" />
  </>,
);

export const Menu = createIcon(
  "Menu",
  <>
    <line x1="2.75" y1="3.75" x2="13.25" y2="3.75" />
    <line x1="2.75" y1="8" x2="13.25" y2="8" />
    <line x1="2.75" y1="12.25" x2="13.25" y2="12.25" />
  </>,
);

export const Minus = createIcon(
  "Minus",
  <line x1="2.75" y1="8" x2="13.25" y2="8" />,
);

export const Package = createIcon(
  "Package",
  <>
    <path d="M8.37 1.943 L13.32 4.526 C13.584 4.664 13.75 4.937 13.75 5.235 L13.75 10.765 C13.75 11.063 13.584 11.336 13.32 11.474 L8.37 14.057 C8.138 14.178 7.862 14.178 7.63 14.057 L2.68 11.474 C2.416 11.336 2.25 11.063 2.25 10.765 L2.25 5.235 C2.25 4.937 2.416 4.664 2.68 4.526 L7.63 1.943 C7.862 1.822 8.138 1.822 8.37 1.943 Z" />
    <path d="M2.382 4.819 L8 7.75 L13.618 4.819" />
    <line x1="8" y1="7.75" x2="8" y2="14.125" />
  </>,
);

export const Phone = createIcon(
  "Phone",
  <path d="M5.25 2.25 H3.5 A1.25 1.25 0 0 0 2.25 3.6 C2.75 9.25 6.75 13.25 12.4 13.75 A1.25 1.25 0 0 0 13.75 12.5 V10.75 L10.75 9.5 L9.25 11 C7.4 10.15 5.85 8.6 5 6.75 L6.5 5.25 Z" />,
);

export const ReceiptText = createIcon(
  "ReceiptText",
  <>
    <path d="M5.25 2 L10.75 2 C11.855 2 12.75 2.895 12.75 4 L12.75 14 L11.15 13 L9.6 14 L8 13 L6.4 14 L4.85 13 L3.25 14 L3.25 4 C3.25 2.895 4.145 2 5.25 2 Z" />
    <line x1="5.75" y1="5.25" x2="10.25" y2="5.25" />
    <line x1="5.75" y1="8" x2="10.25" y2="8" />
    <line x1="5.75" y1="10.5" x2="8.25" y2="10.5" />
  </>,
);

export const RotateCw = createIcon(
  "RotateCw",
  <>
    <path d="M13.75 8 A5.75 5.75 0 1 1 8 2.25 C9.6 2.25 11.1 2.9 12.25 4 L13.75 5.5" />
    <path d="M13.75 2.25 L13.75 5.5 L10.5 5.5" />
  </>,
);

export const Salad = createIcon(
  "Salad",
  <>
    <path d="M2 8 H14 C14 11.5 11.25 13.75 8 13.75 C4.75 13.75 2 11.5 2 8 Z" />
    <path d="M3.25 8 A2.25 2.25 0 0 1 6 4.75 A2.25 2.25 0 0 1 10.25 5 A2.25 2.25 0 0 1 12.75 8" />
  </>,
);

export const Scale = createIcon(
  "Scale",
  <>
    <path d="M8 2.75 V13.5 M5 13.5 H11" />
    <path d="M1.75 9.75 L3.5 4.25 L5.25 9.75 M3.5 4.25 H12.5 M10.75 9.75 L12.5 4.25 L14.25 9.75" />
    <path d="M1.75 9.75 H5.25 A1.75 1.75 0 0 1 1.75 9.75 Z" />
    <path d="M10.75 9.75 H14.25 A1.75 1.75 0 0 1 10.75 9.75 Z" />
  </>,
);

export const ScanLine = createIcon(
  "ScanLine",
  <>
    <path d="M2.25 5 V3.25 A1 1 0 0 1 3.25 2.25 H5 M11 2.25 H12.75 A1 1 0 0 1 13.75 3.25 V5 M13.75 11 V12.75 A1 1 0 0 1 12.75 13.75 H11 M5 13.75 H3.25 A1 1 0 0 1 2.25 12.75 V11" />
    <line x1="5.5" y1="5.5" x2="5.5" y2="10.5" />
    <line x1="8" y1="5.5" x2="8" y2="10.5" />
    <line x1="10.5" y1="5.5" x2="10.5" y2="10.5" />
  </>,
);

export const Search = createIcon(
  "Search",
  <>
    <circle cx="7" cy="7" r="4.75" />
    <line x1="10.375" y1="10.375" x2="13.75" y2="13.75" />
  </>,
);

export const Send = createIcon(
  "Send",
  <>
    <path d="M13.343 3.421 L10.258 12.288 C10.078 12.806 9.356 12.831 9.14 12.327 L7.595 8.721 C7.534 8.579 7.421 8.466 7.279 8.405 L3.673 6.86 C3.169 6.644 3.194 5.922 3.712 5.742 L12.579 2.657 C13.053 2.493 13.507 2.947 13.343 3.421 Z" />
    <line x1="7.5" y1="8.5" x2="13.191" y2="2.81" />
  </>,
);

export const Settings = createIcon(
  "Settings",
  <>
    <path d="M6.663 3.269 L6.631 2.646 C6.611 2.246 6.93 1.91 7.33 1.91 L8.67 1.91 C9.07 1.91 9.389 2.246 9.369 2.646 L9.337 3.269 C9.324 3.532 9.459 3.779 9.686 3.911 L10.698 4.495 C10.926 4.626 11.208 4.619 11.428 4.476 L11.953 4.137 C12.289 3.92 12.739 4.028 12.939 4.375 L13.609 5.535 C13.809 5.882 13.678 6.326 13.322 6.508 L12.766 6.793 C12.532 6.912 12.385 7.153 12.385 7.416 L12.385 8.584 C12.385 8.847 12.532 9.088 12.766 9.207 L13.322 9.492 C13.678 9.674 13.809 10.118 13.609 10.465 L12.939 11.625 C12.739 11.972 12.289 12.08 11.953 11.863 L11.428 11.524 C11.208 11.381 10.926 11.374 10.698 11.505 L9.686 12.089 C9.459 12.221 9.324 12.468 9.337 12.731 L9.369 13.354 C9.389 13.754 9.07 14.09 8.67 14.09 L7.33 14.09 C6.93 14.09 6.611 13.754 6.631 13.354 L6.663 12.731 C6.676 12.468 6.541 12.221 6.314 12.089 L5.302 11.505 C5.074 11.374 4.792 11.381 4.572 11.524 L4.047 11.863 C3.711 12.08 3.261 11.972 3.061 11.625 L2.391 10.465 C2.191 10.118 2.322 9.674 2.678 9.492 L3.234 9.207 C3.468 9.088 3.615 8.847 3.615 8.584 L3.615 7.416 C3.615 7.153 3.468 6.912 3.234 6.793 L2.678 6.508 C2.322 6.326 2.191 5.882 2.391 5.535 L3.061 4.375 C3.261 4.028 3.711 3.92 4.047 4.137 L4.572 4.476 C4.792 4.619 5.074 4.626 5.302 4.495 L6.314 3.911 C6.541 3.779 6.676 3.532 6.663 3.269 Z" />
    <circle cx="8" cy="8" r="2" />
  </>,
);

export const ShieldCheck = createIcon(
  "ShieldCheck",
  <>
    <path d="M5 2.5 L11 2.5 A2 2 0 0 1 13 4.5 L13 6.525 C13 8.02 13 9.805 8 14 C3 9.805 3 8.02 3 6.525 L3 4.5 A2 2 0 0 1 5 2.5 Z" />
    <path d="M5.5 7.75 L7.25 9.5 L10.5 6.25" />
  </>,
);

export const ShoppingBag = createIcon(
  "ShoppingBag",
  <>
    <path d="M5.086 5 L10.914 5 C11.952 5 12.818 5.795 12.907 6.829 L13.314 11.579 C13.414 12.747 12.493 13.75 11.321 13.75 L4.679 13.75 C3.507 13.75 2.586 12.747 2.686 11.579 L3.093 6.829 C3.182 5.795 4.048 5 5.086 5 Z" />
    <path d="M5.75 7 V4.5 A2.25 2.25 0 0 1 10.25 4.5 V7" />
  </>,
);

export const ShoppingCart = createIcon(
  "ShoppingCart",
  <>
    <path d="M1.75 2.25 L2.606 2.25 C2.982 2.25 3.307 2.512 3.388 2.879 L4.862 9.621 C4.943 9.988 5.268 10.25 5.644 10.25 L11.639 10.25 C12 10.25 12.316 10.009 12.411 9.66 L13.474 5.76 C13.613 5.252 13.23 4.75 12.703 4.75 L3.875 4.75" />
    <circle cx="5.75" cy="13" r="1.25" />
    <circle cx="11.5" cy="13" r="1.25" />
  </>,
);

export const Smartphone = createIcon(
  "Smartphone",
  <>
    <rect x="4" y="1.75" width="8" height="12.5" rx="2" />
    <line x1="7" y1="11.75" x2="9" y2="11.75" />
  </>,
);

export const Soup = createIcon(
  "Soup",
  <>
    <path d="M2 7.75 H14 C14 11.25 11.25 13.75 8 13.75 C4.75 13.75 2 11.25 2 7.75 Z" />
    <path d="M5.5 5.25 C4.6 4.5 6.4 3.5 5.5 2.75" />
    <path d="M8 5.25 C7.1 4.5 8.9 3.5 8 2.75" />
    <path d="M10.5 5.25 C9.6 4.5 11.4 3.5 10.5 2.75" />
  </>,
);

export const Sparkles = createIcon(
  "Sparkles",
  <>
    <path d="M7 4 C7.5 7.25 8.75 8.5 12 9 C8.75 9.5 7.5 10.75 7 14 C6.5 10.75 5.25 9.5 2 9 C5.25 8.5 6.5 7.25 7 4 Z" />
    <path d="M12 1.75 C12.225 3.212 12.787 3.775 14.25 4 C12.787 4.225 12.225 4.787 12 6.25 C11.775 4.787 11.213 4.225 9.75 4 C11.213 3.775 11.775 3.212 12 1.75 Z" />
  </>,
);

export const Terminal = createIcon(
  "Terminal",
  <>
    <rect x="1.75" y="2.75" width="12.5" height="10.5" rx="2" />
    <path d="M4.5 6 L6.5 8 L4.5 10" />
    <line x1="8" y1="10" x2="11" y2="10" />
  </>,
);

export const Ticket = createIcon(
  "Ticket",
  <>
    <path d="M3.25 3.5 H12.75 A1.25 1.25 0 0 1 14 4.75 V6.25 A1.75 1.75 0 0 0 14 9.75 V11.25 A1.25 1.25 0 0 1 12.75 12.5 H3.25 A1.25 1.25 0 0 1 2 11.25 V9.75 A1.75 1.75 0 0 0 2 6.25 V4.75 A1.25 1.25 0 0 1 3.25 3.5 Z" />
    <Dot cx={9.75} cy={5.75} />
    <Dot cx={9.75} cy={8} />
    <Dot cx={9.75} cy={10.25} />
  </>,
);

export const Trash2 = createIcon(
  "Trash2",
  <>
    <path d="M3.5 4.25 L4.105 11.907 C4.187 12.948 5.055 13.75 6.098 13.75 L9.902 13.75 C10.945 13.75 11.813 12.948 11.895 11.907 L12.5 4.25" />
    <line x1="2.25" y1="4.25" x2="13.75" y2="4.25" />
    <path d="M6 4.25 L6 3.25 C6 2.698 6.448 2.25 7 2.25 L9 2.25 C9.552 2.25 10 2.698 10 3.25 L10 4.25" />
    <line x1="6.75" y1="7" x2="6.75" y2="11" />
    <line x1="9.25" y1="7" x2="9.25" y2="11" />
  </>,
);

export const TrendingUp = createIcon(
  "TrendingUp",
  <>
    <path d="M1.75 12 L6 7.75 L8.75 10.5 L14 5.25" />
    <path d="M10.25 5.25 L14 5.25 L14 9" />
  </>,
);

export const Zap = createIcon(
  "Zap",
  <path d="M8.772 2.336 L3.183 8.753 C3.014 8.947 3.152 9.25 3.409 9.25 L7.137 9.25 C7.326 9.25 7.467 9.421 7.432 9.606 L6.708 13.41 C6.65 13.711 7.027 13.895 7.228 13.664 L12.817 7.247 C12.986 7.053 12.848 6.75 12.591 6.75 L8.863 6.75 C8.674 6.75 8.533 6.579 8.568 6.394 L9.292 2.59 C9.35 2.289 8.973 2.105 8.772 2.336 Z" />,
);

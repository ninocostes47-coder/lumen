import type { CSSProperties } from 'react';

export const ICONS = {
  play: 'M8 5.5v13l10.5-6.5z',
  back: 'M15 5l-7 7 7 7',
  arrow: 'M5 12h14M13 6l6 6-6 6',
  grid: 'M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM13 13h7v7h-7z',
  chart: 'M4 20h16M7 16v-5M12 16V7M17 16v-8',
  medal: 'M8 3h8l-2 6h-4zM12 9a6 6 0 1 0 0 12 6 6 0 0 0 0-12zM12 12.5l1 2 2.2.3-1.6 1.5.4 2.2-2-1-2 1 .4-2.2-1.6-1.5 2.2-.3z',
  lock: 'M6 11h12v9H6zM8.5 11V8a3.5 3.5 0 0 1 7 0v3',
  check: 'M5 12.5l4.5 4.5L19 7.5',
  cross: 'M6 6l12 12M18 6L6 18',
  flame: 'M12 21c-4 0-6.5-2.6-6.5-6 0-4 3.5-5.5 3.5-10 3 1.5 5 4 5 7 1-1 1.5-2.5 1.5-3.5 2 1.8 3 4.2 3 6.5 0 3.4-2.5 6-6.5 6z',
  close: 'M6 6l12 12M18 6L6 18',
  skip: 'M6 5.5v13l9-6.5zM18 5v14',
  restart: 'M4 12a8 8 0 1 0 2.4-5.7M4 4v4.5h4.5',
  home: 'M4 11l8-7 8 7M6 9.5V20h12V9.5',
  cards: 'M8 4h11v15H8zM5 7v13h11',
  flag: 'M5 21V4M5 4h11l-2 4 2 4H5',
  spark: 'M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5 18 18M18 6l-2.5 2.5M8.5 15.5 6 18',
};

interface Props {
  d: string;
  size?: number;
  stroke?: number;
  fill?: boolean;
  className?: string;
  style?: CSSProperties;
}

export function Icon({ d, size = 20, stroke = 1.6, fill = false, className, style }: Props) {
  return (
    <svg
      className={className}
      style={style}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill={fill ? 'currentColor' : 'none'}
      stroke={fill ? 'none' : 'currentColor'}
      strokeWidth={stroke}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d={d} />
    </svg>
  );
}

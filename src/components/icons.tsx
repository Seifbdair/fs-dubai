import type { ReactNode } from 'react'

// أيقونات خطية لكل فئة تدريبية (viewBox 48)
const paths: Record<string, ReactNode> = {
  regional: <><circle cx="24" cy="24" r="18" /><path d="M6 24h36M24 6c8 8 8 28 0 36M24 6c-8 8-8 28 0 36M10 14h28M10 34h28" /></>,
  business: <><rect x="7" y="14" width="34" height="26" rx="4" /><path d="M17 14v-4a4 4 0 0 1 4-4h6a4 4 0 0 1 4 4v4M7 25h34M20 25v4h8v-4" /></>,
  finance: <path d="M7 40V27M18 40V16M29 40V22M40 40V8M4 40h41M7 19l11-8 11 6 11-10M33 7h7v7" />,
  compliance: <path d="M24 5v36M8 12h32M8 12l-6 15h12L8 12ZM40 12l-6 15h12L40 12ZM13 41h22M24 5l-4 4h8l-4-4Z" />,
  innovation: <><rect x="11" y="11" width="26" height="26" rx="5" /><path d="M18 19h12M18 25h12M18 31h7M17 4v7M31 4v7M17 37v7M31 37v7M4 17h7M4 31h7M37 17h7M37 31h7" /></>,
  ai: <><path d="M24 6v7M24 35v7M6 24h7M35 24h7M11 11l5 5M32 32l5 5M37 11l-5 5M16 32l-5 5" /><rect x="15" y="15" width="18" height="18" rx="5" /><path d="M19 21h10M19 27h10" /></>,
  leadership: <><path d="M24 6 8 14v11c0 9 6 14 16 17 10-3 16-8 16-17V14L24 6Z" /><path d="m16 24 5 5 11-12" /></>,
  law: <path d="M24 5v36M8 12h32M8 12 2 27h12L8 12ZM40 12l-6 15h12l-6-15ZM13 41h22" />,
  security: <><path d="m24 5 17 6v12c0 10-7 17-17 21C14 40 7 33 7 23V11l17-6Z" /><path d="m16 24 5 5 11-12" /></>,
  healthcare: <><circle cx="24" cy="24" r="18" /><path d="M24 13v22M13 24h22" /></>,
}

export const TrackIcon = ({ id, className = 'h-8 w-8' }: { id: string; className?: string }) => (
  <svg viewBox="0 0 48 48" aria-hidden="true" className={`shrink-0 fill-none stroke-current stroke-[2] [stroke-linecap:round] [stroke-linejoin:round] ${className}`}>{paths[id]}</svg>
)

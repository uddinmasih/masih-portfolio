import type { ReactNode, SVGProps } from "react";

type IconProps = SVGProps<SVGSVGElement> & { size?: number | string };

/**
 * Ink icon family — hand-inked editorial line work drawn for the
 * paper-and-ink "reviewer's desk" direction. 24px grid, slightly organic
 * geometry, one vermilion detail on selected icons via .ink-accent.
 */
function InkIcon({
  size = 20,
  className,
  children,
  ...props
}: IconProps & { children: ReactNode }) {
  return (
    <svg
      className={className ? `ink-icon ${className}` : "ink-icon"}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.7}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      {...props}
    >
      {children}
    </svg>
  );
}

/* ---------- Brand marks ---------- */

export function BrandMark({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 64 64"
      fill="none"
      aria-hidden="true"
      focusable="false"
    >
      <path
        d="M17 45V21.5L32 35.5L47 21.5V45"
        stroke="currentColor"
        strokeWidth="5.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        className="brand-mark__tick"
        d="M45.5 12.5 48 15.5 53 9"
        strokeWidth="3.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function GithubIcon({ size = 20, ...props }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      focusable="false"
      {...props}
    >
      <path d="M12 .5C5.65.5.5 5.65.5 12a11.5 11.5 0 0 0 7.86 10.92c.58.1.79-.25.79-.56v-2c-3.2.69-3.88-1.36-3.88-1.36-.53-1.33-1.28-1.69-1.28-1.69-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.29 1.19-3.09-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.77 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.8 1.19 1.83 1.19 3.09 0 4.42-2.7 5.39-5.26 5.68.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.5 11.5 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z" />
    </svg>
  );
}

export function LinkedinIcon({ size = 20, ...props }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      focusable="false"
      {...props}
    >
      <path d="M20.45 20.45h-3.55v-5.57c0-1.33-.03-3.04-1.85-3.04-1.85 0-2.13 1.45-2.13 2.94v5.67H9.36V9h3.41v1.56h.05c.47-.9 1.63-1.85 3.36-1.85 3.6 0 4.27 2.37 4.27 5.45v6.29ZM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12ZM7.12 20.45H3.56V9h3.56v11.45ZM22.22 0H1.77C.79 0 0 .77 0 1.72v20.56C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.72V1.72C24 .77 23.2 0 22.22 0Z" />
    </svg>
  );
}

export function HackerRankIcon({ size = 20, ...props }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      focusable="false"
      {...props}
    >
      <rect x="1.25" y="1.25" width="21.5" height="21.5" rx="5" stroke="currentColor" strokeWidth="1.5" />
      <path
        d="M8.2 6.4v11.2M15.8 6.4v11.2M8.2 12h7.6M12 2.2v4.2M12 17.6v4.2"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
      />
    </svg>
  );
}

/* ---------- Navigation & actions ---------- */

export function ArrowUpRightIcon(props: IconProps) {
  return (
    <InkIcon {...props}>
      <path d="M7 17.2c3.5-3.8 6.8-7 10.2-10.4" />
      <path d="M8.6 6.9 17.3 6.7l.1 8.6" />
    </InkIcon>
  );
}

export function ArrowUpIcon(props: IconProps) {
  return (
    <InkIcon {...props}>
      <path d="M12 19.4c.2-4.8.2-9.8 0-15" />
      <path d="M6.9 9.8c1.9-1.6 3.6-3.4 5.1-5.4 1.5 2 3.2 3.8 5.1 5.4" />
    </InkIcon>
  );
}

export function ArrowDownIcon(props: IconProps) {
  return (
    <InkIcon {...props}>
      <path d="M12 4.6c-.2 4.8-.2 9.8 0 15" />
      <path d="M6.9 14.3c1.9 1.6 3.6 3.4 5.1 5.4 1.5-2 3.2-3.8 5.1-5.4" />
    </InkIcon>
  );
}

export function ArrowLeftIcon(props: IconProps) {
  return (
    <InkIcon {...props}>
      <path d="M19.5 12c-5 .2-10 .2-15 0" />
      <path d="M9.6 6.5C8 8.2 6.3 9.9 4.4 11.9c1.9 2 3.6 3.8 5.2 5.6" />
    </InkIcon>
  );
}

export function ChevronRightIcon(props: IconProps) {
  return (
    <InkIcon {...props}>
      <path d="M9.4 6.2c2 1.9 4 3.9 5.9 5.9-1.9 2-3.9 4-5.9 5.9" />
    </InkIcon>
  );
}

export function DownloadIcon(props: IconProps) {
  return (
    <InkIcon {...props}>
      <path d="M12 3.8c-.2 3.8-.2 7.6 0 11.4" />
      <path d="M7.4 10.5c1.4 1.8 2.9 3.4 4.6 4.9 1.7-1.5 3.2-3.1 4.6-4.9" />
      <path d="M4.6 16.2v2.4c0 1 .8 1.8 1.8 1.8h11.2c1 0 1.8-.8 1.8-1.8v-2.4" />
    </InkIcon>
  );
}

export function ExternalIcon(props: IconProps) {
  return (
    <InkIcon {...props}>
      <path d="M18.4 13.4v4.2c0 1-.8 1.8-1.8 1.8H6.4c-1 0-1.8-.8-1.8-1.8V7.4c0-1 .8-1.8 1.8-1.8h4.2" />
      <path d="M14.2 4.7c1.8-.1 3.6-.1 5.3 0 .1 1.7.1 3.5 0 5.3" />
      <path d="M19.5 4.7c-2.8 3-5.7 5.9-8.7 8.7" />
    </InkIcon>
  );
}

export function MenuIcon(props: IconProps) {
  return (
    <InkIcon {...props}>
      <path d="M4.2 7.3c5.2-.3 10.5-.3 15.6 0" />
      <path d="M4.2 12c5.3.2 10.6.2 15.6 0" />
      <path d="M4.2 16.7c4.6-.3 9.6-.3 14.4 0" />
    </InkIcon>
  );
}

export function CloseIcon(props: IconProps) {
  return (
    <InkIcon {...props}>
      <path d="M5.6 5.5c4.4 4.4 8.7 8.7 12.9 13" />
      <path d="M18.5 5.5C14.2 10 9.9 14.3 5.6 18.5" />
    </InkIcon>
  );
}

/* ---------- Contact & form ---------- */

export function MailIcon(props: IconProps) {
  return (
    <InkIcon {...props}>
      <path d="M4 6.3h16c.9 0 1.6.7 1.6 1.6v8.2c0 .9-.7 1.6-1.6 1.6H4c-.9 0-1.6-.7-1.6-1.6V7.9c0-.9.7-1.6 1.6-1.6Z" />
      <path d="M3.1 7.6c2.9 2 5.8 3.8 8.4 5.4.3.2.7.2 1 0 2.6-1.6 5.5-3.4 8.4-5.4" />
    </InkIcon>
  );
}

export function MapPinIcon(props: IconProps) {
  return (
    <InkIcon {...props}>
      <path d="M12 20.8c3.8-4.3 5.8-7.4 5.8-10.2a5.8 5.8 0 1 0-11.6 0c0 2.8 2 5.9 5.8 10.2Z" />
      <path d="M12 8.3a2.3 2.3 0 1 1-.1 4.6 2.3 2.3 0 0 1 .1-4.6Z" />
    </InkIcon>
  );
}

export function ClockIcon(props: IconProps) {
  return (
    <InkIcon {...props}>
      <path d="M12 3.6a8.4 8.4 0 1 1-.1 16.8A8.4 8.4 0 0 1 12 3.6Z" />
      <path d="M12 7.4c-.1 1.6-.1 3.2 0 4.7 1 .6 2.1 1.2 3.2 1.9" />
    </InkIcon>
  );
}

export function CopyIcon(props: IconProps) {
  return (
    <InkIcon {...props}>
      <path d="M9.2 8.8V5.7c0-.7.6-1.3 1.3-1.3h7.2c.7 0 1.3.6 1.3 1.3v7.2c0 .7-.6 1.3-1.3 1.3h-3.1" />
      <path d="M5.8 9.2h7.1c.7 0 1.3.6 1.3 1.3v7c0 .7-.6 1.3-1.3 1.3H5.8c-.7 0-1.3-.6-1.3-1.3v-7c0-.7.6-1.3 1.3-1.3Z" />
    </InkIcon>
  );
}

export function CheckIcon(props: IconProps) {
  return (
    <InkIcon {...props}>
      <path d="M4.6 12.6c1.7 1.6 3.2 3.2 4.6 4.9 2.7-4.5 5.7-8.4 9.6-11.5" />
    </InkIcon>
  );
}

export function CheckCircleIcon(props: IconProps) {
  return (
    <InkIcon {...props}>
      <path d="M12 3.6a8.4 8.4 0 1 1-.1 16.8A8.4 8.4 0 0 1 12 3.6Z" />
      <path d="M8.2 12.2c.9.9 1.8 1.8 2.6 2.8 1.8-2.2 3.5-4 5.1-5.6" />
    </InkIcon>
  );
}

export function AlertCircleIcon(props: IconProps) {
  return (
    <InkIcon {...props}>
      <path d="M12 3.6a8.4 8.4 0 1 1-.1 16.8A8.4 8.4 0 0 1 12 3.6Z" />
      <path d="M12 7.6c-.1 1.8-.1 3.6 0 5.4" />
      <circle cx="12" cy="16.3" r="0.95" fill="currentColor" stroke="none" />
    </InkIcon>
  );
}

export function LoaderIcon(props: IconProps) {
  return (
    <InkIcon {...props}>
      <path d="M20.4 14.4A8.6 8.6 0 1 1 9.5 3.8" />
    </InkIcon>
  );
}

export function SendIcon(props: IconProps) {
  return (
    <InkIcon {...props}>
      <path d="M20.6 4.1c-5.8 2.2-11.5 4.4-17.2 6.8 2.1 1 4.2 1.9 6.4 2.7 1 2.1 1.9 4.2 2.7 6.4 2.7-5.3 5.4-10.6 8.1-15.9Z" />
      <path d="M9.8 13.6c3.6-3.2 7.2-6.3 10.8-9.5" />
    </InkIcon>
  );
}

export function LockIcon(props: IconProps) {
  return (
    <InkIcon {...props}>
      <path d="M6.6 10.4h10.8c1 0 1.8.8 1.8 1.8v5.6c0 1-.8 1.8-1.8 1.8H6.6c-1 0-1.8-.8-1.8-1.8v-5.6c0-1 .8-1.8 1.8-1.8Z" />
      <path d="M8.2 10.3V8a3.8 3.8 0 0 1 7.6 0v2.3" />
      <path d="M12 14.1c-.1.7-.1 1.4 0 2.1" />
    </InkIcon>
  );
}

/* ---------- Content & credentials ---------- */

export function ShieldIcon(props: IconProps) {
  return (
    <InkIcon {...props}>
      <path d="M12 3.2c2.2.9 4.4 1.3 6.7 1.5.2 4.5-.4 8.3-2 11.2-1.1 2.1-2.7 3.6-4.7 4.7-2-1.1-3.6-2.6-4.7-4.7-1.6-2.9-2.2-6.7-2-11.2 2.3-.2 4.5-.6 6.7-1.5Z" />
      <path d="M8.9 11.9c.8.8 1.5 1.6 2.2 2.4 1.4-1.7 2.8-3.2 4.2-4.6" />
    </InkIcon>
  );
}

export function TrophyIcon(props: IconProps) {
  return (
    <InkIcon {...props}>
      <path d="M8 4.4h8v5.2c0 2.5-1.7 4.3-4 4.3s-4-1.8-4-4.3V4.4Z" />
      <path d="M8 6.1H5.4v1.2c0 1.7 1.1 2.9 2.8 3.2" />
      <path d="M16 6.1h2.6v1.2c0 1.7-1.1 2.9-2.8 3.2" />
      <path d="M12 13.9c-.1 1.1-.1 2.2 0 3.3" />
      <path d="M8.6 20c2.3-.1 4.6-.1 6.8 0" />
      <path d="M10 17.2h4" />
      <path className="ink-accent" d="M9.9 7.7c.6.6 1.2 1.2 1.7 1.9 1.2-1.3 2.4-2.4 3.5-3.4" />
    </InkIcon>
  );
}

export function SealCheckIcon(props: IconProps) {
  return (
    <InkIcon {...props}>
      <path d="M12 4 C12.79 4 13.7 2.98 14.37 3.16 C15.03 3.34 15.32 4.68 16 5.07 C16.68 5.47 17.98 5.04 18.47 5.53 C18.96 6.02 18.53 7.32 18.93 8 C19.32 8.68 20.66 8.97 20.84 9.63 C21.02 10.3 20 11.21 20 12 C20 12.79 21.02 13.7 20.84 14.37 C20.66 15.03 19.32 15.32 18.93 16 C18.53 16.68 18.96 17.98 18.47 18.47 C17.98 18.96 16.68 18.53 16 18.93 C15.32 19.32 15.03 20.66 14.37 20.84 C13.7 21.02 12.79 20 12 20 C11.21 20 10.3 21.02 9.63 20.84 C8.97 20.66 8.68 19.32 8 18.93 C7.32 18.53 6.02 18.96 5.53 18.47 C5.04 17.98 5.47 16.68 5.07 16 C4.68 15.32 3.34 15.03 3.16 14.37 C2.98 13.7 4 12.79 4 12 C4 11.21 2.98 10.3 3.16 9.63 C3.34 8.97 4.68 8.68 5.07 8 C5.47 7.32 5.04 6.02 5.53 5.53 C6.02 5.04 7.32 5.47 8 5.07 C8.68 4.68 8.97 3.34 9.63 3.16 C10.3 2.98 11.21 4 12 4 Z" />
      <path className="ink-accent" d="M8.6 12c.9.8 1.6 1.6 2.3 2.4 1.5-1.8 2.9-3.3 4.5-4.8" />
    </InkIcon>
  );
}

export function GraduationIcon(props: IconProps) {
  return (
    <InkIcon {...props}>
      <path d="M2.9 9.4c3-1.5 6-3 9.1-4.5 3.1 1.4 6.1 2.9 9.1 4.5-3 1.5-6 3-9.1 4.5-3.1-1.5-6.1-3-9.1-4.5Z" />
      <path d="M6.7 11.4c-.1 1.4-.1 2.7 0 4 1.5 1.2 3.3 1.8 5.3 1.8s3.8-.6 5.3-1.8c.1-1.3.1-2.6 0-4" />
      <path d="M20.2 10.1c-.1 1.4-.1 2.8 0 4.2" />
    </InkIcon>
  );
}

export function CalendarIcon(props: IconProps) {
  return (
    <InkIcon {...props}>
      <path d="M6 6.6h12c.8 0 1.4.6 1.4 1.4v10.2c0 .8-.6 1.4-1.4 1.4H6c-.8 0-1.4-.6-1.4-1.4V8c0-.8.6-1.4 1.4-1.4Z" />
      <path d="M8.2 4.2c-.1 1.5-.1 3 0 4.5" />
      <path d="M15.8 4.2c.1 1.5.1 3 0 4.5" />
      <path d="M4.8 10.6c4.8-.2 9.6-.2 14.4 0" />
      <path className="ink-accent" d="M8.7 14.7c1 .8 1.8 1.6 2.5 2.5 1.7-2 3.2-3.5 4.8-4.9" />
    </InkIcon>
  );
}

export function BookOpenIcon(props: IconProps) {
  return (
    <InkIcon {...props}>
      <path d="M12 6.4c-2-1.4-4.6-1.9-8-1.6v12.6c3.4-.3 6 .2 8 1.6 2-1.4 4.6-1.9 8-1.6V4.8c-3.4-.3-6 .2-8 1.6Z" />
      <path d="M12 6.4c-.1 4.2-.1 8.4 0 12.6" />
    </InkIcon>
  );
}

export function AwardIcon(props: IconProps) {
  return (
    <InkIcon {...props}>
      <path d="M12 3.6a5.6 5.6 0 1 1-.1 11.2A5.6 5.6 0 0 1 12 3.6Z" />
      <path d="M8.9 14c-.5 2-.9 4-1.3 6.1 1.7-.9 3.2-1.7 4.4-2.4 1.2.8 2.7 1.6 4.4 2.4-.4-2.1-.8-4.1-1.3-6.1" />
      <path className="ink-accent" d="M9.9 9.2c.7.7 1.4 1.4 2 2.2 1.1-1.5 2.2-2.7 3.3-3.8" />
    </InkIcon>
  );
}

export function FolderIcon(props: IconProps) {
  return (
    <InkIcon {...props}>
      <path d="M3.4 7.4c0-.9.7-1.7 1.7-1.7h4.4l2.1 2.5h7.3c.9 0 1.7.7 1.7 1.7v7.3c0 .9-.7 1.7-1.7 1.7H5.1c-.9 0-1.7-.7-1.7-1.7V7.4Z" />
      <path className="ink-accent" d="M8.5 13.7c.8.7 1.4 1.4 1.9 2.2 1.2-1.4 2.3-2.5 3.5-3.5" />
    </InkIcon>
  );
}

/* ---------- Skills & about ---------- */

export function FlaskIcon(props: IconProps) {
  return (
    <InkIcon {...props}>
      <path d="M9.4 3.6h5.2" />
      <path d="M10.4 3.6c-.1 1.7-.1 3.4 0 5.1-1.5 2.8-3 5.5-4.5 8.2-.7 1.3.2 2.9 1.7 2.9h8.8c1.5 0 2.4-1.6 1.7-2.9-1.5-2.7-3-5.4-4.5-8.2.1-1.7.1-3.4 0-5.1" />
      <path className="ink-accent" d="M7.4 14.8c3.1-.2 6.2-.2 9.2 0" />
      <circle cx="10.8" cy="17.4" r="0.8" fill="currentColor" stroke="none" />
      <circle cx="13.9" cy="16.9" r="0.55" fill="currentColor" stroke="none" />
    </InkIcon>
  );
}

export function NetworkIcon(props: IconProps) {
  return (
    <InkIcon {...props}>
      <path d="M7.6 8.2 10.2 10.1" />
      <path d="M16.4 8.2 13.8 10.1" />
      <path d="M12 13.5c-.1 1.1-.1 2.2 0 3.2" />
      <path d="M6.3 5.4a1.9 1.9 0 1 1-.1 3.8 1.9 1.9 0 0 1 .1-3.8Z" />
      <path d="M17.7 5.4a1.9 1.9 0 1 1-.1 3.8 1.9 1.9 0 0 1 .1-3.8Z" />
      <path d="M12 15.7a1.9 1.9 0 1 1-.1 3.8 1.9 1.9 0 0 1 .1-3.8Z" />
      <circle cx="12" cy="11.3" r="2.3" className="ink-accent-fill" />
    </InkIcon>
  );
}

export function CodeIcon(props: IconProps) {
  return (
    <InkIcon {...props}>
      <path d="M8.8 7.6C6.5 9.3 4.4 10.6 3 11.9c1.4 1.4 3.5 2.7 5.8 4.5" />
      <path d="M15.2 7.6c2.3 1.7 4.4 3 5.8 4.3-1.4 1.4-3.5 2.7-5.8 4.5" />
      <path className="ink-accent" d="M13.9 5.6c-1.3 4.3-2.6 8.5-3.8 12.8" />
    </InkIcon>
  );
}

export function MonitorIcon(props: IconProps) {
  return (
    <InkIcon {...props}>
      <path d="M4.6 5h14.8c.8 0 1.4.6 1.4 1.4v9.2c0 .8-.6 1.4-1.4 1.4H4.6c-.8 0-1.4-.6-1.4-1.4V6.4c0-.8.6-1.4 1.4-1.4Z" />
      <path d="M4.2 8.6c5.2-.2 10.4-.2 15.6 0" />
      <circle cx="6.5" cy="6.9" r="0.55" fill="currentColor" stroke="none" />
      <circle cx="8.2" cy="6.9" r="0.55" fill="currentColor" stroke="none" />
      <circle cx="9.9" cy="6.9" r="0.55" fill="currentColor" stroke="none" />
      <path d="M10.6 10.8c1.8.8 3.6 1.6 5.4 2.5-1 .4-1.9.8-2.8 1.1-.4.9-.7 1.7-1 2.6-.5-2.1-.9-4.1-1.6-6.2Z" />
      <path d="M12 17.1c-.1.8-.1 1.6 0 2.4" />
      <path d="M8.6 19.8c2.2-.1 4.5-.1 6.8 0" />
    </InkIcon>
  );
}

export function ServerIcon(props: IconProps) {
  return (
    <InkIcon {...props}>
      <path d="M5.6 4.4h12.8c1 0 1.8.8 1.8 1.8v2.4c0 1-.8 1.8-1.8 1.8H5.6c-1 0-1.8-.8-1.8-1.8V6.2c0-1 .8-1.8 1.8-1.8Z" />
      <path d="M5.6 13.4h12.8c1 0 1.8.8 1.8 1.8v2.4c0 1-.8 1.8-1.8 1.8H5.6c-1 0-1.8-.8-1.8-1.8v-2.4c0-1 .8-1.8 1.8-1.8Z" />
      <circle cx="7.8" cy="7.4" r="0.85" fill="currentColor" stroke="none" />
      <circle cx="11" cy="7.4" r="0.85" fill="currentColor" stroke="none" />
      <path d="M14.6 7.4c.8-.1 1.6-.1 2.4 0" />
      <circle cx="7.8" cy="16.4" r="0.85" className="ink-accent-fill" />
      <path d="M11 16.4c2-.1 4-.1 6 0" />
    </InkIcon>
  );
}

export function WorkflowIcon(props: IconProps) {
  return (
    <InkIcon {...props}>
      <path d="M19 9.4A7.8 7.8 0 0 0 5.6 7.2" />
      <path d="M5.1 3.9c.2 1.1.4 2.2.5 3.3 1.1-.2 2.2-.4 3.3-.6" />
      <path d="M5 14.6a7.8 7.8 0 0 0 13.4 2.2" />
      <path d="M18.9 20.1c-.2-1.1-.4-2.2-.5-3.3-1.1.2-2.2.4-3.3.6" />
      <circle cx="12" cy="12" r="1.5" className="ink-accent-fill" />
    </InkIcon>
  );
}

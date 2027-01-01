const svg = (children, { size = 20, viewBox = '0 0 24 24', className = '', ...rest } = {}) => (
  <svg
    width={size}
    height={size}
    viewBox={viewBox}
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
    {...rest}
  >
    {children}
  </svg>
);

export const DocsLogo = ({ size = 36, className = '' }) =>
  svg(
    <>
      <path
        d="M25 2H9a3 3 0 0 0-3 3v30a3 3 0 0 0 3 3h22a3 3 0 0 0 3-3V11L25 2Z"
        fill="#4285F4"
      />
      <path d="M25 2v6a3 3 0 0 0 3 3h6L25 2Z" fill="#A1C2FA" />
      <path d="M28 11h6l-6-6" fill="#2A56C6" fillOpacity="0.16" />
      <rect x="12" y="18" width="16" height="2.4" rx="1" fill="#FFFFFF" />
      <rect x="12" y="23.2" width="16" height="2.4" rx="1" fill="#FFFFFF" />
      <rect x="12" y="28.4" width="10.5" height="2.4" rx="1" fill="#FFFFFF" />
    </>,
    { size, viewBox: '0 0 40 40', className }
  );

export const DocsMiniIcon = ({ size = 20 }) =>
  svg(
    <>
      <path
        d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8l-6-6Z"
        fill="#4285F4"
      />
      <path d="M14 2v4a2 2 0 0 0 2 2h4l-6-6Z" fill="#A1C2FA" />
      <path d="M8 11h8v1.6H8zm0 3.2h8v1.6H8zm0 3.2h5.2V19H8z" fill="#FFFFFF" />
    </>,
    { size }
  );

export const PlusColorIcon = ({ size = 48 }) =>
  svg(
    <>
      <path d="M21 6h6v18h-6z" fill="#EA4335" />
      <path d="M24 21h18v6H24z" fill="#4285F4" />
      <path d="M21 24h6v18h-6z" fill="#34A853" />
      <path d="M6 21h18v6H6z" fill="#FBBC05" />
      <path d="M21 21h6v6h-6z" fill="#4285F4" />
    </>,
    { size, viewBox: '0 0 48 48' }
  );

export const SearchIcon = (p) =>
  svg(
    <>
      <circle cx="11" cy="11" r="6.5" stroke="currentColor" strokeWidth="1.9" />
      <path d="m16 16 4.5 4.5" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" />
    </>,
    p
  );

export const CloseIcon = (p) =>
  svg(
    <path d="M6 6l12 12M18 6 6 18" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" />,
    p
  );

export const UndoIcon = (p) =>
  svg(
    <path
      d="M7 9H4V6m0 3c2.4-2.8 5.2-4 8.5-4a7.5 7.5 0 0 1 0 15H10"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    />,
    p
  );

export const RedoIcon = (p) =>
  svg(
    <path
      d="M17 9h3V6m0 3c-2.4-2.8-5.2-4-8.5-4a7.5 7.5 0 0 0 0 15H14"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    />,
    p
  );

export const PrintIcon = (p) =>
  svg(
    <>
      <path
        d="M7 8V4h10v4M7 17H5a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinejoin="round"
      />
      <rect x="7" y="14" width="10" height="6" rx="1" stroke="currentColor" strokeWidth="1.75" />
    </>,
    p
  );

export const BoldIcon = (p) =>
  svg(
    <path
      d="M7.5 5h5.2a3.4 3.4 0 0 1 .7 6.72A3.75 3.75 0 0 1 13.5 19h-6V5Zm2.5 5.6h2.4a1.65 1.65 0 0 0 0-3.3H10v3.3Zm0 6.1h3.1a1.9 1.9 0 0 0 0-3.8H10v3.8Z"
      fill="currentColor"
    />,
    p
  );

export const ItalicIcon = (p) =>
  svg(
    <path
      d="M10.5 5H17v2h-2.1l-3.3 10H14v2H7.5v-2h2.1l3.3-10h-2.4V5Z"
      fill="currentColor"
    />,
    p
  );

export const UnderlineIcon = (p) =>
  svg(
    <>
      <path
        d="M7.5 5v6.2a4.5 4.5 0 0 0 9 0V5"
        stroke="currentColor"
        strokeWidth="1.9"
        strokeLinecap="round"
      />
      <path d="M5.5 19h13" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" />
    </>,
    p
  );

export const StrikeIcon = (p) =>
  svg(
    <>
      <path
        d="M16.2 7.8C15.5 6.3 14 5.5 12 5.5c-2.4 0-3.8 1.2-3.8 2.8 0 1 .4 1.8 1.4 2.3M7.8 15.9c.7 1.6 2.3 2.6 4.4 2.6 2.5 0 4.1-1.3 4.1-3.1 0-.7-.2-1.3-.6-1.8"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
      <path d="M4.5 12h15" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    </>,
    p
  );

export const CodeIcon = (p) =>
  svg(
    <path
      d="m8.5 8-4.5 4 4.5 4M15.5 8l4.5 4-4.5 4M13.5 6l-3 12"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    />,
    p
  );

export const BulletListIcon = (p) =>
  svg(
    <>
      <circle cx="5" cy="7" r="1.4" fill="currentColor" />
      <circle cx="5" cy="12" r="1.4" fill="currentColor" />
      <circle cx="5" cy="17" r="1.4" fill="currentColor" />
      <path
        d="M9.5 7H20M9.5 12H20M9.5 17H20"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
    </>,
    p
  );

export const NumberListIcon = (p) =>
  svg(
    <>
      <path
        d="M3.8 6h1.3v3.8M3.8 9.8h2.5M3.6 13.5c.3-.5 1-.7 1.6-.5.8.3.9 1.2.2 1.8l-1.9 1.6h2.7M3.7 19h2.2"
        stroke="currentColor"
        strokeWidth="1.3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M9.5 7H20M9.5 12H20M9.5 17H20"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
    </>,
    p
  );

export const QuoteIcon = (p) =>
  svg(
    <path
      d="M6.5 15.5v-3c0-2.5 1.3-4.3 3.7-5l.6 1.4c-1.4.5-2.1 1.4-2.2 2.8h2v3.8H6.5Zm7.3 0v-3c0-2.5 1.3-4.3 3.7-5l.6 1.4c-1.4.5-2.1 1.4-2.2 2.8h2v3.8h-4.1Z"
      fill="currentColor"
    />,
    p
  );

export const CodeBlockIcon = (p) =>
  svg(
    <>
      <rect x="3.5" y="4.5" width="17" height="15" rx="2.2" stroke="currentColor" strokeWidth="1.7" />
      <path
        d="m10 9.5-2.5 2.5 2.5 2.5M14 9.5l2.5 2.5L14 14.5"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </>,
    p
  );

export const HorizontalRuleIcon = (p) =>
  svg(
    <path d="M4 12h16" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" />,
    p
  );

export const ClearFormatIcon = (p) =>
  svg(
    <>
      <path
        d="M7 6h12M12.6 6 9.9 18M4.5 19.5l15-15"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
      <path d="M12.8 18H7.2" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    </>,
    p
  );

export const LockIcon = (p) =>
  svg(
    <>
      <rect x="5" y="10.5" width="14" height="9.5" rx="2" stroke="currentColor" strokeWidth="1.8" />
      <path d="M8.5 10.5V7.8a3.5 3.5 0 0 1 7 0v2.7" stroke="currentColor" strokeWidth="1.8" />
    </>,
    p
  );

export const PeopleIcon = (p) =>
  svg(
    <>
      <circle cx="9.2" cy="8.5" r="3" stroke="currentColor" strokeWidth="1.7" />
      <path d="M3.5 18.2c.6-2.8 2.8-4.5 5.7-4.5s5.1 1.7 5.7 4.5" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
      <path d="M15.6 6.2a2.6 2.6 0 0 1 0 4.9M17.5 13.8c1.6.5 2.7 1.8 3.2 4.2" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
    </>,
    p
  );

export const CloudSavedIcon = (p) =>
  svg(
    <>
      <path
        d="M7 18h10.5a3.5 3.5 0 0 0 .5-6.96A5.5 5.5 0 0 0 7.4 9.5 4.2 4.2 0 0 0 7 18Z"
        stroke="currentColor"
        strokeWidth="1.65"
        strokeLinejoin="round"
      />
      <path
        d="m9.7 13.2 1.8 1.8 3.4-3.6"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </>,
    p
  );

export const CloudSyncIcon = (p) =>
  svg(
    <>
      <path
        d="M7 18h10.5a3.5 3.5 0 0 0 .5-6.96A5.5 5.5 0 0 0 7.4 9.5 4.2 4.2 0 0 0 7 18Z"
        stroke="currentColor"
        strokeWidth="1.65"
        strokeLinejoin="round"
      />
      <path
        d="M12 11v4m0-4-1.6 1.6M12 11l1.6 1.6"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </>,
    p
  );

export const CloudErrorIcon = (p) =>
  svg(
    <>
      <path
        d="M7 18h10.5a3.5 3.5 0 0 0 .5-6.96A5.5 5.5 0 0 0 7.4 9.5 4.2 4.2 0 0 0 7 18Z"
        stroke="currentColor"
        strokeWidth="1.65"
        strokeLinejoin="round"
      />
      <path d="M12 10.6v3.2" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      <circle cx="12" cy="15.8" r="0.9" fill="currentColor" />
    </>,
    p
  );

export const ChevronDownIcon = (p) =>
  svg(
    <path d="m7 9.5 5 5 5-5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />,
    p
  );

export const GridViewIcon = (p) =>
  svg(
    <>
      <rect x="4" y="4" width="6.5" height="6.5" rx="1.2" stroke="currentColor" strokeWidth="1.7" />
      <rect x="13.5" y="4" width="6.5" height="6.5" rx="1.2" stroke="currentColor" strokeWidth="1.7" />
      <rect x="4" y="13.5" width="6.5" height="6.5" rx="1.2" stroke="currentColor" strokeWidth="1.7" />
      <rect x="13.5" y="13.5" width="6.5" height="6.5" rx="1.2" stroke="currentColor" strokeWidth="1.7" />
    </>,
    p
  );

export const ListViewIcon = (p) =>
  svg(
    <path
      d="M4.5 7h2m3 0H19.5M4.5 12h2m3 0H19.5M4.5 17h2m3 0H19.5"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="round"
    />,
    p
  );

export const UploadIcon = (p) =>
  svg(
    <>
      <path
        d="M12 15.5V4.5m0 0-4 4m4-4 4 4"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M4.5 15.5v2.2A2.3 2.3 0 0 0 6.8 20h10.4a2.3 2.3 0 0 0 2.3-2.3v-2.2"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
    </>,
    p
  );

export const OutlineIcon = (p) =>
  svg(
    <>
      <path
        d="M5 6.5h14M5 11.5h10M5 16.5h12"
        stroke="currentColor"
        strokeWidth="1.85"
        strokeLinecap="round"
      />
    </>,
    p
  );

export const ExpandIcon = (p) =>
  svg(
    <path
      d="m7 14 5-5 5 5"
      stroke="currentColor"
      strokeWidth="1.85"
      strokeLinecap="round"
      strokeLinejoin="round"
    />,
    p
  );

export const CollapseIcon = (p) =>
  svg(
    <path
      d="m7 10 5 5 5-5"
      stroke="currentColor"
      strokeWidth="1.85"
      strokeLinecap="round"
      strokeLinejoin="round"
    />,
    p
  );

export const LinkIcon = (p) =>
  svg(
    <path
      d="M10.2 13.8a3.8 3.8 0 0 0 5.4 0l2.8-2.8a3.8 3.8 0 0 0-5.4-5.4l-1.5 1.5M13.8 10.2a3.8 3.8 0 0 0-5.4 0l-2.8 2.8a3.8 3.8 0 0 0 5.4 5.4l1.5-1.5"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
    />,
    p
  );

export const CheckIcon = (p) =>
  svg(
    <path
      d="m5 12.5 4.5 4.5L19 7.5"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />,
    p
  );

export const EyeIcon = (p) =>
  svg(
    <>
      <path
        d="M2.5 12S6 6 12 6s9.5 6 9.5 6-3.5 6-9.5 6S2.5 12 2.5 12Z"
        stroke="currentColor"
        strokeWidth="1.75"
      />
      <circle cx="12" cy="12" r="2.7" stroke="currentColor" strokeWidth="1.75" />
    </>,
    p
  );

export const EyeOffIcon = (p) =>
  svg(
    <>
      <path
        d="M4 4l16 16M9.9 6.3A9 9 0 0 1 12 6c6 0 9.5 6 9.5 6a16 16 0 0 1-3.1 3.7M6.3 7.9A16 16 0 0 0 2.5 12S6 18 12 18c1.1 0 2.2-.2 3.1-.6"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
      />
      <path d="M10.2 10.2a2.7 2.7 0 0 0 3.6 3.6" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" />
    </>,
    p
  );

export const DownloadIcon = (p) =>
  svg(
    <>
      <path
        d="M12 4.5v10.5m0 0-4-4m4 4 4-4"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path d="M5 19h14" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    </>,
    p
  );

export const SignOutIcon = (p) =>
  svg(
    <>
      <path
        d="M9.5 4.5h-3A2 2 0 0 0 4.5 6.5v11a2 2 0 0 0 2 2h3M15.5 8l4 4-4 4M19.5 12H9.5"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </>,
    p
  );

export const SortIcon = (p) =>
  svg(
    <path
      d="M4 7h16M7 12h10M10 17h4"
      stroke="currentColor"
      strokeWidth="1.85"
      strokeLinecap="round"
    />,
    p
  );

import type { ReactElement, SVGProps } from "react"

type IconProps = SVGProps<SVGSVGElement>

export function ClassesIllustration(props: IconProps) {
  return (
    <svg aria-hidden="true" viewBox="0 0 64 64" {...props}>
      <rect x="6" y="9" width="52" height="36" rx="6" fill="#2451F1" /><rect x="10.5" y="13.5" width="43" height="27" rx="3" fill="#E4EAFE" /><circle cx="32" cy="23" r="5.5" fill="#AE77FE" /><path d="M21 40.5c1.4-6.4 5.6-9.5 11-9.5s9.6 3.1 11 9.5z" fill="#FF8B75" /><rect x="14" y="17" width="9" height="2.6" rx="1.3" fill="#2451F1" opacity=".35" /><rect x="41" y="17" width="9" height="2.6" rx="1.3" fill="#2451F1" opacity=".35" /><rect x="2" y="47" width="60" height="7" rx="3.5" fill="#1A3FCC" />
    </svg>
  )
}

export function ConversationIllustration(props: IconProps) {
  return (
    <svg aria-hidden="true" viewBox="0 0 64 64" {...props}>
      <path d="M5 13a7 7 0 0 1 7-7h25a7 7 0 0 1 7 7v13a7 7 0 0 1-7 7H19l-9 7.5V32.6A7 7 0 0 1 5 26z" fill="#2451F1" /><circle cx="16.5" cy="19.5" r="2.8" fill="#FFFFFF" /><circle cx="24.5" cy="19.5" r="2.8" fill="#FFFFFF" /><circle cx="32.5" cy="19.5" r="2.8" fill="#FFFFFF" /><path d="M27 31a7 7 0 0 1 7-7h18a7 7 0 0 1 7 7v11a7 7 0 0 1-5 6.7V57l-8.5-8H34a7 7 0 0 1-7-7z" fill="#FF8B75" /><path d="M35 34h16M35 40h10" stroke="#FFFFFF" strokeWidth="3" strokeLinecap="round" />
    </svg>
  )
}

export function HomeworkIllustration(props: IconProps) {
  return (
    <svg aria-hidden="true" viewBox="0 0 64 64" {...props}>
      <rect x="10" y="6" width="38" height="52" rx="6" fill="#EFE9DF" /><rect x="10" y="6" width="9" height="52" rx="4.5" fill="#AE77FE" /><path d="M25 19h16M25 27h16M25 35h10" stroke="#C9BFDF" strokeWidth="3.2" strokeLinecap="round" /><path d="M25 45l4 4 8-9" fill="none" stroke="#FF8B75" strokeWidth="3.6" strokeLinecap="round" strokeLinejoin="round" /><g transform="rotate(32 50 34)"><rect x="46" y="12" width="9" height="34" rx="2.5" fill="#2451F1" /><rect x="46" y="12" width="9" height="6" rx="2.5" fill="#FF8B75" /><path d="M46 46h9l-4.5 8z" fill="#211F2B" /></g>
    </svg>
  )
}

export const TOPIC_ICONS: Record<string, (props: IconProps) => ReactElement> = {
  "Getting to know your city": (props) => (
    <svg aria-hidden="true" viewBox="0 0 64 64" {...props}>
      <rect x="6" y="28" width="18" height="28" rx="3" fill="#AE77FE" /><rect x="22" y="14" width="20" height="42" rx="3" fill="#2451F1" /><path d="M28 23h8M28 32h8M28 41h8" stroke="#E4EAFE" strokeWidth="4" strokeLinecap="round" /><path d="M50 20a10 10 0 0 1 10 10c0 7-10 17-10 17S40 37 40 30a10 10 0 0 1 10-10z" fill="#FF8B75" /><circle cx="50" cy="30" r="3.5" fill="#FFFFFF" /><rect x="4" y="54" width="56" height="5" rx="2.5" fill="#EFE9DF" />
    </svg>
  ),
  "Job interview practice": (props) => (
    <svg aria-hidden="true" viewBox="0 0 64 64" {...props}>
      <rect x="10" y="10" width="44" height="49" rx="7" fill="#2451F1" /><rect x="16" y="18" width="32" height="35" rx="3" fill="#E4EAFE" /><rect x="22" y="5" width="20" height="10" rx="4" fill="#FF8B75" /><circle cx="32" cy="29" r="5.5" fill="#AE77FE" /><path d="M22 47c1-7 5-10 10-10s9 3 10 10z" fill="#AE77FE" />
    </svg>
  ),
  "Life back home": (props) => (
    <svg aria-hidden="true" viewBox="0 0 64 64" {...props}>
      <rect x="5" y="9" width="54" height="46" rx="7" fill="#AE77FE" /><rect x="12" y="16" width="40" height="32" rx="3" fill="#E4EAFE" /><circle cx="42" cy="25" r="5" fill="#FF8B75" /><path d="M12 45l13-17 10 12 6-6 11 11a3 3 0 0 1-3 3H15a3 3 0 0 1-3-3z" fill="#2451F1" />
    </svg>
  ),
  "Favourite shows": (props) => (
    <svg aria-hidden="true" viewBox="0 0 64 64" {...props}>
      <path d="M22 6l10 10L42 6" fill="none" stroke="#AE77FE" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" /><path d="M20 54v5M44 54v5" stroke="#AE77FE" strokeWidth="4" strokeLinecap="round" /><rect x="5" y="16" width="54" height="39" rx="8" fill="#2451F1" /><rect x="12" y="23" width="40" height="25" rx="4" fill="#E4EAFE" /><path d="M28 29l11 6.5L28 42z" fill="#FF8B75" stroke="#FF8B75" strokeWidth="2" strokeLinejoin="round" />
    </svg>
  ),
  "Ordering a coffee": (props) => (
    <svg aria-hidden="true" viewBox="0 0 64 64" {...props}>
      <rect x="6" y="54" width="44" height="5" rx="2.5" fill="#EFE9DF" /><path d="M10 26h32v15a13 13 0 0 1-13 13h-6a13 13 0 0 1-13-13z" fill="#2451F1" /><path d="M42 31h4a7 7 0 0 1 0 14h-4" fill="none" stroke="#2451F1" strokeWidth="4" /><path d="M19 6c-3 4 3 7 0 12" fill="none" stroke="#FF8B75" strokeWidth="4" strokeLinecap="round" /><path d="M30 6c-3 4 3 7 0 12" fill="none" stroke="#AE77FE" strokeWidth="4" strokeLinecap="round" />
    </svg>
  ),
  "Booking an appointment": (props) => (
    <svg aria-hidden="true" viewBox="0 0 64 64" {...props}>
      <rect x="6" y="12" width="52" height="46" rx="9" fill="#EFE9DF" /><rect x="6" y="12" width="52" height="13" rx="6.5" fill="#2451F1" /><rect x="17" y="5" width="6" height="14" rx="3" fill="#AE77FE" /><rect x="41" y="5" width="6" height="14" rx="3" fill="#AE77FE" /><circle cx="20" cy="37" r="4" fill="#AE77FE" /><circle cx="32" cy="37" r="4" fill="#AE77FE" /><circle cx="44" cy="37" r="5.5" fill="#FF8B75" /><circle cx="20" cy="48" r="4" fill="#AE77FE" /><circle cx="32" cy="48" r="4" fill="#AE77FE" />
    </svg>
  ),
  "At the dentist": (props) => (
    <svg aria-hidden="true" viewBox="0 0 64 64" {...props}>
      <path d="M19 8c-8 0-12 7-11 14 1 7 5 10 6 18 1 7 2 16 7 16 5 0 5-13 11-13s6 13 11 13c5 0 6-9 7-16 1-8 5-11 6-18 1-7-3-14-11-14-5 0-8 3-13 3s-8-3-13-3z" fill="#E4EAFE" /><path d="M17 17c1-3 3-4 6-4" fill="none" stroke="#2451F1" strokeWidth="4" strokeLinecap="round" /><path d="M52 4v10M47 9h10" stroke="#AE77FE" strokeWidth="3.5" strokeLinecap="round" /><circle cx="58" cy="22" r="3" fill="#FF8B75" />
    </svg>
  ),
  "At the pharmacy": (props) => (
    <svg aria-hidden="true" viewBox="0 0 64 64" {...props}>
      <g transform="rotate(-35 26 30)"><rect x="6" y="21" width="40" height="18" rx="9" fill="#2451F1" /><path d="M26 21h11a9 9 0 0 1 0 18H26z" fill="#FF8B75" /></g><rect x="38" y="36" width="22" height="22" rx="6" fill="#EFE9DF" /><path d="M49 41v12M43 47h12" stroke="#AE77FE" strokeWidth="4" strokeLinecap="round" />
    </svg>
  ),
  "Your first job interview": (props) => (
    <svg aria-hidden="true" viewBox="0 0 64 64" {...props}>
      <path d="M23 18v-5a5 5 0 0 1 5-5h8a5 5 0 0 1 5 5v5" fill="none" stroke="#AE77FE" strokeWidth="4" /><rect x="6" y="18" width="52" height="38" rx="8" fill="#2451F1" /><rect x="6" y="32" width="52" height="5" fill="#1A3FCC" /><rect x="27" y="29" width="10" height="11" rx="3" fill="#FF8B75" />
    </svg>
  ),
  "Your child’s school": (props) => (
    <svg aria-hidden="true" viewBox="0 0 64 64" {...props}>
      <path d="M32 6L4 20l28 14 28-14z" fill="#2451F1" /><path d="M14 26v14c0 5 8 10 18 10s18-5 18-10V26l-18 9z" fill="#AE77FE" /><path d="M56 22v16" stroke="#FF8B75" strokeWidth="4" strokeLinecap="round" /><circle cx="56" cy="42" r="4" fill="#FF8B75" />
    </svg>
  ),
  "Opening a bank account": (props) => (
    <svg aria-hidden="true" viewBox="0 0 64 64" {...props}>
      <path d="M32 6L6 20h52z" fill="#AE77FE" /><rect x="10" y="24" width="7" height="24" rx="2" fill="#2451F1" /><rect x="23" y="24" width="7" height="24" rx="2" fill="#2451F1" /><rect x="34" y="24" width="7" height="24" rx="2" fill="#2451F1" /><rect x="47" y="24" width="7" height="24" rx="2" fill="#2451F1" /><rect x="6" y="50" width="52" height="7" rx="3" fill="#FF8B75" />
    </svg>
  ),
  "Meeting your neighbours": (props) => (
    <svg aria-hidden="true" viewBox="0 0 64 64" {...props}>
      <path d="M32 6l26 22H6z" fill="#FF8B75" /><rect x="12" y="28" width="40" height="30" rx="3" fill="#EFE9DF" /><rect x="27" y="40" width="10" height="18" rx="2" fill="#2451F1" /><rect x="16" y="34" width="8" height="8" rx="2" fill="#AE77FE" /><rect x="40" y="34" width="8" height="8" rx="2" fill="#AE77FE" />
    </svg>
  ),
}

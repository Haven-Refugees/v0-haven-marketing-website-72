export const container = "mx-auto w-full max-w-[1200px] px-6"

export const sectionPad = "py-12 nc:py-[clamp(56px,7vw,88px)]"

export const h2 =
  "m-0 font-sans text-[28px] font-extrabold leading-[1.15] tracking-[-0.02em] text-nc-ink text-balance nc:text-[clamp(30px,3.2vw,46px)] nc:leading-[1.12]"

export const lede = "font-body text-base leading-[1.55] text-nc-ink-2 nc:text-[clamp(17px,1.4vw,19px)]"

const btnBase =
  "inline-flex items-center justify-center gap-2 rounded-full px-7 text-center font-sans font-bold no-underline transition-colors"

export const btnPrimary = `${btnBase} min-h-14 bg-nc-blue py-3 text-[17px] text-white hover:bg-nc-blue-hover hover:text-white`

export const btnPrimarySm = `${btnBase} min-h-[52px] bg-nc-blue py-3 text-base text-white hover:bg-nc-blue-hover hover:text-white`

export const btnOutline = `${btnBase} min-h-12 border border-nc-outline bg-white py-2.5 text-[15px] text-nc-ink hover:border-nc-ink hover:text-nc-ink`

export const textLink =
  "font-body text-base font-bold text-nc-ink underline underline-offset-4 hover:text-nc-blue-hover"

/** Round icon button used by carousels and the topic row. */
export const roundBtn =
  "inline-flex size-11 shrink-0 items-center justify-center rounded-full border border-nc-line bg-white text-nc-ink transition-colors hover:border-nc-ink disabled:opacity-40"

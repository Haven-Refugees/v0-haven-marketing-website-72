import type { ExtraNotice } from "./faqs"

// Approved wording for the help assistant. Copied word for word; do not reword.

export const GREETING = "Hi! I'm Haven's automated assistant. What would you like to know about?"

export const PANEL_DISCLAIMER = "Automated assistant, not a person. General information only."

export const PRIVACY_REMINDER = "Please don't share personal, immigration or payment details."

export const FAQ_ANSWER_DISCLAIMER = "General information only. Subject to change."

export const EXTRA_NOTICES: Record<ExtraNotice, string> = {
  finalDecision:
    "The Haven team makes the final decision. Please confirm before you pay or make plans.",
  notAdvice: "This is not legal or immigration advice.",
  safetyRisk:
    "No safety measure removes all risk. If something feels wrong, stop and report it to Haven.",
}

export const EMERGENCY_REPLY =
  "If you or someone else is in immediate danger, call 911 now if you are in Canada. If you are thinking about suicide or are worried about someone, you can call or text 988 in Canada at any time. If you are outside Canada, contact your local emergency number. This is an automated chat, and nobody is monitoring it."

export const INFO_EMAIL = "info@findhaven.org"
export const PRIVACY_POLICY_URL = "https://findhaven.org/en/privacy-policy"

// The only destinations that may become clickable inside the assistant.
export const ALLOWED_LINKS = [
  "https://app.findhaven.org/signup?usertype=local",
  "https://app.findhaven.org/signup?usertype=newcomer",
  "https://app.findhaven.org/login",
  "https://findhaven.org/donate",
  "https://findhaven.org/en/privacy-policy",
  "https://findhaven.org/en/refund-policy",
  "info@findhaven.org",
  "privacy@findhaven.org",
] as const

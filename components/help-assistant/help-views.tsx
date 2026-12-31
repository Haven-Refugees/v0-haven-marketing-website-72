import { forwardRef } from "react"
import { ChevronLeft, ChevronRight } from "lucide-react"
import { FAQS, HELP_TOPICS, type Faq, type HelpTopicId } from "@/lib/help-assistant/faqs"
import {
  EMERGENCY_REPLY,
  EXTRA_NOTICES,
  FAQ_ANSWER_DISCLAIMER,
  GREETING,
} from "@/lib/help-assistant/copy"
import { LinkedText } from "./linked-text"

type HeadingProps = { children: React.ReactNode }

const ViewHeading = forwardRef<HTMLHeadingElement, HeadingProps>(function ViewHeading({ children }, ref) {
  return (
    <h3 ref={ref} tabIndex={-1} className="hn-help-view-title">
      {children}
    </h3>
  )
})

function BackButton({ label, onClick }: { label: string; onClick: () => void }) {
  return (
    <button type="button" className="hn-help-back" onClick={onClick}>
      <ChevronLeft aria-hidden="true" size={16} />
      {label}
    </button>
  )
}

export const TopicsView = forwardRef<HTMLHeadingElement, { onSelect: (topic: HelpTopicId) => void }>(
  function TopicsView({ onSelect }, ref) {
    return (
      <div className="hn-help-view">
        <ViewHeading ref={ref}>{GREETING}</ViewHeading>
        <ul className="hn-help-options" role="list">
          {HELP_TOPICS.map((topic) => (
            <li key={topic.id}>
              <button type="button" className="hn-help-option" onClick={() => onSelect(topic.id)}>
                <span>{topic.label}</span>
                <ChevronRight aria-hidden="true" size={18} />
              </button>
            </li>
          ))}
        </ul>
      </div>
    )
  },
)

type QuestionsViewProps = {
  topic: HelpTopicId
  onSelect: (faq: Faq) => void
  onBack: () => void
}

export const QuestionsView = forwardRef<HTMLHeadingElement, QuestionsViewProps>(function QuestionsView(
  { topic, onSelect, onBack },
  ref,
) {
  const label = HELP_TOPICS.find((t) => t.id === topic)?.label
  const questions = FAQS.filter((faq) => faq.topic === topic)

  return (
    <div className="hn-help-view">
      <BackButton label="All topics" onClick={onBack} />
      <ViewHeading ref={ref}>{label}</ViewHeading>
      <ul className="hn-help-questions" role="list">
        {questions.map((faq) => (
          <li key={faq.id}>
            <button type="button" className="hn-help-question" onClick={() => onSelect(faq)}>
              {faq.question}
            </button>
          </li>
        ))}
      </ul>
    </div>
  )
})

type AnswerViewProps = { faq: Faq; onBack: () => void }

export const AnswerView = forwardRef<HTMLHeadingElement, AnswerViewProps>(function AnswerView(
  { faq, onBack },
  ref,
) {
  return (
    <div className="hn-help-view">
      <BackButton label="Back to questions" onClick={onBack} />
      <ViewHeading ref={ref}>{faq.question}</ViewHeading>
      <p className="hn-help-answer">
        <LinkedText text={faq.answer} />
      </p>
      <ul className="hn-help-notices" role="list">
        <li>{FAQ_ANSWER_DISCLAIMER}</li>
        {faq.notices.map((notice) => (
          <li key={notice}>{EXTRA_NOTICES[notice]}</li>
        ))}
      </ul>
    </div>
  )
})

export const UrgentView = forwardRef<HTMLHeadingElement, { onBack: () => void }>(function UrgentView(
  { onBack },
  ref,
) {
  return (
    <div className="hn-help-view">
      <BackButton label="Back" onClick={onBack} />
      <ViewHeading ref={ref}>Urgent help</ViewHeading>
      <p className="hn-help-answer hn-help-urgent-text">{EMERGENCY_REPLY}</p>
    </div>
  )
})

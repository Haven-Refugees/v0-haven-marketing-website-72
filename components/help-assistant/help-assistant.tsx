"use client"

import { useEffect, useId, useRef, useState, type KeyboardEvent } from "react"
import { LifeBuoy, Mail, MessageCircleQuestion, X } from "lucide-react"
import type { Faq, HelpTopicId } from "@/lib/help-assistant/faqs"
import {
  INFO_EMAIL,
  PANEL_DISCLAIMER,
  PRIVACY_POLICY_URL,
  PRIVACY_REMINDER,
} from "@/lib/help-assistant/copy"
import { AnswerView, QuestionsView, TopicsView, UrgentView } from "./help-views"
import "./help-assistant.css"

type View =
  | { kind: "topics" }
  | { kind: "questions"; topic: HelpTopicId }
  | { kind: "answer"; faq: Faq }
  | { kind: "urgent"; returnTo: Exclude<View, { kind: "urgent" }> }

export function HelpAssistant() {
  const [open, setOpen] = useState(false)
  const [view, setView] = useState<View>({ kind: "topics" })
  const headingRef = useRef<HTMLHeadingElement>(null)
  const bubbleRef = useRef<HTMLButtonElement>(null)
  const shouldFocusHeading = useRef(false)
  const panelId = useId()
  const titleId = useId()

  useEffect(() => {
    if (open && shouldFocusHeading.current) {
      shouldFocusHeading.current = false
      headingRef.current?.focus()
    }
  }, [open, view])

  const go = (next: View) => {
    shouldFocusHeading.current = true
    setView(next)
  }

  const openPanel = () => {
    shouldFocusHeading.current = true
    setOpen(true)
  }

  const closePanel = () => {
    setOpen(false)
    bubbleRef.current?.focus()
  }

  const onPanelKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === "Escape") {
      event.stopPropagation()
      closePanel()
    }
  }

  const showUrgent = () => {
    if (view.kind === "urgent") return
    go({ kind: "urgent", returnTo: view })
  }

  return (
    <div className="hn-help ph-no-capture" lang="en" dir="ltr" data-ph-no-capture>
      {open && (
        <div
          id={panelId}
          role="dialog"
          aria-modal="false"
          aria-labelledby={titleId}
          className="hn-help-panel"
          onKeyDown={onPanelKeyDown}
        >
          <header className="hn-help-header">
            <div className="hn-help-header-text">
              <h2 id={titleId} className="hn-help-title">
                Haven help
              </h2>
              <p className="hn-help-disclaimer">{PANEL_DISCLAIMER}</p>
            </div>
            <button type="button" className="hn-help-close" onClick={closePanel} aria-label="Close help">
              <X aria-hidden="true" size={20} />
            </button>
          </header>

          <div className="hn-help-body">
            {view.kind === "topics" && (
              <TopicsView ref={headingRef} onSelect={(topic) => go({ kind: "questions", topic })} />
            )}
            {view.kind === "questions" && (
              <QuestionsView
                ref={headingRef}
                topic={view.topic}
                onSelect={(faq) => go({ kind: "answer", faq })}
                onBack={() => go({ kind: "topics" })}
              />
            )}
            {view.kind === "answer" && (
              <AnswerView
                ref={headingRef}
                faq={view.faq}
                onBack={() => go({ kind: "questions", topic: view.faq.topic })}
              />
            )}
            {view.kind === "urgent" && <UrgentView ref={headingRef} onBack={() => go(view.returnTo)} />}
          </div>

          <footer className="hn-help-footer">
            <div className="hn-help-actions">
              <button type="button" className="hn-help-urgent" onClick={showUrgent}>
                <LifeBuoy aria-hidden="true" size={18} />
                Urgent help
              </button>
              <a className="hn-help-email" href={`mailto:${INFO_EMAIL}`}>
                <Mail aria-hidden="true" size={18} />
                Email Haven
              </a>
            </div>
            <p className="hn-help-privacy">
              {PRIVACY_REMINDER}{" "}
              <a href={PRIVACY_POLICY_URL} target="_blank" rel="noopener noreferrer" className="hn-help-link">
                Privacy Policy
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
            </p>
          </footer>
        </div>
      )}

      <button
        ref={bubbleRef}
        type="button"
        className="hn-help-bubble"
        aria-expanded={open}
        aria-controls={open ? panelId : undefined}
        onClick={open ? closePanel : openPanel}
      >
        {open ? <X aria-hidden="true" size={22} /> : <MessageCircleQuestion aria-hidden="true" size={22} />}
        <span>{open ? "Close help" : "Help"}</span>
      </button>
    </div>
  )
}

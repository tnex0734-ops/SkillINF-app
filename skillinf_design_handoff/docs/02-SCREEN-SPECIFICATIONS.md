# 02 — Screen-by-screen visual specification

## Global layout grid
- Primary design board: 390 × 844 CSS px. Validate 360 × 800 and 412 × 915.
- Safe areas: top system status region and bottom home-indicator region. Use CSS `env(safe-area-inset-*)`.
- Header: 52–60px high plus safe area. Body: 20px horizontal inset. Floating nav: 64–68px high, 14–18px horizontal inset, bottom 8–14px + safe area.
- Internal content can scroll. App shell, device stage and floating nav remain fixed.

## 01 Splash
A warm ivory or deep forest background, official logo lockup, Infi silhouette reveal and a concise `Learn. Build. Grow.` tagline. Motion target 900–1400ms total, skippable/bypass on returning session. Logo itself stays unchanged. No fake progress bar.

## 02 Welcome
Make one bold statement, not a list of features. Use Infi wave/idle, subtle green abstract loop art and two clear actions. The value proposition should communicate real projects, internships and practical growth.

## 03 Sign in / 04 Create account
Use calm, focused layouts with clear field labels, visible focus rings, show/hide password and inline errors. Use platform keyboard-friendly input types and keep the CTA above the keyboard. Do not hide labels inside placeholders only.

## 05 Interest setup
One question per step or a compact two-step selection. Domain chips should have selected states and clear counts. Allow Skip for nonessential preferences. Use Infi thinking/idea only at the step where it adds orientation.

## 06 Home dashboard
Order: greeting + notifications; active programme/next action; quick destinations; upcoming deadline/event; one curated opportunity. Give one primary CTA more visual weight than all secondary actions. Use an Infi expression only in the greeting or next-action card. Avoid a KPI wall.

## 07 Explore hub / 08 Internship results
Search should be immediately available. Category chips are horizontally scrollable with an obvious selected style. Cards show domain, title, duration, level and practical outcome. Search/filter states must be real in the frontend. Use consistent image/illustration ratios. Do not fabricate a 100% match score.

## 09 Internship detail / 10 Application state
Hero card with clear programme identity. Sections: outcome, who it is for, duration, curriculum, practical project, certificate conditions and CTA. Duration must be programme-specific. Application status uses text + icon + colour, and always explains what happens next.

## 11 My Work overview
Show active programme progress, one current learning action, task list, submitted project status and certificate milestone. This screen should feel like a personal workspace, not another Explore page.

## 12 Learning module / 13 Lesson detail
Use a simple curriculum timeline/list with completed, current and locked/upcoming states. Lesson view should privilege reading/learning content; show estimated time and a simple completion action. Avoid distracting floating mascots during reading.

## 14 Project brief / 15 Submission / 16 Review feedback
Project brief: scope, deliverables, rubric and helpful examples. Submission: fields and file/link states, upload progress, successful submit confirmation. Review: separate what worked, what to improve and next action. Never use a vague red `Rejected` state as the only feedback.

## 17 Events / 18 Event detail
Events and hackathons are challenge-required. Use clearly labelled sample events. Cards show type, date, registration deadline, eligibility, mode and team size. Detail page includes timeline, deliverables, team requirements and register state. Use a subtle trophy/event illustration, not a generic festival poster.

## 19 Connect discovery / 20 Connection result / 21 Chat
Discovery profile: person name, education/track, domain, skills they can offer, skills they want to learn, collaboration intent and availability. No swiping on photos or appearance. Use both drag gestures and explicit Pass/Connect buttons. Include privacy, report and block actions. A connection is mutual only after both sides opt in. Then show a small celebratory Infi pose and a clear Open conversation action. Chat has meaningful empty state, message groups, timestamp, composer, send feedback and local mock replies.

## 22 Infi Guide
The mascot is a small companion, not a giant chat decoration. Header: Infi identity and short capability note. Prompt chips: `Explain this concept`, `Help me plan this project`, `What should I learn next?`, `Help me write a message`. Provide local mock responses based on sample context; mark as demo. Include a visible disclaimer that it is a prototype assistant and answers are simulated.

## 23 Certificate wallet/detail
Cards show programme name, completion date, verification status and actions. Certificate preview uses a refined paper-like surface. Include QR/ID only as clearly fake sample data; never imply that a demo credential is verified by Skillinf's real system.

## 24 Profile + notifications/support
Profile: avatar, name, college, domains, skills, portfolio links, completed work and share-preview. Notifications: clear grouped states and actionable links. Support: FAQ categories, contact support entry and a simple issue form. Keep personal data minimal in the visual prototype.

## Required component states
For every major component, provide default, pressed/active, focused, disabled, loading, empty and error/success variants where applicable. At minimum include these in the prototype: button, input, chip, programme card, task row, bottom-nav item, toast, bottom sheet, dialog, upload field, swipe card, chat bubble and assistant prompt.

# 01 — Information architecture and navigation

## Primary mobile navigation
A floating deep-forest pill with five destinations:

| Tab | Icon idea (Lucide) | Contains |
|---|---|---|
| Home | `house` | personalised dashboard, next action, active programme |
| Explore | `compass` | internships, domains, events and hackathons discovery |
| Connect | `users` | intern discovery, mutual connections, inbox |
| My Work | `layers` or `book-open` | learning, tasks, projects, submissions, certificates |
| Profile | `user-round` | personal details, Skill Passport, support, settings |

Notifications are a bell icon in the top bar. Use a subtle unread dot/count; do not add a sixth nav destination.

## Screen inventory (28 visually distinct frames/states)

| # | Screen | Entry point | Main content / primary action |
|---:|---|---|---|
| 01 | Splash | App launch | Original Skillinf logo placeholder, short Infi reveal; no long delay |
| 02 | Welcome | First launch | Brand promise, Infi wave, Sign in / Create account |
| 03 | Sign in | Welcome | Email/mobile, password, show password, validation |
| 04 | Create account | Welcome | Name, email, password, consent; clear field feedback |
| 05 | Interest setup | First sign-in | Choose domains, goals and experience level; short stepper |
| 06 | Home | Main tab | Greeting, next action, active programme, shortcuts and upcoming item |
| 07 | Dashboard / Journey | Home or My Work | Progress overview, current stage, milestones and due work |
| 08 | Explore hub | Explore tab | Search, category filters, featured programmes, events entry |
| 09 | Internship results | Explore | Search/filter/sort, track cards, duration, level, project outcome |
| 10 | Internship detail | Programme card | Outcome, curriculum, duration, eligibility, certificate conditions, Apply CTA |
| 11 | Application state | Apply CTA | Submitted/pending/accepted sample state; next step |
| 12 | My Work overview | My Work tab | Current programme, progress, tasks, project submissions, certificate status |
| 13 | Learning module | Programme | Lesson list, estimated time, completion states, Continue |
| 14 | Lesson detail | Module row | Focused learning content, notes/resources, mark complete |
| 15 | Project brief | My Work | Requirements, deliverables, rubric/checklist, submission CTA |
| 16 | Project submission | Project brief | Link/file fields, preview, confirmation; mock submit |
| 17 | Review feedback | Submission status | Reviewer notes, actionable improvements, resubmit CTA |
| 18 | Events & hackathons | Explore hub | Event categories, deadlines, online/offline labels, registered state |
| 19 | Event detail | Event card | Description, eligibility, date, team size, register CTA; sample label |
| 20 | Connect discovery | Connect tab | Intern card, domains, skills, goals, swipe + Pass/Connect buttons |
| 21 | Connection result | Mutual connect | Positive match feedback and Open conversation / Keep exploring |
| 22 | Chat | Connection result/inbox | Message thread, composer, typing/empty/error states; mock local messages |
| 23 | Infi Guide | Floating Infi / shortcut | Suggested prompts, contextual learning assistant, local canned responses |
| 24 | Certificate wallet | My Work | Earned/pending certificate cards and verification status |
| 25 | Certificate detail | Certificate card | Certificate preview, verification/share UI (demo data) |
| 26 | Profile / Skill Passport | Profile tab | Personal details, skills, portfolio links, completed work and share preview |
| 27 | Notifications | Bell in top bar | Grouped notifications, read/unread, actionable links |
| 28 | Support | Profile | FAQs, support channel entry and a simple issue form |

The 28-frame count describes the minimum visually distinct destinations/states, not 28 independent app tabs.

## Screen hierarchy
- Home is the highest-priority visual screen.
- Explore should make internships discoverable in under a few seconds.
- My Work should make the current learning state and next task immediately understandable.
- Connect should foreground the professional purpose and safety controls.
- Infi Guide is a secondary assistant entry point, not a separate bottom tab.

## Main prototype journeys
1. **Join:** Splash → Welcome → Create account → Interest setup → Home.
2. **Apply:** Home/Explore → Internship results → Internship detail → Apply → Application state.
3. **Complete work:** My Work → Learning module → Lesson → Project brief → Submission → Review feedback.
4. **Collaborate:** Connect → swipe or buttons → mutual connection → Chat.
5. **Get help:** Home/My Work → Infi Guide → suggested prompt → response → relevant module/project link.
6. **Showcase:** My Work → Certificate wallet → Certificate detail → verification/share preview.

## Floating navigation behaviour
- Tap a destination: active pill morphs/expands to reveal its label, target view changes.
- Switching tabs preserves meaningful local state (e.g. current filter or draft message).
- Do not use a large animated underline or move the entire bottom bar on each tap.
- Keep the hit area at least 48 × 48 CSS px where feasible. Active tab icon and label remain understandable without colour alone.

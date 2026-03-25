# Design Brief

این فایل مرجع مرکزی طراحی فرانت‌اند پروژه است.
هر پرامپت، تصمیم طراحی، نیازمندی محصول، state مهم، و reference بصری باید اینجا ثبت شود تا در ادامه کار گم نشود.

## Project

- Product: Audiobook Platform
- Brand name: `sodai tajik`
- Workspace: `D:\website\sodai tajik\frontend`
- Status: Pre-implementation
- Target stack direction: `Next.js`

## Working Rule

- این فایل منبع اصلی تصمیم‌های طراحی است.
- هر input جدید باید در بخش مناسب ثبت شود.
- اگر requirement جدید با تصمیم قبلی تناقض داشت، بخش `Open Questions / Conflicts` باید به‌روزرسانی شود.
- اجرای پروژه باید مرحله‌به‌مرحله بر اساس roadmap همین فایل انجام شود.
- هر فاز قبل از شروع implementation باید در این فایل تعریف شده باشد.
- وضعیت هر فاز باید داخل همین فایل قابل پیگیری باشد.

## Product Vision

- Premium
- Minimal
- Dark-first
- Clean, high-trust, modern audiobook experience

## Brand Tone & Visual Style

- Premium, minimal, dark-first
- حس کلی: ترکیب یک پلتفرم مدرن شبیه Spotify با فضای یک bookstore سطح بالا
- Deep dark backgrounds
- Warm amber / gold accent
- Generous whitespace
- Clean typography
- No clutter
- No decorative noise

## Target Audience

- Persian speakers
- English speakers
- Russian speakers

## Localization & Direction

- RTL/LTR support is a hard requirement from day one
- Persian/Arabic font: `Vazirmatn`
- Latin/Cyrillic font: `Inter`
- `dir` باید از پایه روی `html` مدیریت شود، نه در سطح component
- مقدار `lang` و `dir` باید بر اساس locale ست شوند

### Confirmed Direction

- در Next.js باید روی `html` از چیزی در این سطح استفاده شود:
  - `<html lang="fa" dir="rtl">`
  - `<html lang="en" dir="ltr">`
  - `<html lang="ru" dir="ltr">`
- یک `dir/locale context` باید state زبان و جهت را نگه دارد
- Tailwind `rtl:` variant می‌تواند در implementation استفاده شود

## Core Pages

- Landing page
- Book catalog
- Book detail
- Player + Library
- User profile

## Product Pillars

- Discovery
- Trust
- Listening experience

## API Resources

- `auth`
- `books`
- `purchase`
- `library`
- `player/access`

## Auth Requirements

- Valid session
- Expired access token -> silent refresh
- Expired refresh token -> redirect to login
- Route protection for:
  - `/library`
  - `/player/:id`
  - `/profile`
- Logout must clear all tokens securely

## Book Access States

Every book UI must explicitly support:

- `guest`
- `logged_in_no_purchase`
- `purchased`
- `payment_pending`
- `access_expired/invalid`

### Expected UX by State

- `guest`
  - Can see book info
  - CTA: `Sign in to buy`

- `logged_in_no_purchase`
  - CTA: `Buy now`
  - No player

- `purchased`
  - Full player access

- `payment_pending`
  - Show payment verification state
  - No player yet

- `access_expired/invalid`
  - Show clear human-readable message
  - Never show raw backend/storage error

## Player Requirements

- Never assume audio URL is permanent
- Show proper loading state
- Silently retry fetching a fresh signed URL on `401/403/expired`
- Never expose raw storage errors to the user

### Confirmed Silent Retry Flow

- منطق سه‌مرحله‌ای reference نهایی برای implementation است
- Step 1: proactive refresh before expiry
- Step 2: on `401/403`, pause briefly and retry silently
- Step 3: only after final retry failure, show human-friendly error

### Preferred Frontend Logic

- Refresh URL before expiry window
- Example direction:
  - `if (urlAge > 13 * 60) refetch()`
- On `401/403`:
  - Pause audio briefly
  - Retry up to 3 times
  - Delay example: `1000ms`
  - Resume playback if fresh URL arrives
- Only after 3 failed retries:
  - Show recoverable UI message
  - Never expose raw `401/403`

## Payment Success Flow

- Do not show `Access activated` immediately after Stripe redirect
- Show pending verification state first
- Use a spinner/loading message such as:
  - `We're confirming your payment...`
- Poll backend until access is confirmed
- Bad verification UX should be treated as a product bug

## Landing Page Direction

- Modern, minimal audiobook platform website
- Spotify-like aesthetic

### Style

- Dark mode
- Deep navy / charcoal backgrounds:
  - `#0F0F14`
  - `#1A1A24`
- Accent color:
  - `#F5A623`
- Clean sans-serif typography
- Generous whitespace
- Subtle card shadows
- Smooth hover effects

### Landing Sections

1. Navbar
   - Logo
   - Search bar
   - Login button
   - Sign Up button
2. Hero
   - Bold headline
   - Subheadline
   - Two CTAs
   - Floating audiobook cover mockups
3. Featured Books
   - Horizontal scroll
   - Cards with cover/title/author/price
   - Play button on hover
4. Categories
   - Grid of genre pills
   - Icon + label
5. How It Works
   - Browse -> Buy -> Listen
6. Sticky Audio Player Bar
   - Bottom placement
   - Cover thumbnail
   - Title
   - Progress bar
   - Play / pause
   - Skip 15s
   - Volume

## Design Tokens

### Colors

- Background primary: `#0F0F14`
- Background secondary: `#1A1A24`
- Accent primary: `#F5A623`
- Additional tokens: TBD

### Typography

- Persian/Arabic: `Vazirmatn`
- English/Russian: `Inter`
- Scale: TBD

### Spacing

- Generous whitespace
- Exact spacing scale: TBD

### Motion

- Smooth hover effects
- Additional motion principles: TBD

## Responsive Direction

- Responsive behavior باید در implementation از پایه در نظر گرفته شود
- Direction پیشنهادی:
  - `grid-template-columns: repeat(auto-fit, minmax(200px, 1fr))`
- هدف:
  - کم شدن وابستگی به media queryهای دستی
  - حفظ انعطاف‌پذیری کارت‌ها در catalog و section gridها

## Encoding Notes

- مشکل encoding فایل‌های HTML ذخیره‌شده مربوط به save/export است، نه direction طراحی
- برای HTML mock/reference:
  - `<meta charset="UTF-8">` باید در ابتدای `head` باشد
- برای Next.js:
  - نگرانی اصلی روی تنظیم درست `lang` و `dir` است
  - اگر `html` بر اساس locale درست تنظیم شود، مشکل encoding در سطح طراحی مسئله اصلی نیست

## Implementation Notes For Next.js

### App Foundation

- پروژه باید از ابتدا locale-aware و direction-aware باشد
- `lang` و `dir` باید در root layout روی `html` ست شوند
- تغییر زبان باید direction را هم هم‌زمان به‌روزرسانی کند
- هیچ page یا componentی نباید direction را locally hardcode کند

### HTML Direction Contract

- Persian:
  - `<html lang="fa" dir="rtl">`
- English:
  - `<html lang="en" dir="ltr">`
- Russian:
  - `<html lang="ru" dir="ltr">`

### Locale / Direction State

- یک context سراسری برای locale و direction لازم است
- این context باید حداقل این مسئولیت‌ها را داشته باشد:
  - current locale
  - current direction
  - language switch handling
  - syncing page shell with selected locale

### Styling Direction

- implementation می‌تواند بر پایه Tailwind انجام شود
- `rtl:` variant برای اختلاف‌های جهت در spacing، alignment و icon orientation قابل استفاده است
- با این حال direction پایه باید همچنان از `html[dir]` بیاید، نه از workaroundهای موضعی

### Responsive Layout Strategy

- برای gridهای محتوایی، الگوی ترجیحی:
  - `repeat(auto-fit, minmax(200px, 1fr))`
- این الگو مخصوصا برای موارد زیر مناسب است:
  - catalog cards
  - featured books sections
  - category grids
  - library item groups
- media query دستی فقط جایی اضافه شود که auto-fit به‌تنهایی کافی نباشد

### Audio Access Strategy

- player باید signed URL را موقتی فرض کند
- lifecycle پیشنهادی:
  - fetch signed URL
  - show loading state
  - play audio
  - proactive refresh before expiry
  - silent recovery on `401/403`
  - user-facing error only after final retry failure

### Silent Retry Contract

- step 1:
  - proactive refresh before URL expiry
- step 2:
  - on `401/403`, pause briefly and re-fetch signed URL
- step 3:
  - retry up to 3 times
- step 4:
  - resume playback if refresh succeeds
- step 5:
  - show human-readable recovery UI only after retry exhaustion

### Payment Verification Contract

- after Stripe redirect, success page must start in pending verification state
- frontend باید backend را poll کند تا purchase/access تایید شود
- تا قبل از تایید backend:
  - access فعال فرض نشود
  - player باز نشود
  - success message قطعی نمایش داده نشود

### Auth / Session Contract

- valid session:
  - normal access
- expired access token:
  - silent refresh
- expired refresh token:
  - redirect to login
- protected routes:
  - `/library`
  - `/player/:id`
  - `/profile`
- logout:
  - clear all tokens securely
  - clear auth state
  - block protected pages immediately

### HTML Reference Handling

- mock HTML fileها فقط reference هستند
- اگر دوباره HTML reference ذخیره شد:
  - `<meta charset="UTF-8">` باید ابتدای `head` باشد
- encoding issue در referenceها نباید با implementation issue اشتباه گرفته شود

## Components To Define Later

- Navbar
- Search bar
- CTA buttons
- Book card
- Category pill
- Price badge
- Access state badge
- Review block
- Player bar
- Player controls
- Library item card
- Empty state
- Error state
- Loading state
- Payment verification state

## Confirmed Build Defaults

- Framework: `Next.js`
- Router: `App Router`
- Styling: `Tailwind CSS`
- Language default: `English`
- Brand name: `sodai tajik`
- Logo asset: `TBD`
- Initial data mode: `Mock data first`

## Initial App Structure Direction

This section defines the expected starting architecture for the frontend scaffold.

### Core App Areas

- `app`
  - route tree
  - root layout
  - locale-aware html shell
  - page-level loading/error handling
- `components`
  - shared UI primitives
  - layout components
  - page-specific sections
- `features`
  - domain-driven modules for:
    - `auth`
    - `books`
    - `purchase`
    - `library`
    - `player/access`
- `lib`
  - utilities
  - config
  - formatting helpers
  - locale/direction helpers
  - mock data adapters
- `providers`
  - app-wide providers
  - locale/direction provider
  - auth/session provider
  - optional player provider
- `styles`
  - design tokens
  - global theme layer
- `types`
  - shared TypeScript models

### Initial Route Direction

- `/`
  - landing page
- `/catalog`
  - book catalog
- `/books/[slug]`
  - book detail
- `/library`
  - user library
- `/player/[id]`
  - player page
- `/profile`
  - user profile
- `/payment/success`
  - payment verification page
- `/login`
  - auth entry
- `/register`
  - auth entry

### Initial Domain Modules

- `auth`
  - session model
  - route protection helpers
  - token lifecycle placeholders
- `books`
  - catalog mock data
  - detail mock data
  - category/search placeholders
- `purchase`
  - purchase status model
  - payment verification mock flow
- `library`
  - purchased books list
  - progress state
- `player/access`
  - signed URL state model
  - retry flow model
  - access validation placeholders

## Requirements Breakdown

This section converts product direction into buildable requirements.

### Foundation Requirements

- Root app must support App Router
- Tailwind theme must reflect product palette
- Root layout must set `lang` and `dir`
- Locale switching must be supported structurally from day one
- Mock data must be organized by domain, not scattered inline
- Shared types must be defined before page complexity grows

### UI System Requirements

- Define dark-first theme tokens
- Define typography mapping for:
  - Persian/Arabic -> `Vazirmatn`
  - English/Russian -> `Inter`
- Create reusable primitives for:
  - buttons
  - inputs
  - pills
  - badges
  - cards
  - section headers
  - loaders
  - empty/error states

### Routing Requirements

- Public routes must render without auth
- Protected routes must support redirect behavior
- Protected routes:
  - `/library`
  - `/player/:id`
  - `/profile`
- Payment success route must support pending verification state

### State Requirements

- Book access states must be represented in typed UI state
- Payment verification state must be represented explicitly
- Player access lifecycle must be represented explicitly
- Auth session lifecycle must be represented explicitly
- Locale/direction state must be globally available

### Page Requirements

- Landing must support discovery and brand trust
- Catalog must support search/filter structure
- Book detail must support all 5 access states
- Library must support purchased and in-progress books
- Player must support signed URL lifecycle UX
- Profile must support account overview and logout flow
- Payment success page must support polling-style pending verification UI

## Execution Roadmap

This roadmap is the step-by-step implementation path.
Each phase should be completed fully before moving to the next one unless dependencies force overlap.

### Phase 0 - Documentation Lock

- Status: `completed`
- Goal:
  - finalize source-of-truth document before code scaffold
- Deliverables:
  - stack decisions recorded
  - route direction recorded
  - domain boundaries recorded
  - phase plan recorded
  - success criteria recorded
- Exit criteria:
  - no missing ambiguity for initial scaffold

### Phase 1 - Project Scaffold

- Status: `completed`
- Goal:
  - initialize the Next.js frontend foundation
- Scope:
  - create Next.js app with App Router
  - TypeScript setup
  - Tailwind setup
  - base folder structure
  - root layout
  - global styles
  - theme token placeholders
- Deliverables:
  - runnable project shell
  - organized source tree
  - clean root layout
  - initial metadata/title structure
- Completed notes:
  - Next.js 16 app scaffold created in project root
  - App Router + TypeScript + Tailwind are installed and verified
  - initial route placeholders were created for all planned core routes
  - root layout now uses project branding and default English/LTR shell
  - base `src/components`, `src/features`, `src/lib`, `src/providers`, and `src/types` structure is in place
  - initial mock-data and typed domain placeholders were added
- Exit criteria:
  - app boots successfully
  - route shell exists
  - no ad hoc structure decisions left undefined

### Phase 2 - Localization And Direction Foundation

- Status: `completed`
- Goal:
  - make locale/direction a first-class concern from the start
- Scope:
  - locale model
  - direction helper
  - html `lang` / `dir` plumbing
  - locale provider/context
  - starter language switch mechanism
- Deliverables:
  - locale-aware app shell
  - direction-aware layout base
  - typed locale utilities
- Completed notes:
  - locale metadata and normalization helpers were added
  - `LocaleProvider` and `useLocale` are now available app-wide
  - `html[lang]` and `html[dir]` now sync with selected locale
  - a starter locale switcher is mounted in the global shell
  - locale persistence is wired through `localStorage`
- Exit criteria:
  - English works as default
  - architecture supports Persian and Russian without refactor

### Phase 3 - Design System Foundation

- Status: `completed`
- Goal:
  - create reusable UI primitives consistent with the brand direction
- Scope:
  - theme tokens
  - font wiring
  - button variants
  - badges
  - cards
  - inputs/search field
  - section wrappers
  - loading/empty/error components
- Deliverables:
  - reusable UI base
  - consistent visual system
  - primitives ready for all main pages
- Completed notes:
  - reusable UI primitives were added for buttons, badges, cards, inputs, section headings, loading, empty, and error states
  - shared utility for class composition was added
  - existing shell and placeholder components were migrated onto the new primitives
  - the home route now serves as a live preview area for the design-system foundation
- Exit criteria:
  - new pages can be assembled without repeated one-off styling

### Phase 4 - Mock Data And Types

- Status: `completed`
- Goal:
  - define stable fake data and shared contracts before complex page work
- Scope:
  - shared TypeScript types
  - book model
  - access-state model
  - profile model
  - library item model
  - player state model
  - payment verification model
  - mock datasets organized by feature
- Deliverables:
  - reusable typed mock data
  - no page blocked on backend availability
- Completed notes:
  - shared domain types now cover books, reviews, access-state presentation, library items, profile summary, payment verification, player scenarios, and auth scenarios
  - mock data is now organized by feature domain instead of staying inline in pages
  - home route previews the active mock contracts for books, library, player, purchase, and auth
  - pages can now be built against stable local data without waiting for backend integration
- Exit criteria:
  - every planned page can render from local mock data

### Phase 5 - Global App Shell

- Status: `completed`
- Goal:
  - create the shared layout skeleton used across routes
- Scope:
  - header/nav
  - page container rules
  - optional footer or bottom shell
  - search entry placement
  - auth action placeholders
  - responsive navigation behavior
- Deliverables:
  - cohesive global shell
  - route-to-route consistency
- Completed notes:
  - global shell now includes active navigation, search placement, locale switching, auth placeholders, API-resource subnav, and a shared footer
  - shared layout now communicates product structure consistently across all routes
  - the shell is now strong enough for page-specific implementations to plug into without reworking header/footer architecture
- Exit criteria:
  - all pages can plug into the same shell cleanly

### Phase 6 - Landing Page

- Status: `completed`
- Goal:
  - implement the discovery-first branded homepage
- Scope:
  - hero
  - featured books
  - categories
  - how it works
  - language-aware layout handling
  - responsive adaptation
- Deliverables:
  - polished landing page
  - strong first-impression page
- Completed notes:
  - home route now implements a real landing page instead of an internal scaffold preview
  - landing includes hero, featured books, category grid, how-it-works section, RTL/LTR messaging, and sticky player preview
  - featured content is driven from typed mock data instead of inline placeholders
  - the page now aligns with the dark-first premium direction defined in the brief
- Exit criteria:
  - landing supports discovery and matches premium direction

### Phase 7 - Catalog Page

- Status: `completed`
- Goal:
  - implement browsing UI around catalog mock data
- Scope:
  - filter pills
  - catalog grid
  - access-state badges
  - sort/search placeholders
  - responsive card layout
- Deliverables:
  - functional visual catalog shell
- Completed notes:
  - replaced the catalog placeholder with a real browsing page
  - implemented filter pills, sort label, library-owned section, browse-all section, and responsive card grid
  - access-state presentation is now visible directly inside catalog cards
  - added sticky bottom player continuation bar to match catalog reference direction
- Exit criteria:
  - discovery flow continues cleanly from landing into browsing

### Phase 8 - Book Detail And Access States

- Status: `completed`
- Goal:
  - implement trust-focused detail page with explicit state coverage
- Scope:
  - metadata layout
  - pricing block
  - CTA logic placeholders
  - guest state
  - logged_in_no_purchase state
  - purchased state
  - payment_pending state
  - access_expired/invalid state
- Deliverables:
  - one detail template capable of rendering all required states
- Completed notes:
  - implemented the dynamic book detail route with trust-focused metadata, pricing, reviews, and CTA structure
  - the selected book now renders through a shared detail template instead of a placeholder
  - all 5 access states are explicitly displayed in a dedicated state gallery on the detail route
  - purchased, payment_pending, and access_expired states each have distinct explanatory UI blocks
- Exit criteria:
  - all 5 states are visibly and structurally supported

### Phase 9 - Library And Profile

- Status: `completed`
- Goal:
  - implement user-side ownership and account experience
- Scope:
  - library list
  - progress indicators
  - profile summary
  - account actions
  - logout placeholder flow
- Deliverables:
  - usable mock profile/library experience
- Completed notes:
  - replaced both library and profile placeholders with ownership-focused route implementations
  - added a reusable library-list component and used it across library and profile flows
  - profile now shows account summary, quick actions, and logout placeholder state
  - library now highlights resume listening, ownership summary, and progress visibility
- Exit criteria:
  - purchased-content ownership is clearly represented

### Phase 10 - Player Experience

- Status: `completed`
- Goal:
  - implement the listening UI and its state model
- Scope:
  - full player layout
  - chapter list
  - playback controls
  - loading signed URL state
  - valid playback state
  - silent retry state
  - final failure recovery UI
- Deliverables:
  - full player page with UX states
- Completed notes:
  - replaced the player placeholder with a full listening route implementation
  - added chapter list, playback controls, streaming summary, state cards, and a silent-retry implementation guide
  - player route is now driven from typed player scenarios and explicit signed-URL state modeling
  - loading, valid playback, and retry/failure messaging now have distinct UI treatment
- Exit criteria:
  - signed URL lifecycle is represented cleanly in UI

### Phase 11 - Payment Success Verification

- Status: `completed`
- Goal:
  - implement the pending verification success flow correctly
- Scope:
  - pending verification page
  - poll-like mock behavior
  - confirmed success state
  - handoff to library/player CTA
- Deliverables:
  - payment success UX that does not fake immediate access
- Completed notes:
  - replaced the payment success placeholder with a verification-first route implementation
  - pending and confirmed scenarios now render explicitly on the page
  - CTA handoff to library/player only appears in the confirmed state
  - the page now documents the core rule that access should not be claimed before backend confirmation
- Exit criteria:
  - flow reflects backend-confirmed access model

### Phase 12 - Auth And Route Protection Skeleton

- Status: `completed`
- Goal:
  - wire auth/session structure at scaffold level
- Scope:
  - mock session provider
  - protected route behavior
  - access token expired placeholder handling
  - refresh token expired placeholder handling
  - secure logout structure
- Deliverables:
  - route-protection-ready architecture
- Completed notes:
  - added a mock auth provider with session-state persistence and silent access-token refresh simulation
  - protected route wrapper now guards `/library`, `/player/:id`, and `/profile`
  - login and register routes now act as usable mock auth entry points instead of placeholders
  - shell auth controls can now simulate valid session, access-token expiry, refresh-token expiry, and logout states
- Exit criteria:
  - protected areas respect auth state at UI level

### Phase 13 - Polish And Consistency Pass

- Status: `completed`
- Goal:
  - tighten consistency and remove rough edges
- Scope:
  - spacing consistency
  - interaction polish
  - loading/error copy cleanup
  - responsive audit
  - basic accessibility pass
- Deliverables:
  - coherent MVP-level frontend
- Completed notes:
  - added skip link, focus-visible styles, and active-page accessibility cues in navigation
  - cleaned up copy consistency across protected routes and account actions
  - connected profile logout UI to the auth skeleton
  - completed a final verification pass with clean lint and production build results
- Exit criteria:
  - no major visual or structural inconsistency remains

## Current Progress Tracker

- Current phase: `Completed`
- Overall state: `All planned phases in the current frontend roadmap are implemented and verified at MVP scaffold level`
- Immediate next step:
  - connect real backend APIs, final logo asset, and production copy when ready
- Current blockers:
  - none in the current scaffold roadmap
- Deferred items:
  - final logo asset
  - real API integration
  - final multilingual copy

## Page Notes

### Landing

- Focus on discovery and first impression
- Must feel premium and uncluttered

### Catalog

- Needs search, filtering, sorting, and clear access states

### Book Detail

- Must build trust
- Pricing, reviews, metadata, and CTA clarity are critical

### Library / Player

- Must optimize listening UX
- Access and signed URL handling are core behavior, not edge cases

### Profile

- Must support session/account visibility and secure logout

## Visual References

### Current HTML References

- [landing_page_responsive.html](D:/website/sodai%20tajik/frontend/landing_page_responsive.html)
- [book_catalog_page.html](D:/website/sodai%20tajik/frontend/book_catalog_page.html)
- [book_detail_access_states.html](D:/website/sodai%20tajik/frontend/book_detail_access_states.html)
- [player_page_full.html](D:/website/sodai%20tajik/frontend/player_page_full.html)
- [profile_and_payment_flow.html](D:/website/sodai%20tajik/frontend/profile_and_payment_flow.html)

### Notes On References

- این فایل‌ها reference بصری و رفتاری هستند، نه implementation نهایی
- مشکلات encoding داخل بعضی mockها به‌عنوان ایراد طراحی محصول تلقی نشود
- بخش‌های `player`, `payment_pending`, `access_expired`, و `responsive landing` به‌عنوان reference معتبر نگه داشته شوند

### Reference Coverage Map

- `landing_page_responsive.html`
  - landing visual direction
  - language strip
  - responsive landing structure
- `book_catalog_page.html`
  - catalog layout
  - access badges inside listing
  - sticky bottom player reference
- `book_detail_access_states.html`
  - all access-state behavior on detail UI
  - payment pending state
  - expired/invalid access handling
- `player_page_full.html`
  - full player layout
  - chapter list
  - silent retry flow
  - signed URL lifecycle reference
- `profile_and_payment_flow.html`
  - profile overview
  - library inside profile
  - payment verification progression

## Prompt Log

Use this section to append future prompts exactly as provided or lightly normalized.

### Prompt 001

Brand tone & visual style:

- Premium, minimal, dark-first
- Think Spotify meets a high-end bookstore
- Deep dark backgrounds
- Warm amber/gold accent
- Generous whitespace
- Clean typography
- No clutter
- No decorative noise

Target audience:

- Persian, English, and Russian speakers
- RTL/LTR support is a hard requirement from day one
- Vazirmatn for Persian/Arabic
- Inter for Latin/Cyrillic

Pages needed:

- Landing page
- Book catalog
- Book detail
- Player + Library
- User profile

Access states (per book):

- guest
- logged_in_no_purchase
- purchased
- payment_pending
- access_expired/invalid

Player & Signed URL:

- Never assume audio URL is permanent
- Show proper loading state
- Silently retry fetching a fresh signed URL from backend on `401/403/expired`
- Never expose raw storage errors to the user

Payment success page:

- Do NOT show `Access activated` immediately after Stripe redirect
- Show a `pending_verification` state with spinner/message
- Poll backend until access is confirmed

Auth (custom JWT):

- valid session
- expired access token -> silent refresh
- expired refresh token -> redirect to login
- route protection on `/library`, `/player/:id`, `/profile`
- logout must clear all tokens securely

API resources to design UI around:

- `auth`
- `books`
- `purchase`
- `library`
- `player/access`

The 3 product pillars:

- Discovery
- Trust
- Listening experience

### Prompt 002

Design a modern, minimal audiobook platform website (Spotify-like aesthetic).

Style:

- Dark mode
- Deep navy/charcoal backgrounds (`#0F0F14`, `#1A1A24`)
- Accent color: warm amber/gold (`#F5A623`) for CTAs and highlights
- Clean sans-serif typography (`Inter` or `Plus Jakarta Sans`)
- Generous whitespace
- Subtle card shadows
- Smooth hover effects

Landing Page Sections:

1. Navbar
2. Hero
3. Featured Books
4. Categories
5. How It Works
6. Sticky Audio Player Bar

### Prompt 003

Clarifications:

- Encoding issue belongs to saved HTML files, not the design direction itself
- When saving raw HTML widgets, ensure `<meta charset="UTF-8">` is present at the top of `head`
- In Next.js, handle `dir` on `html` based on locale
- Build a `dir context` / locale-aware direction layer from the start
- Tailwind `rtl:` support is acceptable for implementation
- Landing page, player page, and responsive rules are being added as visual references
- Silent retry logic in the latest player mock is the intended frontend behavior
- Responsive layout can use `repeat(auto-fit, minmax(200px, 1fr))`

### Prompt 004

Implementation additions to keep in the main document:

- Add explicit `Implementation Notes for Next.js`
- Keep all clarified product and frontend behavior in the design brief
- Use the document as the single source of truth for later implementation

## Decisions

- `Inter` is currently preferred for Latin/Cyrillic
- `Vazirmatn` is fixed for Persian/Arabic
- The visual direction is dark-first, premium, minimal
- `dir` must be set on `html` based on locale
- A locale/direction context is required from day one
- The latest player silent-retry flow is approved as implementation reference
- `repeat(auto-fit, minmax(200px, 1fr))` is an approved responsive pattern
- HTML reference encoding issues should not be treated as product design flaws
- `DESIGN_BRIEF.md` is the single source of truth for design and implementation direction until superseded
- `Next.js App Router` is the approved routing architecture
- `Tailwind CSS` is the approved styling system
- Default locale is `English`
- Initial brand name is `sodai tajik`
- Initial implementation should use mock data

## Open Questions / Conflicts

- Final type scale is not defined yet
- Component density rules are not defined yet
- Final copy tone per language is not defined yet
- Review/testimonial strategy is not defined yet
- Exact responsive breakpoints outside auto-fit grids are not fully specified yet
- Route-level IA for landing/catalog/detail/library/profile can still be refined

## Next Inputs To Collect

- Detailed copy per page in Persian / English / Russian
- Final section ordering for each page
- Component behavior details
- Accessibility requirements
- Empty / error / loading state preferences
- Search and filter UX specifics for catalog
- Review and trust content strategy

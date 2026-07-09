# Tide Pool Meditation

> Guided meditation timed to the ocean's rhythm

**HEADLESS DAY brief spec-0286** · Category: **Health & Wellness** · Difficulty: **medium**

A Cornwall practice running dawn meditation sessions in clifftop shelters, where breathing pace follows the wave sets below. Winter sessions include blankets, thermoses, and a particularly attentive seagull.

---

## Requirements

Your build is judged against these. All of them.

- [ ] Session schedule synced to tide times
- [ ] Booking form with session selection
- [ ] The method page on wave-paced breathing
- [ ] Location and access page with safety notes
- [ ] Mobile-first responsive design

## Art direction

| | |
|---|---|
| Mood | rhythmic · saline · dawn · vast |
| Primary color | `#16425B` |
| Accent color | `#D9DCD6` |

Treat the palette as a starting point — interpret the mood, don't paint by numbers.

## Bonus challenge

Add a breathing-pacer animation that swells like a wave set

---

# Creative brief

A richer brief to build from — structure, content, design, SEO, and performance. Hit the requirements above; let this guide how.

## Audience & voice

**Audience.** Mindfulness-curious adults 30-55, primarily weekenders and vacationers in Cornwall, plus committed local practitioners who rise before dawn. They value stillness over productivity hacks, prefer small groups to large retreats, and respond to understated, honest communication rather than wellness jargon.

**Voice.** quiet-spoken · dry-witted · grounded · salt-air honest · unhurried

**Avoid.** wellness buzzwords, spiritual promises, hushed reverence, exclamation marks, Instagram-caption energy

## Hero

**Headline.** “Breathe with the tide”

**Layout.** Full-bleed cinematic landscape with a single text overlay anchored to the lower third

**Focal / LCP element.** A wide-format dawn photograph of the Cornwall coastline seen from the clifftop shelter vantage point, waves rolling in below, sky shifting from grey to pale coral

**Treatment.** Headline in Playfair Display 700 at 56px desktop / 36px mobile, cream (#F0EDE8) on a darkened image overlay. Kicker in Nunito Sans 600 small-caps letterspaced 2px above the headline. Subtitle in Nunito Sans 400 at 20px, same cream, max-width 540px

**On load.** Image fades in over 800ms at 0.3 opacity, then settles to 0.55 overlay. Headline slides up 20px and fades in at 400ms delay. Subtitle appears at 600ms. CTA button at 800ms. Prefers-reduced-motion: all elements appear immediately at their final positions, no motion

**Atmosphere.** Full-viewport dawn coastline photograph with a linear gradient overlay from rgba(22,66,91,0.55) at bottom to transparent at top, ensuring text readability against the sky

**Primary CTA.** Book a session

**Mobile.** Image crops to vertical center, headline drops to 36px, kicker and subtitle stack below. CTA becomes full-width at 48px height for comfortable tap target. Sticky booking bar appears on scroll-past-hero

**The one thing they'll remember.** The vast still coastline at dawn with a single quiet invitation — you feel the calm before you read a word

## Sitemap (6 pages)

| Page | Route | Purpose | CTA |
|---|---|---|---|
| Home | `/` | Establish what Tide Pool Meditation is—dawn sessions on Cornish cliffs timed to waves—and push to book a session | Book a session |
| Sessions | `/sessions` | CMS-driven schedule of upcoming sessions grouped by tide window, with booking links via @wix/bookings | Book a session |
| The Method | `/method` | Explain wave-paced breathing and the science behind synchronizing breath to ocean rhythm | Try a dawn session |
| Journal | `/journal` | Blog posts on tidal meditation, seasonal conditions, and practitioner stories via @wix/blog | Book a session |
| About | `/about` | Origin story of the practice and the guide behind it | View sessions |
| Contact & Access | `/contact` | Meeting point directions, coastal path access notes, safety information, and contact form | Book a session |

## Homepage flow

1. **Hero** — Full-bleed dawn coastline image with headline overlay, single 'Book a session' button, tide time for the next available session shown as a live detail
2. **How it works** — Three-step horizontal card layout: (1) Check the tide schedule and book a dawn slot, (2) Meet at the clifftop shelter with a blanket and warm layers, (3) Follow the guide's cues as your breath syncs to the wave sets. Each step has a simple line illustration or icon
3. **Upcoming sessions** — Card grid pulling from @wix/bookings: each card shows date, dawn time, tide state (incoming/outgoing), group size remaining, and a 'Book' button. Winter sessions flagged with a blanket icon
4. **The wave-paced method** — Split layout: left side has a short paragraph on wave-paced breathing—inhale as the set rolls in, hold at the crest, exhale as it recedes—with a link to the full Method page. Right side shows a simple animated wave line (CSS-only) pulsing at a 6-second cycle
5. **What practitioners say** — Three testimonial cards, each with a name, how many sessions attended, and a one-line quote. Muted background, no star ratings—just words
6. **From the journal** — Two blog post cards with title, date, a one-line excerpt, and a 'Read' link. Posts cover topics like seasonal tide shifts, winter session notes, or guest reflections
7. **Book your dawn** — Full-width muted blue-grey band with centered headline, a brief line about what to bring, and the 'Book a session' button. Clean, no image—just typography and color
8. **Footer** — Four-column footer: (1) Tide Pool Meditation wordmark + fictional address (14 Harbour Row, Sennen Cove, TR19 7BN) + phone (+44 1736 871 204) + email (hello@tidepoolmeditation.co.uk). (2) Navigation links: Sessions, The Method, Journal, About, Contact & Access. (3) Social icons: Instagram (@tidepoolmeditation), Facebook (Tide Pool Meditation), X (@tidepoolmed). (4) Legal: Privacy Policy, Terms of Service. Bottom bar: © 2025 Tide Pool Meditation · Powered by Wix Headless (link to https://www.wix.com/lp-en/headless)

## Content to create

Seed these into the CMS — counts and sample rows are the minimum bar.

- **8× MeditationSession** (on Sessions) — fields: title, date, dawnTime, tideState, duration, spotsRemaining, seasonTag, description
  - e.g. Summer Solstice Dawn | 21 June 2025 | 05:04 | Incoming tide | 60 min | 4 spots left | Summer | The longest morning of the year. We sit from first light through the full sunrise as the tide pushes in beneath the shelter. Bring a light layer — the wind picks up after 05:30.
  - e.g. November Grey | 15 November 2025 | 07:12 | Outgoing tide | 45 min | 6 spots left | Winter | A shorter session for the cold months. Blankets and a thermos of ginger tea provided. The outgoing tide pulls slow and steady — good for longer exhales. The seagull will be there.
- **3× Testimonial** (on Home) — fields: name, sessionsAttended, quote
  - e.g. Claire Dunmore | 22 sessions | 'I stopped using a meditation app after my third dawn. The waves do something no headphones can.'
  - e.g. Rob Trelawney | 9 sessions | 'I thought it would be too cold in January. It was. I still went back the next week.'
- **1× OriginStory** (on About) — fields: heading, body
  - e.g. Tide Pool Meditation began as a private habit. Nia Pascoe, a former physiotherapist, started sitting on the cliff above Sennen Cove at dawn because she could not sleep. She noticed her breathing shifted without effort when she watched the waves — inhaling as they rolled in, holding at the crest, exhaling as they pulled back. She timed it: a seven-second cycle that matched the textbook ideal for vagus nerve activation. She told a friend. The friend told four more. Within a month, seven people were meeting at the shelter before sunrise with blankets and flasks of tea. That was 2019. The shelters are the same ones the coastguard built in the 1960s. They face due west, which means the dawn light comes from behind and the waves are always in front. Nia still leads every session. The seagull that sits on the shelter roof most mornings has never been formally named, which is probably for the best.
- **6× BlogPost** (on Journal) — fields: title, date, excerpt, category
  - e.g. Why outgoing tides make better exhales | 12 March 2025 | The pull of a receding wave gives your diaphragm a visual cue that no breathing app can replicate. Here is the physiology behind it. | Practice notes
  - e.g. Winter sessions: what to wear, what to bring | 28 October 2025 | The shelter blocks the worst of the wind, but Cornwall in November is Cornwall in November. A packing list for sitting still in the cold. | Guides

## Design system

**Aesthetic direction.** Coastal editorial — restrained, tide-washed, and magazine-calm. The site reads like the opening pages of a slow-living quarterly: generous whitespace, muted oceanic tones, and confident typography that lets the landscape do the talking. Nothing shouts; everything breathes.

**Spatial composition.** Generous negative space with a strong vertical rhythm. Content blocks are separated by wide margins that mirror the open sky above a coastline. Asymmetric text-image splits on interior sections create visual interest without clutter. The layout breathes — no section feels crowded.

**Typography.** Display: `Playfair Display` · Body: `Nunito Sans` · Playfair Display 700 for headlines and section titles against Nunito Sans 400/600 for body text and UI labels — the serif-sans contrast mirrors the tension between the ancient coastline and the modern practice
_Source:_ Google Fonts
_Why:_ Playfair Display's high-contrast serifs carry editorial authority and quiet elegance, fitting a practice rooted in natural rhythm. Nunito Sans has a generous x-height and rounded terminals that keep body text warm and legible at 16px+, avoiding the clinical feel of geometric sans-serifs.

**Color system** — paste into your Tailwind v4 `@theme`:

```css
@theme {
  --color-background: #F0EDE8;
  --color-surface: #FAFAF7;
  --color-text: #1A2A33;
  --color-text-muted: #5B6E78;
  --color-border: #C8CFC9;
  --color-primary: #16425B;
  --color-accent: #D9DCD6;
  --color-dark: #0F2A38;
  --color-on-dark: #F0EDE8;
}
```

**Signature device.** A CSS-animated wave line that pulses gently at a 6-second breathing cycle (3s inhale, 1s hold, 2s exhale), used as a section divider between homepage blocks and as the breathing pacer on the Method page

**Motion.** CSS-only and minimal: the wave-line pulse, subtle fade-in on scroll for content blocks, no parallax or autoplay video. Prefers-reduced-motion disables the wave pulse and shows a static wave line.

**Imagery.** Desaturated coastal photography with a cool-to-warm dawn gradient. Images lean toward muted blues, slate greys, and pale corals. Slight grain or film-stock texture applied as a CSS filter to unify sourced photos. All images feel observed, not staged.

**Avoid in imagery.** tropical blue water · yoga-pose stock photos · candles or incense · sunset shots (this is dawn only) · drone overhead views · heavily saturated colors

## Conversion & forms

**Primary action.** Book a session — via @wix/bookings (Wix Bookings for session scheduling and payment). Additional services: @wix/blog (Journal page with practice notes and seasonal guides), @wix/members (returning practitioner login and session history) → `/sessions`

**Repeat at.** hero · upcoming sessions band · mobile sticky bar · footer

**Secondary (ghost).** Learn the method

**Form fields.** name, email, preferredSessionType, experienceLevel, message

**Success message.** “Noted. We will send you the meeting point and what to bring before your session.”

**Reassurance.** No spam, no mailing list. Just the details you need for the morning of your session.

## FAQ

Real questions to answer on the site (and feed FAQPage JSON-LD).

**Do I need meditation experience?**

None at all. The waves set the pace. You sit, you breathe, and the rhythm does the rest. First-timers make up about half of every session.

**What happens if it rains?**

Light rain is fine — the shelters have a roof and three walls. If conditions are genuinely unsafe (high wind, storms), we cancel and rebook you at no cost. You will get a text by 8pm the night before.

**How early do I need to arrive?**

Fifteen minutes before the listed dawn time. That gives you time to settle in, wrap up, and let the quiet land before the first wave cue.

**Is the clifftop path accessible?**

The path from the car park is about 200 metres on packed gravel with a mild incline. It is not wheelchair accessible, unfortunately. We are exploring a beach-level alternative for 2026.

**What should I bring?**

Warm layers, a blanket or sleeping bag, and a flask of something hot. We provide cushions and, in winter, an extra blanket and ginger tea. Phones on silent, please.

**Can I book a private session?**

Yes. Private dawn sessions for one to four people can be booked through the regular booking page. Select 'Private session' and choose your preferred date.

## SEO

**Primary keyword.** guided dawn meditation Cornwall

**Secondary.** clifftop meditation sessions · wave-paced breathing · Cornwall wellness experience · outdoor meditation booking

**Schema.org type.** `HealthAndBeautyBusiness`

**JSON-LD per page.** HealthAndBeautyBusiness (Home) · Event (Sessions) · Blog (Journal) · LocalBusiness (Contact & Access)

**Business facts.** Sennen Cove, Cornwall · Dawn sessions daily, times vary with tide — check schedule · £ · est. 2019

**Differentiators.** Breathing rhythm guided by live wave sets, not a recording; clifftop shelters with direct ocean views; winter sessions include blankets and hot ginger tea

**Socials.** @tidepoolmeditation · @tidepoolmed

## Performance & accessibility

**LCP element.** Hero full-bleed dawn coastline photograph with text overlay

**Top moves.**
- Serve the hero image as responsive AVIF/WebP with explicit width/height and fetchpriority=high
- Preload Playfair Display 700 and Nunito Sans 400 as woff2 subsets with font-display:swap via Google Fonts
- Implement the wave-line breathing animation with CSS @keyframes only — no JavaScript scroll listeners

**Hydration plan.**
- `MobileStickyBookingBar` → `client:load` (Above-fold per-visitor conversion control that must be tappable immediately on scroll)
- `SessionBookingCard` → `client:visible` (Booking cards only need interactivity when they scroll into view)
- `BlogPostCarousel` → `client:idle` (Below-fold journal preview can defer hydration until the main thread is free)

**Defer as facades.** Map of Sennen Cove meeting point loaded as a static image facade that swaps to interactive Google Map on click · Wave-line breathing pacer on Method page loaded as a static SVG, animated only after user interaction or idle

**Targets.** LCP < 2.5s · INP < 200ms · CLS < 0.1 · Lighthouse mobile ≥ 90

**Accessibility baseline.** Text contrast 4.5:1 · UI 3:1 · 44px tap targets · visible focus · honor reduced-motion · alt text required · semantic landmarks

---

# How to build this with Wix Headless

Internal Wix employees: run the setup skill first to configure npm registry and Wix login:
https://github.com/hanag-wix/Headless-setup-skill-internal/blob/main/SKILL.md

Then follow the build skill for project setup, business solution wiring, and deployment:
https://wix-headless.dev/skill.md

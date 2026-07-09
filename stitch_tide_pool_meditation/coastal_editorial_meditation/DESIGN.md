---
name: Coastal Editorial Meditation
colors:
  surface: '#f9f9fb'
  surface-dim: '#dadadc'
  surface-bright: '#f9f9fb'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#f3f3f6'
  surface-container: '#eeeef0'
  surface-container-high: '#e8e8ea'
  surface-container-highest: '#e2e2e4'
  on-surface: '#1a1c1e'
  on-surface-variant: '#42474d'
  inverse-surface: '#2f3132'
  inverse-on-surface: '#f1f0f3'
  outline: '#72787d'
  outline-variant: '#c2c7cd'
  surface-tint: '#3b637d'
  primary: '#002b41'
  on-primary: '#ffffff'
  primary-container: '#16425b'
  on-primary-container: '#86aecb'
  inverse-primary: '#a3cbea'
  secondary: '#5c5f5b'
  on-secondary: '#ffffff'
  secondary-container: '#e0e3dd'
  on-secondary-container: '#626561'
  tertiary: '#3c2300'
  on-tertiary: '#ffffff'
  tertiary-container: '#57380a'
  on-tertiary-container: '#cfa26b'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#c8e6ff'
  primary-fixed-dim: '#a3cbea'
  on-primary-fixed: '#001e2e'
  on-primary-fixed-variant: '#214b64'
  secondary-fixed: '#e0e3dd'
  secondary-fixed-dim: '#c4c7c2'
  on-secondary-fixed: '#191d19'
  on-secondary-fixed-variant: '#444843'
  tertiary-fixed: '#ffddb7'
  tertiary-fixed-dim: '#eebe85'
  on-tertiary-fixed: '#2a1700'
  on-tertiary-fixed-variant: '#604012'
  background: '#f9f9fb'
  on-background: '#1a1c1e'
  surface-variant: '#e2e2e4'
typography:
  display:
    fontFamily: Playfair Display
    fontSize: 64px
    fontWeight: '700'
    lineHeight: '1.1'
    letterSpacing: -0.02em
  headline-lg:
    fontFamily: Playfair Display
    fontSize: 48px
    fontWeight: '700'
    lineHeight: '1.2'
  headline-lg-mobile:
    fontFamily: Playfair Display
    fontSize: 32px
    fontWeight: '700'
    lineHeight: '1.2'
  headline-md:
    fontFamily: Playfair Display
    fontSize: 32px
    fontWeight: '700'
    lineHeight: '1.3'
  headline-sm:
    fontFamily: Playfair Display
    fontSize: 24px
    fontWeight: '700'
    lineHeight: '1.4'
  body-lg:
    fontFamily: Nunito Sans
    fontSize: 20px
    fontWeight: '400'
    lineHeight: '1.6'
  body-md:
    fontFamily: Nunito Sans
    fontSize: 16px
    fontWeight: '400'
    lineHeight: '1.6'
  label-md:
    fontFamily: Nunito Sans
    fontSize: 14px
    fontWeight: '600'
    lineHeight: '1.2'
    letterSpacing: 0.05em
  caption:
    fontFamily: Nunito Sans
    fontSize: 12px
    fontWeight: '400'
    lineHeight: '1.4'
rounded:
  sm: 0.125rem
  DEFAULT: 0.25rem
  md: 0.375rem
  lg: 0.5rem
  xl: 0.75rem
  full: 9999px
spacing:
  unit: 8px
  container-max: 1280px
  gutter: 24px
  margin-desktop: 64px
  margin-mobile: 20px
  section-gap: 120px
---

## Brand & Style

The brand personality is rooted in the rugged yet serene clifftops of Cornwall. It evokes the feeling of a slow morning by the Atlantic—crisp, intentional, and deeply restorative. The target audience seeks a premium, quiet escape from digital noise, valuing the "magazine-calm" aesthetic of high-end travel and wellness publications.

The design style is a blend of **Minimalism** and **Modern Editorial**. It prioritizes high-quality typography and generous whitespace (breathing room) to mimic the expansive horizon of the coast. Visuals are "tide-washed," utilizing muted, organic textures and a restrained palette to ensure the user’s cognitive load is minimized from the first interaction.

## Colors
The palette is inspired by the Cornwall coastline: deep Atlantic blues, sea-foam greens, and sun-bleached pebbles. 

- **Primary (#16425B):** A deep, oceanic blue used for key actions and brand presence.
- **Accent (#D9DCD6):** A soft, sage-tinted neutral for secondary elements and subtle highlights.
- **Background & Surface:** Use `#F0EDE8` (warm sand) for the main page body and `#FAFAF7` (off-white) for cards and lifted surfaces to create a gentle "layered paper" effect.
- **Text:** The hierarchy is established using `#1A2A33` for maximum legibility and `#5B6E78` for secondary information, mimicking the weathered tones of coastal slate.

## Typography
The typographic system relies on the contrast between the authoritative, literary feel of **Playfair Display** and the clean, approachable nature of **Nunito Sans**.

- **Headlines:** Use Playfair Display for all headings. The "Display" size is reserved for Hero sections with tight letter-spacing to give it a masthead appearance.
- **Body:** Use Nunito Sans for all long-form text. A slightly increased line height (1.6) is essential to maintain the "editorial" feel and ensure readability.
- **Labels:** Small caps or uppercase with tracking (letter-spacing) should be used for overlines and metadata (e.g., "TIDE TIMES" or "SESSION CATEGORY") to provide clear structural anchors without adding visual weight.

## Layout & Spacing
The layout follows a **Fixed Grid** model on desktop to mimic the structured columns of a luxury magazine. 

- **Grid:** 12-column layout with a 1280px max-width.
- **Rhythm:** Use a baseline unit of 8px. Sections should be separated by generous gaps (120px+) to ensure the "generous whitespace" requirement is met.
- **Margins:** Desktop uses wide 64px margins to frame the content, while mobile scales down to 20px for maximum screen utility.
- **Asymmetry:** Occasionally break the grid with images that bleed to the edge of the screen while keeping text strictly aligned to the grid columns to create a dynamic, editorial feel.

## Elevation & Depth
This design system avoids heavy shadows. Depth is communicated through **Tonal Layers** and **Low-Contrast Outlines**.

- **Surfaces:** Use the `#FAFAF7` surface color against the `#F0EDE8` background to create a subtle lift.
- **Borders:** A 1px solid border in `#C8CFC9` defines containers. It should feel "drawn" rather than "projected."
- **Focus:** Instead of shadows, use subtle color shifts or the Primary color for borders to indicate interactivity.
- **Overlays:** For Hero sections, use a semi-transparent mist effect (white with 20% opacity) or a subtle gradient over images to ensure the Playfair Display headlines remain legible.

## Shapes
The shape language is **Soft (Level 1)**. 

Elements use a 0.25rem (4px) base radius. This provides a hint of organic softness—reminiscent of stone-carved edges or heavy paper—without becoming overly "bubbly" or tech-focused. Interactive elements like buttons and input fields should remain consistent with this soft radius, while the "wave-line" pacer (the breathing divider) introduces the only true fluid curves in the system.

## Components

- **Hero Sections:** Center-aligned or left-aligned typography overlaid on high-resolution coastal photography. Text should be framed by significant negative space.
- **How It Works (Horizontal Cards):** Use a 3-column layout where each card features a small numeric label in the Primary color, followed by a Headline-sm and Body-md text. No borders; use spacing to define segments.
- **Booking Cards:** These require a surface background (`#FAFAF7`) and a 1px border (`#C8CFC9`). Include a dedicated "Tide Status" tag using the Accent color background.
- **Testimonial Cards:** Use the Accent color (`#D9DCD6`) as a full-bleed background for the card. Use Playfair Display (italic if possible) for the quote and Nunito Sans for the attribution.
- **Journal Cards:** Vertical orientation. Featured image on top with a 4px radius, followed by a Label-md for the category and Headline-sm for the title.
- **CTA Bands:** Full-width sections using the Dark color (`#0F2A38`) and On-Dark text (`#F0EDE8`). This creates a strong visual anchor at the end of pages.
- **Wave-Line Pacer:** A custom SVG divider featuring a low-amplitude, continuous sine wave. Use this to separate major sections or as a focal point for breathing exercises, animating the stroke-dashoffset to simulate a rhythmic breath.
- **Buttons:** Primary buttons use a solid `#16425B` fill with `#F0EDE8` text. Secondary buttons use a 1px border of the Primary color with no fill.
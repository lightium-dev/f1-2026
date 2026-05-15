---
name: Apex Performance UI
colors:
  surface: '#200e0c'
  surface-dim: '#200e0c'
  surface-bright: '#4b3330'
  surface-container-lowest: '#1a0907'
  surface-container-low: '#2a1713'
  surface-container: '#2e1a17'
  surface-container-high: '#3a2521'
  surface-container-highest: '#462f2b'
  on-surface: '#ffdad4'
  on-surface-variant: '#e9bcb5'
  inverse-surface: '#ffdad4'
  inverse-on-surface: '#412b27'
  outline: '#af8781'
  outline-variant: '#5e3f3a'
  surface-tint: '#ffb4a8'
  primary: '#ffb4a8'
  on-primary: '#680200'
  primary-container: '#e10600'
  on-primary-container: '#fff2f0'
  inverse-primary: '#c00500'
  secondary: '#c8c6c5'
  on-secondary: '#303030'
  secondary-container: '#474746'
  on-secondary-container: '#b7b5b4'
  tertiary: '#b4c5ff'
  on-tertiary: '#002a77'
  tertiary-container: '#0163ff'
  on-tertiary-container: '#f4f4ff'
  error: '#ffb4ab'
  on-error: '#690005'
  error-container: '#93000a'
  on-error-container: '#ffdad6'
  primary-fixed: '#ffdad4'
  primary-fixed-dim: '#ffb4a8'
  on-primary-fixed: '#410100'
  on-primary-fixed-variant: '#930300'
  secondary-fixed: '#e5e2e1'
  secondary-fixed-dim: '#c8c6c5'
  on-secondary-fixed: '#1b1b1c'
  on-secondary-fixed-variant: '#474746'
  tertiary-fixed: '#dbe1ff'
  tertiary-fixed-dim: '#b4c5ff'
  on-tertiary-fixed: '#00174a'
  on-tertiary-fixed-variant: '#003ea7'
  background: '#200e0c'
  on-background: '#ffdad4'
  surface-variant: '#462f2b'
typography:
  display-lg:
    fontFamily: Anybody
    fontSize: 48px
    fontWeight: '800'
    lineHeight: '1.1'
    letterSpacing: -0.02em
  headline-lg:
    fontFamily: Anybody
    fontSize: 32px
    fontWeight: '700'
    lineHeight: '1.2'
  headline-md:
    fontFamily: Anybody
    fontSize: 24px
    fontWeight: '700'
    lineHeight: '1.2'
  body-lg:
    fontFamily: Inter
    fontSize: 18px
    fontWeight: '400'
    lineHeight: '1.6'
  body-md:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: '400'
    lineHeight: '1.5'
  data-lg:
    fontFamily: JetBrains Mono
    fontSize: 20px
    fontWeight: '600'
    lineHeight: '1.0'
    letterSpacing: -0.01em
  data-md:
    fontFamily: JetBrains Mono
    fontSize: 14px
    fontWeight: '500'
    lineHeight: '1.0'
  label-caps:
    fontFamily: Inter
    fontSize: 12px
    fontWeight: '700'
    lineHeight: '1.0'
    letterSpacing: 0.1em
spacing:
  unit: 4px
  gutter: 16px
  margin-mobile: 16px
  margin-desktop: 48px
  container-max: 1440px
---

## Brand & Style

The design system is engineered to evoke the atmosphere of an F1 garage—technical, high-stakes, and elite. It targets a professional audience that demands real-time precision and a deep level of data density. The aesthetic is defined as **Technical Brutalism**: a high-contrast, dark-mode environment where every pixel serves a functional purpose.

The emotional response should be one of "Velocity and Control." The interface avoids soft, consumer-friendly curves in favor of industrial sharp corners and aggressive typography. Subtle carbon fiber textures and red neon accents provide a sense of depth and premium engineering, ensuring the UI feels like a high-performance tool rather than a casual entertainment app.

## Colors

The palette is anchored in a "True Dark" philosophy to maximize contrast and reduce eye strain during high-speed data consumption. 

- **Primary Racing Red (#E10600):** Used exclusively for critical actions, active states, and telemetry highlights.
- **Deep Black (#0A0A0A):** The foundation level, providing a bottomless depth that allows data to pop.
- **Technical Greys:** Secondary (#1F1F1F) and tertiary layers provide structural separation without breaking the dark immersion.
- **Glow Accents:** A neon red glow is applied to high-priority active elements (like the current lap or live status) to simulate the luminous displays of a steering wheel.

## Typography

Typography in this design system is split between "Impact" and "Precision."

- **Impact (Anybody):** Used for headlines and large display stats. It is always italicized to suggest forward motion and speed. The heavy weight creates a dominant hierarchy.
- **Precision (JetBrains Mono):** Used for all technical telemetry, lap times, and coordinate data. The monospaced nature ensures that fluctuating numbers do not "jump" horizontally, maintaining visual stability during live updates.
- **Readability (Inter):** Used for long-form news, driver bios, and descriptions to ensure maximum legibility against the dark background.

## Layout & Spacing

This design system utilizes a **4px baseline grid** for rigid alignment, reflecting the engineering tolerances of a formula car.

- **Grid:** A 12-column fluid grid on desktop, scaling down to 4 columns on mobile.
- **Gutters:** Tight 16px gutters are used to maximize data density, allowing more technical information to be visible on a single screen.
- **Visual Rhythm:** Spacing is used to group data clusters. Modules are separated by larger gaps, while internal data points within a "telemetry card" use tight, 4px or 8px increments.

## Elevation & Depth

Depth is not conveyed through traditional shadows, but through **Tonal Stacking** and **Light Borders**.

- **Level 0 (#0A0A0A):** The canvas.
- **Level 1 (#141414):** Primary cards and containers.
- **Level 2 (#1F1F1F):** Insets, headers within cards, or hover states.
- **Visual Separation:** Instead of shadows, use 1px solid borders in #1F1F1F. For "active" or "live" elements, the border switches to a 1px Racing Red with a 4px outer glow (`box-shadow: 0 0 4px #E10600`).
- **Texture:** A subtle, low-opacity carbon fiber pattern (diagonal 45-degree mesh) is applied to Level 1 surfaces to add tactile richness.

## Shapes

The shape language is strictly **Sharp (0px)**. 

Every button, card, and input field must have 90-degree corners to reinforce the technical, industrial aesthetic. To soften this slightly without using border-radii, 45-degree "clipped corners" (dog-eared) can be used on primary action buttons or decorative elements to mimic the aerodynamic facets of a car's chassis.

## Components

- **Buttons:** High-contrast blocks. Primary buttons are solid Racing Red with white text. Secondary buttons are ghost-style with white borders. All button interactions use a "flash" state—instantaneous color inversion with no transition ease, simulating electrical speed.
- **Telemetry Cards:** Level 1 background with a 1px top-border accent in Racing Red. Data is displayed using JetBrains Mono in a grid format.
- **Live Indicators:** A pulsing red dot paired with a glow effect on the border of the container indicates real-time data flow.
- **Inputs:** Dark backgrounds (#0A0A0A) with a bottom-only 2px border that turns Red when focused. Monospaced text is used for numeric inputs.
- **Chips/Status:** Small, rectangular tags with no rounding. Use a semi-transparent red fill for "Live" or "Fastest Lap" and a dark grey fill for "Finished" or "Pit."
- **Progress/Sector Bars:** Thin, flat bars. Used for sector times (Purple/Green/Yellow) with sharp transitions between segments.
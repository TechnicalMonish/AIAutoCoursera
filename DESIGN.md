---
name: Auto Coursera v6.9
description: A creator-issued course passport built from jet-age coupons and carbon-copy controls.
colors:
  carrier-navy: "#0d1b3d"
  carrier-navy-deep: "#071127"
  ticket-red: "#d7262d"
  ticket-red-deep: "#a91820"
  red-on-dark: "#ff767a"
  coupon-stock: "#f4f2ec"
  coupon-paper: "#fffefa"
  coupon-muted: "#e8e5dc"
  carbon-burgundy: "#593146"
  carbon-paper: "#f3e8ec"
  ink: "#111a2d"
  ink-muted: "#475064"
  validation-green: "#1f6f50"
  focus-amber: "#f7bd24"
typography:
  display:
    fontFamily: "Barlow Condensed, Arial Narrow, sans-serif"
    fontSize: "30px"
    fontWeight: 900
    lineHeight: 0.86
    letterSpacing: "-0.025em"
  headline:
    fontFamily: "Barlow Condensed, Arial Narrow, sans-serif"
    fontSize: "22px"
    fontWeight: 900
    lineHeight: 0.95
    letterSpacing: "0.035em"
  body:
    fontFamily: "Barlow Condensed, Arial Narrow, sans-serif"
    fontSize: "14px"
    fontWeight: 500
    lineHeight: 1.3
    letterSpacing: "normal"
  label:
    fontFamily: "Barlow Condensed, Arial Narrow, sans-serif"
    fontSize: "11px"
    fontWeight: 700
    lineHeight: 1.3
    letterSpacing: "0.1em"
  data:
    fontFamily: "ui-monospace, SFMono-Regular, Consolas, monospace"
    fontSize: "12px"
    fontWeight: 700
    lineHeight: 1.35
    letterSpacing: "0.08em"
rounded:
  square: "0px"
  ticket-notch: "12px"
  switch: "26px"
  circle: "50%"
spacing:
  xxs: "2px"
  xs: "5px"
  sm: "7px"
  md: "9px"
  lg: "12px"
components:
  coupon:
    backgroundColor: "{colors.coupon-paper}"
    textColor: "{colors.carrier-navy}"
    rounded: "{rounded.square}"
    padding: "{spacing.lg}"
  button-primary:
    backgroundColor: "{colors.ticket-red}"
    textColor: "#ffffff"
    rounded: "{rounded.square}"
    padding: "10px 13px"
    height: "45px"
  button-secondary:
    backgroundColor: "{colors.carrier-navy}"
    textColor: "#ffffff"
    rounded: "{rounded.square}"
    padding: "10px 13px"
    height: "45px"
  input-carbon:
    backgroundColor: "{colors.coupon-paper}"
    textColor: "{colors.carrier-navy}"
    rounded: "{rounded.square}"
    padding: "8px 36px 8px 10px"
    height: "40px"
  validation-stamp:
    backgroundColor: "{colors.validation-green}"
    textColor: "#ffffff"
    typography: "{typography.label}"
    rounded: "{rounded.square}"
    padding: "2px 7px"
---

# Design System: Auto Coursera v6.9

## Overview

**Creative North Star: "The Course Passport"**

Auto Coursera uses the official clarity and tactile rhythm of a jet-age ticket wallet. The interface feels issued rather than assembled: every action is a coupon, every saved state is a validation stamp, and every configuration field belongs to a carbon-copy stub. Technical Monish appears as the issuer across the system, while literal product language keeps the visual metaphor from obscuring the task.

The system is energetic without using generic AI styling. Flat carrier colors, crisp stock, condensed lettering, ruled fields, perforations, and short mechanical motion replace gradients, glow, glass, and soft productivity cards.

**Key Characteristics:**
- Crisp coupon stock framed by carrier navy.
- Condensed official lettering with strict uppercase labels.
- Jet red for primary action and carbon burgundy for saved data.
- Sharp clipped corners, side notches, hairline rules, and perforation.
- Fixed-position state updates that stamp in without moving surrounding content.

## Colors

The palette combines official carrier colors with light coupon stock and one material-specific carbon-copy ink.

### Primary
- **Carrier Navy:** The wallet frame, secondary action, rules, and strongest text.
- **Ticket Red:** Primary action, wordmark accent, and route marker.
- **Coupon Paper:** The main operating surface for actions and copy.

### Secondary
- **Carbon Burgundy:** Credentials, saved data, and carbon-copy field borders only.
- **Validation Green:** Confirmed auto-mode and successful states.
- **Focus Amber:** Keyboard focus rings and high-attention accessibility state.

### Neutral
- **Coupon Stock:** Slightly quieter header and toggle surfaces.
- **Muted Ink:** Descriptions, helper text, and non-primary metadata.
- **Deep Navy:** Footer and hover depth, never a glowing background accent.

**The Material Color Rule.** Carbon burgundy belongs to data and credentials; it never becomes a generic decorative accent.

**The Flat Ink Rule.** Colors render as flat ink or patterned stock. Do not introduce blended gradients or chromatic glow.

## Typography

**Display Font:** Barlow Condensed with Arial Narrow fallback
**Body Font:** Barlow Condensed with Arial Narrow fallback
**Label/Mono Font:** The platform monospace stack for keys and issuer codes only

**Character:** Compressed, official, and fast to scan. Weight and letter spacing create hierarchy; a second decorative display face is unnecessary.

### Hierarchy
- **Display** (900, 30px, 0.86): Product wordmark only.
- **Headline** (900, 22px, 0.95): Coupon titles and major section identity.
- **Body** (500, 14px, 1.3): Descriptions and operational guidance, capped near 52 characters.
- **Label** (700–900, 11–14px, 0.06–0.13em, uppercase): Coupon metadata, buttons, field labels, and state stamps.
- **Data** (700, 12px, 1.35): API-key data and creator codes.

**The Official Voice Rule.** Use uppercase condensed labels for controls and metadata; preserve sentence case for explanatory copy so the wallet stays readable.

## Layout

The popup is a fixed 390px wallet with a 320px compact fallback. A three-column issuer header leads into one vertical coupon stack separated by 9px gaps. Each coupon uses 12px internal padding, a ruled title row, a compact content stack, and an issuer row anchored at the bottom. The 350px breakpoint collapses issuer metadata and the key/save control into single-column arrangements.

Information density is deliberate: actions appear before configuration, and every status row keeps a fixed footprint so live updates do not shift neighboring controls.

## Elevation & Depth

Depth is structural and neutral. The navy wallet frames light paper; soft downward shadows lift coupons without simulating glow or embossed chrome.

### Shadow Vocabulary
- **Wallet Lift** (`0 10px 28px rgba(5, 14, 34, 0.24)`): Used only beneath the issuer header.
- **Coupon Lift** (`0 7px 18px rgba(4, 13, 32, 0.19)`): Separates each paper coupon from the navy wallet.
- **Control Press** (`0 5px 12px rgba(5, 14, 34, 0.24)`): Gives action coupons a short mechanical press response.

**The Neutral Shadow Rule.** Every shadow derives from navy-black. Red, burgundy, and green never emit blurred light.

## Shapes

Most geometry is square and ruled. Action buttons use clipped ticket corners instead of radii. Coupons use semicircular side notches at their perforation line. Circular geometry is reserved for the brand seal, switch thumb, and accessibility-sized state controls. Hairline and dashed rules divide fields; thick colored side tabs are not part of the system.

## Components

### Action Coupons
- **Shape:** Full-width, sharp, and clipped at two opposing corners.
- **Primary:** Ticket red with white uppercase text.
- **Secondary:** Carrier navy with white uppercase text.
- **Hover / Focus:** Neutral shadow lift, one-pixel upward movement, and a 3px focus-amber outline.
- **Active:** Two-pixel downward press with reduced shadow.

### Coupon Containers
- **Corner Style:** Square paper with side notches.
- **Background:** Coupon paper for actions; carbon paper for credentials.
- **Border:** 2px deep navy or carbon burgundy.
- **Internal Padding:** 12px.

### Inputs and Selects
- **Style:** Square 1.5px carbon-burgundy border on nearly white paper.
- **Focus:** 3px focus-amber outline with 3px offset.
- **Data:** API keys use the monospace stack; model names remain in the condensed body face.
- **Status:** A reserved 12px helper row prevents layout movement during save, success, and error messages.

### Validation Controls
- **Style:** A dashed ruled strip with diagonal stock texture, a native-size toggle, and a compact stamp.
- **State:** Confirmed states turn validation green and use one short stamp-impact animation.

### Issuer Header and Footer
- **Style:** The header combines a circular seal, compressed wordmark, v6.9 block, and Technical Monish issuer identity. The footer repeats the issuer as the final signature rather than adding unrelated navigation.

## Do's and Don'ts

### Do:
- **Do** preserve literal action labels such as “Skip eligible content” and “Solve the open quiz.”
- **Do** use ticket rules, clipped corners, and issuer rows to organize dense controls.
- **Do** keep Technical Monish visible as the issuer without replacing functional headings.
- **Do** use SVG icons with the same square stroke language.
- **Do** keep all functional text at 11px or larger and body copy at 12px or larger.

### Don't:
- **Don't** soften the system into rounded cards, pills, or glass panels.
- **Don't** use purple-blue-cyan gradients, neon glow, or generic AI imagery.
- **Don't** use carbon burgundy outside credentials, saved data, and stamp-like states.
- **Don't** replace SVG icons with emoji or text glyphs.
- **Don't** rename product functions with decorative travel jargon.

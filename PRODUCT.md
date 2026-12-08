# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

Chrome Extension Manifest V3 using static HTML, CSS, and JavaScript. The extension popup is implemented in `popup.html` and `popup.js`; Coursera automation runs through content and interceptor scripts.

## Users

Coursera learners using Chrome who want a compact control panel for progressing through course materials and requesting AI-assisted quiz answers while a course page is open.

## Product Purpose

Auto Coursera puts course-progression controls, quiz-solving controls, model selection, and Amazon Bedrock API-key setup into one extension popup. Success means the user can understand the current state, trigger either task quickly, and recover from configuration errors without leaving the popup.

## Positioning

The product combines Coursera page automation and user-selected Amazon Bedrock quiz assistance inside a single browser-extension workflow rather than requiring separate scripts, sites, or copied prompts.

## Operating Context

The popup is opened briefly over an active Coursera course or quiz page. Users may be moving quickly between lessons and quizzes, so primary actions, saved-key status, auto-quiz state, and selected model must remain immediately legible in the constrained extension viewport.

## Capabilities and Constraints

- Chrome Extension Manifest V3.
- The popup must preserve course progression, manual quiz solving, auto-quiz mode, Bedrock model selection, API-key visibility, API-key validation, and saved settings.
- Amazon Bedrock calls use the `us-east-1` Converse endpoint.
- Model selection is restricted to AWS-owned Amazon Nova models: Nova Premier, Nova Pro, and Nova 2 Lite.
- The UI must remain usable within a narrow extension popup and must not depend on a remote frontend framework.
- The current release version requested by the owner is `6.9`.
- Existing Coursera automation behavior is outside the visual redesign scope.

## Brand Commitments

- Product name: Auto Coursera.
- Technical Monish is the sole visible creator identity and replaces the previous visible creator credit.
- The popup must feel cool, funky, stylish, and recognizably Gen Z rather than corporate or generic.
- Avoid generic AI styling: no purple-blue-cyan gradients, dark neon-glow interfaces, or glowing circuit/brain imagery.

## Evidence on Hand

- Existing popup structure and behavior in `popup.html` and `popup.js`.
- Existing extension icons under `images/`.
- Existing banner artwork in `banner.png`.
- No testimonials, usage metrics, or other commercial proof should be invented.

## Product Principles

- Make the two primary automation actions obvious at a glance.
- Keep configuration understandable without flattening the product’s personality.
- Express Technical Monish’s authorship confidently without repeating the name until it becomes visual noise.
- Preserve fast operation and clear status feedback within the popup’s small viewport.
- Use visual energy to support hierarchy, not compete with controls.

## Accessibility & Inclusion

Maintain keyboard access, visible focus states, readable text contrast, descriptive control labels, and reduced-motion behavior for users who request it.

# demo_landing - Styling Guidelines

##  дизайн-система и руководство по стилям для лендинга
написать код для веб лэндинга используя css html js одностраничный лэндинг для desktop версии и адаптив для мобильных версий.  HTML-структура (строго семантичная):
- <header> с логотипом, меню навигации и CTA-кнопкой
- <main> с последовательными секциями: hero, features/benefits, about, testimonials/social proof, pricing/offer, CTA
- <footer> с контактами, ссылками и копирайтом
- Используй семантические теги: <section>, <article>, <nav>, <aside> где логично
- Минимальное использование div — только когда семантика не подходит


## Styling Guidelines
# STYLING GUIDELINES DOCUMENT: demo_landing

This document outlines the visual design specifications, styling principles, and component guidelines for the demo_landing project. It ensures consistency across desktop and mobile versions, adhering to established design standards derived from Figma mockups and project requirements.

## 1. Design System Foundation

### 1.1 Color Palette

Colors are defined using CSS Custom Properties for easy management and theming.

| Role | Name (Variable) | Hex Value | Usage Notes |
| :--- | :--- | :--- | :--- |
| Primary | --color-primary | [Insert Figma Primary Color] | Main branding color. Used for primary CTAs, active links, primary headers. |
| Secondary | --color-secondary | [Insert Figma Secondary Color] | Accent color for secondary elements, subtle highlights, background variation. |
| Accent/CTA | --color-accent | [Insert Figma Accent Color] | High-contrast color for important actions (e.g., CTA button background). |
| Neutral Dark | --color-text-dark | #111111 | Primary body text, main headings (ensure > 4.5:1 contrast). |
| Neutral Medium | --color-text-medium | #555555 | Secondary text, labels, footer links. |
| Neutral Light | --color-text-light | #FFFFFF | Text color used on dark/primary backgrounds. |
| Background Primary | --color-bg-primary | #F9F9F9 | Main page background. |
| Background Secondary | --color-bg-secondary | #EFEFEF | Section backgrounds (e.g., features block). |
| Border/Separator | --color-border | #DDDDDD | Light dividers and input borders. |

### 1.2 Typography System

The base font size is set to 16px, with all scalable units based on relative units (rem) to respect user accessibility settings.

**Base Font:** [Specify Font Family from Figma, e.g., Roboto, Inter]

| Element | Scale (H1-H6) | Desktop Size (px) | Mobile Size (px) | Weight | Line Height (em) |
| :--- | :--- | :--- | :--- | :--- | :--- |
| Body Text | N/A | 16px | 15px | 400 | 1.5 |
| Small Text | N/A | 14px | 13px | 400 | 1.4 |
| H1 (Hero) | H1 | 48px - 60px | 32px - 38px | 700 | 1.1 |
| H2 (Section Titles) | H2 | 36px | 28px | 700 | 1.2 |
| H3 | H3 | 28px | 24px | 600 | 1.3 |
| H4 | H4 | 22px | 20px | 600 | 1.3 |
| H5 | H5 | 18px | 17px | 500 | 1.4 |
| H6 | H6 | 16px | 16px | 500 | 1.5 |

**Implementation:**
*   Use `rem` for font sizes and vertical spacing.
*   `h1` must be used once per page (usually in the Hero section).
*   Headings must clearly reflect the document outline structure.

### 1.3 Spacing and Layout

A unified scale based on `1rem` (16px) is used for vertical rhythm and padding/margins.

| Scale Unit | Value (rem) | Use Case |
| :--- | :--- | :--- |
| S1 | 0.5rem | Small gaps, internal padding. |
| S2 | 1rem | Standard padding, vertical rhythm between paragraphs/items. |
| S3 | 2rem | Section internal padding, larger element gaps. |
| S4 | 4rem | Major section padding (top/bottom). |
| S5 | 8rem | Very large vertical gaps, major container separation. |

**Container Layout:**
All primary content sections (`<section>`) will be constrained within a centered container for readability.
```css
.container {
    max-width: 1200px;
    margin: 0 auto;
    padding-left: 1rem; /* Mobile padding baseline */
    padding-right: 1rem; /* Mobile padding baseline */
}

/* Desktop adjustments for container padding */
@media (min-width: 1024px) {
    .container {
        padding-left: 2rem;
        padding-right: 2rem;
    }
}
```

## 2. UI/UX Principles and Component Styling

### 2.1 Responsive Strategy (Mobile-First)

The primary focus is on mobile experience (320px+). Desktop and tablet layouts are achieved via progressive enhancement using media queries.

*   **Mobile (Base Styles):** Single-column layouts, generous vertical spacing, large touch targets (min 44x44px for interactive elements). Hamburger menu implementation for navigation.
*   **Tablet (min-width: 768px):** Transition to two-column layouts where appropriate (e.g., features), simplified navigation if the hamburger is removed.
*   **Desktop (min-width: 1024px):** Full multi-column layouts using Flexbox/Grid, expanded navigation bar.

### 2.2 Layout Techniques

*   **Flexbox:** Used for alignment within components (e.g., navigation bar, card layouts).
*   **CSS Grid:** Used for major section layouts where complex alignment or true 2D structure is required (e.g., pricing table, feature grids).
*   **No `float` or `table` layout allowed.**

### 2.3 Interactive Elements

#### Buttons (CTA)

Buttons must use `:hover`, `:focus`, and `:active` states. Transitions must be smooth (0.3s ease).

*   **Primary CTA (High Contrast):** Background: `var(--color-accent)`. Text: `var(--color-text-light)`.
    *   `:hover`: Slightly darker shade of accent color or subtle scale transform.
    *   `:focus`: Standard focus ring (2px solid `var(--color-primary)`).
*   **Secondary Buttons (Links):** Transparent background, `var(--color-primary)` text color.

#### Links (Text)

*   Default state: Underlined or color-coded using `var(--color-primary)`.
*   `:hover`: Text color shifts to `var(--color-text-dark)` and/or a subtle `transform: translateY(-1px)` if appropriate for context.
*   **Accessibility:** Ensure links are clearly distinguishable from body text, especially when not using underline by default (though underlining on hover is recommended).

### 2.4 Imagery and Media

All images must be responsive:
```css
img, video {
    max-width: 100%;
    height: auto;
    display: block; /* Prevents extra space below inline images */
}
```
Use the `<picture>` element where necessary for performance optimization, delivering appropriately sized assets for mobile vs. desktop views.

### 2.5 Section-Specific Styling Notes

1.  **Header/Navigation:**
    *   Must implement the **Hamburger Menu** behavior for mobile via JavaScript toggling the visibility of the main navigation links (`<nav>`).
    *   CTA button must remain visible alongside the logo on mobile.
2.  **Hero Section:**
    *   Typography must be immediately impactful (H1, contrasting text color against background).
    *   Layout should prioritize the main headline and CTA on mobile.
3.  **Features/Benefits:**
    *   Use Grid/Flexbox to display items in 1 column (mobile) switching to 2 or 3 columns (desktop).
    *   Icons/Illustrations must be clear and scale well.
4.  **Testimonials/Social Proof:**
    *   Must utilize the JavaScript-driven **carousel/slider** functionality for presentation on all viewports, preventing excessive vertical scrolling.
5.  **Pricing/Offer:**
    *   If multiple tiers exist, use a comparison layout (Grid or Flexbox).
    *   The primary recommended plan must be visually emphasized using `var(--color-primary)` or a distinct background shade.

### 2.6 Accessibility (A11Y) Standards

*   **Contrast:** All text/background color combinations must meet WCAG 2.1 AA compliance (minimum 4.5:1 contrast ratio). Tools will be used to verify the palette colors defined in 1.1.
*   **Focus States:** Explicit and visible `:focus` styles are mandatory for all interactive elements (buttons, links, form inputs).
*   **Semantic HTML:** The structure defined in the requirements (Header, Main, Section, Footer) is the backbone of accessibility and should be styled appropriately (e.g., section backgrounds defining visual separation).

### 2.7 Performance Considerations

*   **Variables:** All styling relies on CSS Custom Properties to reduce file size and improve maintainability.
*   **Animations:** Keep CSS transitions minimal (0.3s) and avoid expensive properties (e.g., box-shadow, transforms) in large loops or overuse. Only use planned, controlled animations (e.g., hover, scroll-triggered effects).
*   **No Inline Styles:** All styling must be managed via class names in external or embedded CSS.

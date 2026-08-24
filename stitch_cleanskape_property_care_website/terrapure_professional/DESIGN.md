---
name: TerraPure Professional
colors:
  surface: '#f8f9fa'
  surface-dim: '#d9dadb'
  surface-bright: '#f8f9fa'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#f3f4f5'
  surface-container: '#edeeef'
  surface-container-high: '#e7e8e9'
  surface-container-highest: '#e1e3e4'
  on-surface: '#191c1d'
  on-surface-variant: '#42493e'
  inverse-surface: '#2e3132'
  inverse-on-surface: '#f0f1f2'
  outline: '#72796e'
  outline-variant: '#c2c9bb'
  surface-tint: '#3b6934'
  primary: '#154212'
  on-primary: '#ffffff'
  primary-container: '#2d5a27'
  on-primary-container: '#9dd090'
  inverse-primary: '#a1d494'
  secondary: '#1c648e'
  on-secondary: '#ffffff'
  secondary-container: '#90cdfd'
  on-secondary-container: '#025881'
  tertiary: '#4f321d'
  on-tertiary: '#ffffff'
  tertiary-container: '#694932'
  on-tertiary-container: '#e6ba9d'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#bcf0ae'
  primary-fixed-dim: '#a1d494'
  on-primary-fixed: '#002201'
  on-primary-fixed-variant: '#23501e'
  secondary-fixed: '#cae6ff'
  secondary-fixed-dim: '#90cdfd'
  on-secondary-fixed: '#001e30'
  on-secondary-fixed-variant: '#004b70'
  tertiary-fixed: '#ffdcc6'
  tertiary-fixed-dim: '#eabda0'
  on-tertiary-fixed: '#2d1604'
  on-tertiary-fixed-variant: '#5f402a'
  background: '#f8f9fa'
  on-background: '#191c1d'
  surface-variant: '#e1e3e4'
typography:
  display-lg:
    fontFamily: Plus Jakarta Sans
    fontSize: 48px
    fontWeight: '700'
    lineHeight: 56px
    letterSpacing: -0.02em
  headline-lg:
    fontFamily: Plus Jakarta Sans
    fontSize: 32px
    fontWeight: '600'
    lineHeight: 40px
  headline-md:
    fontFamily: Plus Jakarta Sans
    fontSize: 24px
    fontWeight: '600'
    lineHeight: 32px
  body-lg:
    fontFamily: Work Sans
    fontSize: 18px
    fontWeight: '400'
    lineHeight: 28px
  body-md:
    fontFamily: Work Sans
    fontSize: 16px
    fontWeight: '400'
    lineHeight: 24px
  label-md:
    fontFamily: Work Sans
    fontSize: 14px
    fontWeight: '600'
    lineHeight: 20px
    letterSpacing: 0.05em
rounded:
  sm: 0.25rem
  DEFAULT: 0.5rem
  md: 0.75rem
  lg: 1rem
  xl: 1.5rem
  full: 9999px
spacing:
  base: 8px
  xs: 4px
  sm: 12px
  md: 24px
  lg: 48px
  xl: 80px
  gutter: 24px
  margin-mobile: 16px
  margin-desktop: 64px
---

## Brand & Style

The design system is rooted in the "Clean and Earth" philosophy, bridging the gap between rugged landscaping and pristine interior maintenance. It targets property owners and managers who value both aesthetic curb appeal and hygienic living environments. 

The visual style is a blend of **Corporate Modern** and **Tactile Minimalism**. It utilizes heavy whitespace to evoke a sense of "clean air" and organized space, while employing soft shadows and organic curves to reference the natural world. The goal is to evoke a feeling of being refreshed—like the air after rain or a freshly mown lawn. The interface should feel reliable and high-end, establishing immediate trust through precise alignment and premium imagery.

## Colors

The palette is a sophisticated intersection of two environments:
- **Primary (Forest Green):** A deep, earthy green derived from lush East African landscapes, used for primary actions and brand authority.
- **Secondary (Sky/Water Blue):** A crisp, light blue that represents the clarity of water and professional cleaning services. Use this for supportive elements and secondary CTAs.
- **Tertiary (Rich Soil):** A warm brown used sparingly for subtle borders, iconography, or text on light backgrounds to ground the design.
- **Base:** A brilliant white (#FFFFFF) background is mandatory to maintain the "clean" narrative, with a very light gray (#F8F9FA) used for section staggering.

## Typography

The typography strategy balances character with utility. 
- **Headlines:** Uses **Plus Jakarta Sans**. Its slightly rounded, modern geometric terminals feel friendly yet professional. High-level displays use tighter letter-spacing to feel more editorial and impactful.
- **Body & UI:** Uses **Work Sans**. This font is chosen for its exceptional legibility and professional, grounded structure. It remains neutral, allowing the brand colors and photography to take center stage.
- **Mobile Scaling:** For mobile devices, `display-lg` should scale down to 32px and `headline-lg` to 24px to ensure content remains readable without excessive scrolling.

## Layout & Spacing

The system uses a **Fluid Grid** model based on an 8px base unit. 
- **Desktop:** 12-column grid with a maximum content width of 1280px. Gutters are fixed at 24px to allow for "breathable" transitions between service cards.
- **Tablet:** 8-column grid with 20px gutters.
- **Mobile:** 4-column grid with 16px margins. 

The vertical rhythm should be generous. Use `xl` (80px) spacing between major sections to reinforce the feeling of "open space." Grouped elements (like a photo and its caption) should use `sm` (12px) to signify a tight relationship.

## Elevation & Depth

This design system avoids harsh shadows. Instead, it uses **Ambient Tonal Depth**. 
- **Surface Level 0:** Pure white background for the primary canvas.
- **Surface Level 1 (Cards):** Uses a very soft, diffused shadow (Blur: 20px, Y: 4px, Opacity: 4% Black) combined with a 1px stroke in the Tertiary color at 10% opacity. 
- **Surface Level 2 (Floating/Interactive):** Used for navigation bars and active buttons. The shadow increases in spread (Blur: 30px, Y: 8px, Opacity: 8% Black) to suggest the element is "hovering" closer to the user.
- **Backdrop Blurs:** Use a 12px Gaussian blur on navigation backgrounds to allow colors from the hero imagery to bleed through subtly.

## Shapes

The shape language is consistently **Rounded**. The 0.5rem (8px) base radius is applied to input fields and standard buttons. For larger components like "Service Cards" or "Hero Containers," use `rounded-xl` (24px) to create a softer, more organic silhouette that mimics nature.

Interactive icons should be housed in circular containers to contrast against the structured grid of the cards.

## Components

- **Buttons:** Primary buttons use the Forest Green background with white text. They should have a subtle 2px bottom "border-shadow" of a darker green to feel tactile. Secondary buttons use the Water Blue with a ghost-style outline.
- **Photography Cards:** These are the centerpiece. They must feature high-resolution imagery with a `rounded-xl` corner. Text should be placed on a white sub-container that partially overlaps the image to create depth.
- **Service Chips:** Use light tints of the primary colors (e.g., 10% Sky Blue) with darker text for categorization (e.g., "Deep Clean", "Lawn Care").
- **Input Fields:** Use a subtle "Rich Soil" (#6F4E37) 1px border at 20% opacity. On focus, the border transitions to Sky Blue with a soft outer glow.
- **Lists:** Use custom iconography for bullets—ideally a small leaf or water droplet icon—rather than standard dots to reinforce the brand's industry.
- **Progress Bars:** For service booking, use a gradient transitioning from Sky Blue to Forest Green to visually represent the transition from "cleaning" to "landscaping."
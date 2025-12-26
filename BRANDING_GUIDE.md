# MCP Brand Guidelines (AI-Executable Specification)

> **Purpose**
> This document defines the MCP brand system in a format suitable for:
>
> * Automated project refactoring
> * Design-token generation
> * UI system enforcement
> * New project scaffolding

All rules below are **authoritative** and must override local styling unless explicitly opted out.

---

## 0. Global Enforcement Rules

* **DO NOT invent new colors, fonts, radii, or shadows**
* **DO NOT rename tokens**
* **DO NOT alter font weights, sizes, or line heights**
* **Dark mode and Light mode must both be supported**
* Prefer **tokens over raw values** in all implementations

---

## 1. Typography System

### 1.1 Font Families

```txt
Heading Font: Space Grotesk
Body Font: IBM Plex Sans
```

Both fonts must be loaded from **Google Fonts**.

---

### 1.2 Type Scale (Immutable)

| Token   | Font          | Size | Line Height | Weight   | Usage           |
| ------- | ------------- | ---- | ----------- | -------- | --------------- |
| H1      | Space Grotesk | 48px | 125%        | Bold     | Page titles     |
| H2      | Space Grotesk | 36px | 130%        | SemiBold | Section headers |
| H3      | Space Grotesk | 28px | 135%        | Medium   | Subsections     |
| H4      | IBM Plex Sans | 16px | 150%        | Medium   | Card titles     |
| Body    | IBM Plex Sans | 16px | 150%        | Regular  | Default text    |
| Body-sm | IBM Plex Sans | 14px | 140%        | Regular  | Secondary text  |
| Caption | IBM Plex Sans | 12px | 135%        | Regular  | Metadata        |

---

### 1.3 AI Update Rules

When updating an existing project:

* Replace any non-conforming fonts
* Normalize headings to this scale
* Remove custom line-height overrides

---

## 2. Color System

### 2.1 Brand Core Colors (Immutable)

```yaml
slateInk: "#121217"
coolMint: "#2AB5A5"
signalBlue: "#3B82F6"
```

---

## 3. Extended Palette — Light Mode

```yaml
background:
  canvas: "#F5F6FA"
  white: "#FFFFFF"

text:
  primary: "#121217"
  secondary: "#5F6475"

border:
  soft: "#E6E8F0"
  subtle: "#EEF0F6"

status:
  success: "#2AB5A5"
  warning: "#F59E0B"
  error: "#EF4444"
  info: "#0A9CA9"

accent:
  steel: "#4D777F"
```

---

## 4. Extended Palette — Dark Mode

```yaml
background:
  base: "#0E0F14"
  surface: "#1B1B20"

text:
  primary: "#E9E9F0"
  muted: "#B4B4CC"

border:
  panel: "#312626"

status:
  success: "#2AB5A5"
  warning: "#F59E0B"
  error: "#EF4444"
  info: "#0A9CA9"

accent:
  steel: "#4D777F"
```

---

## 5. Gradients (Tokenized)

### 5.1 Surface Depth

```css
linear-gradient(180deg, #FFFFFF 0%, #F5F6FA 100%)
```

**Usage:** Cards, modals, panels

---

### 5.2 Secondary Action

```css
linear-gradient(135deg, #3B82F6 0%, #2AB5A5 100%)
```

**Usage:** Secondary CTAs, hero accents (sparingly)

---

### 5.3 Radial Focus Glow

```css
radial-gradient(circle, #5F5FFF 0%, #FF5E6C 100%)
```

**Opacity constraints:**

* Light mode: 10%–30%
* Dark mode: 40%–80%

---

## 6. Borders & Radius

### 6.1 Global Radius

```txt
Default Radius: 4px
Pill Radius: 999px
Circle: 50%
```

---

### 6.2 Border States

| State    | Width | Color                  | Usage              |
| -------- | ----- | ---------------------- | ------------------ |
| Default  | 1px   | Border Soft            | Cards, inputs      |
| Subtle   | 1px   | Border Subtle          | Dividers           |
| Focus    | 2px   | #5F5FFF                | Active inputs      |
| Accent   | 1px   | #2AB5A5                | Highlighted panels |
| Disabled | 1px   | Mode-specific disabled | Inactive UI        |

---

## 7. Shadows & Elevation

### 7.1 Light Mode

```txt
Low:    0px 1px 3px rgba(240,100,49,0.08)
Medium: 0px 4px 12px rgba(240,100,49,0.11)
High:   0px 8px 28px rgba(240,100,49,0.14)
Focus:  0px 0px 28px rgba(173,62,44,0.30)
```

---

### 7.2 Dark Mode

```txt
Low:    0px 1px 3px rgba(0,0,0,0.07)
Medium: 0px 4px 12px rgba(0,0,0,0.10)
High:   0px 8px 28px rgba(0,0,0,0.15)
Focus:  0px 0px 28px rgba(217,91,60,0.16)
```

---

## 8. Buttons (Behavioral Rules)

### Types

* Primary
* Secondary
* Outlined

### States (All Required)

```txt
default → hover → focus → disabled
```

### Rules

* Focus must show **2px focus ring**
* Disabled buttons must remove shadows
* No color deviation per mode

---

## 9. Badges & Tags

```txt
Radius: 999px
Padding: 6px vertical / 12px horizontal
```

### Types

* Primary
* Secondary
* Success
* Warning
* Error
* Info

### AI Rules

* Use badges only for **status or counters**
* Never for primary navigation

---

## 10. Icon System

### 10.1 Icon Pack

```txt
Material Symbols (Outlined only)
https://fonts.google.com/icons
```

### 10.2 Filled Icons — Allowed Only For

* Active navigation state
* Primary toggle “on”
* High-confidence success confirmation (rare)

---

### 10.3 Icon Sizes

| Render | Optical | Usage          |
| ------ | ------- | -------------- |
| 12px   | 16px    | Dense metadata |
| 16px   | 16px    | Inline text    |
| 20px   | 20px    | Buttons        |
| 24px   | 24px    | Navigation     |
| 32px   | 32px    | Empty states   |
| 48px+  | 48px    | Marketing      |

---

## 11. AI Migration Checklist

When applied to an **existing project**, the AI agent must:

1. Replace all fonts
2. Normalize headings
3. Introduce color tokens
4. Enforce radius = 4px
5. Remove ad-hoc shadows
6. Add dark mode parity
7. Normalize button states
8. Replace icons with Material Symbols

---

## 12. New Project Bootstrap Rules

For **new projects**, generate:

* `tokens/colors.(json|ts)`
* `tokens/typography.(json|ts)`
* `tokens/shadows.(json|ts)`
* `tokens/radius.(json|ts)`
* `ThemeProvider` with light/dark modes
* Base Button, Card, Badge, Input components

---



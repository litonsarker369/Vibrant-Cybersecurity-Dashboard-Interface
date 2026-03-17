# CyberShield Dashboard - Component Style Guide

## Overview
This style guide provides the design system for the CyberShield cybersecurity dashboard. It covers typography, color palette, iconography, and reusable UI components.

---

## 1. Color Palette

### Primary Colors
| Token | Hex | Usage |
|-------|-----|-------|
| `--bg-primary` | `#0a0e17` | Main background |
| `--bg-secondary` | `#111827` | Sidebar, cards |
| `--bg-card` | `#1a2234` | Card backgrounds |
| `--bg-card-hover` | `#232d42` | Hover states |

### Text Colors
| Token | Hex | Usage |
|-------|-----|-------|
| `--text-primary` | `#f1f5f9` | Headings, primary text |
| `--text-secondary` | `#94a3b8` | Body text, labels |
| `--text-muted` | `#64748b` | Captions, hints |

### Accent Colors
| Token | Hex | Usage |
|-------|-----|-------|
| `--accent-cyan` | `#06b6d4` | Primary accent, links |
| `--accent-purple` | `#a855f7` | Secondary accent |
| `--accent-pink` | `#ec4899` | Highlights |
| `--accent-orange` | `#f97316` | Warnings |
| `--accent-green` | `#22c55e` | Success, safe |
| `--accent-yellow` | `#eab308` | Caution |
| `--accent-red` | `#ef4444` | Danger, critical |

### Effects
| Token | Value | Usage |
|-------|-------|-------|
| `--glow-cyan` | `rgba(6, 182, 212, 0.3)` | Box shadows |
| `--glow-purple` | `rgba(168, 85, 247, 0.3)` | Box shadows |
| `--border-color` | `#2d3a4f` | Borders |

---

## 2. Typography

### Font Families
- **Primary**: DM Sans (Google Fonts)
  - Headings, body text
  - Weights: 300, 400, 500, 700
  
- **Monospace**: JetBrains Mono (Google Fonts)
  - Data values, code, timestamps
  - Weight: 400, 500

### Type Scale
| Element | Size | Weight | Line Height |
|---------|------|--------|-------------|
| H1 | 28px | 700 | 1.2 |
| H2 | 24px | 700 | 1.25 |
| H3 | 18px | 600 | 1.3 |
| Body | 14px | 400 | 1.5 |
| Caption | 12px | 400 | 1.4 |
| Data | 20-32px | 700 | 1.1 |

---

## 3. Spacing System

Base unit: 4px

| Token | Value | Usage |
|-------|-------|-------|
| `--space-xs` | 4px | Tight spacing |
| `--space-sm` | 8px | Icon gaps |
| `--space-md` | 16px | Component padding |
| `--space-lg` | 24px | Card padding |
| `--space-xl` | 32px | Section gaps |

---

## 4. Border Radius

| Token | Value | Usage |
|-------|-------|-------|
| `--radius-sm` | 6px | Buttons, inputs |
| `--radius-md` | 10px | Cards |
| `--radius-lg` | 12px | Large cards |
| `--radius-xl` | 16px | Panels |

---

## 5. Component Specifications

### Navigation Item
- Height: 48px
- Padding: 14px 16px
- Border-radius: 12px
- Active: Gradient background with border
- Hover: Background color change

### Posture Cards
- Padding: 24px
- Border-radius: 16px
- Top accent bar: 4px height
- Hover: translateY(-4px), shadow increase
- Cursor: pointer

### Threat Items
- Padding: 14px
- Border-radius: 10px
- Icon size: 40px
- Hover: translateX(4px)

### Buttons
- Primary: Gradient (cyan → purple), box-shadow
- Secondary: Border only, transparent bg
- Height: 44px (default), 48px (large)
- Border-radius: 10px

### Tooltips
- Background: var(--bg-secondary)
- Border: 1px solid var(--border-color)
- Border-radius: 10px
- Padding: 12px 16px
- Max-width: 220px

---

## 6. Animations

| Property | Duration | Easing |
|----------|----------|--------|
| Hover transitions | 200ms | ease |
| Card hover | 300ms | ease |
| Tooltip fade | 200ms | ease |
| Drilldown overlay | 300ms | ease |
| Toast slide | 300ms | ease |

### Keyframes
- `pulse`: For threat nodes (2s infinite)
- `slideIn`: For toast notifications

---

## 7. Responsive Breakpoints

| Breakpoint | Width | Adjustments |
|------------|-------|-------------|
| Desktop | 1200px+ | Full layout |
| Tablet | 768-1199px | 2-column grid |
| Mobile | <768px | Single column, hidden sidebar |

---

## 8. Accessibility Guidelines

### Color Contrast
- Text Primary: #f1f5f9 on #0a0e17 = 16.3:1 ✓
- Text Secondary: #94a3b8 on #0a0e17 = 7.2:1 ✓
- Interactive elements have visible focus states

### Interaction Cursors
- Clickable cards: cursor: pointer
- Tooltips: pointer-events: none (non-interactive)
- All data points have explanatory tooltips

### Keyboard Navigation
- All interactive elements focusable
- Drilldown closes on Escape key
- Tab order follows visual flow

---

## 9. Data Visualization

### Bar Charts
- Max height: 100% of container
- Border-radius: 6px top
- Hover: brightness(1.2), scaleY(1.02)

### Heatmap
- Cell aspect-ratio: 1:1
- 6 threat levels (0-5)
- Hover: scale(1.1), z-index increase

### Network Diagram
- Node sizes: 44px (standard), 60px (core)
- Connection lines: 2px, gradient
- Threat nodes: pulsing animation

---

## 10. Iconography

Using inline SVG icons for:
- Navigation menu items
- Status indicators
- Action buttons

Emoji used for:
- Threat type indicators (malware 🦠, phishing 🎣, etc.)
- Network node types (☁️ 🖥️ 💻 ⚠️)

---

## 11. Dark Theme Default

This design uses a dark theme as the primary:
- Reduces eye strain for security analysts
- Makes colored data visualizations pop
- Consistent with industry security tools
- All colors tested for WCAG AA compliance

---

*Last Updated: March 2026*
*Version: 1.0*

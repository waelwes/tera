# TERA Design System & Dashboard Documentation

This document outlines the visual identity, layout architecture, and UI components used in the TERA Warehouse Management System.

---

## 1. Core Color Palette

| Category | Color Code | Variable Name | Usage |
| :--- | :--- | :--- | :--- |
| **Primary (Brand)** | `#FF751F` | `--primary` | Main actions, branding, active states. |
| **Primary Hover** | `#E66210` | `--primary-hover` | Button hover states. |
| **Sidebar BG** | `#111827` | `--sidebar-bg` | Deep navy background for the sidebar. |
| **Main Background** | `#F3F4F6` | `--bg-color` | Light grey background for the workspace. |
| **Text (Main)** | `#111827` | `--text-main` | Headings and primary content. |
| **Text (Muted)** | `#6B7280` | `--text-muted` | Secondary text, descriptions, labels. |
| **Success** | `#10B981` | `--success` | "In Stock" badges, positive indicators. |
| **Warning** | `#F59E0B` | `--warning` | "Low Stock", "Pending" states. |
| **Danger** | `#EF4444` | `--danger` | "Out of Stock", "Inspecting" states. |

---

## 2. Typography

- **Primary Font**: [Inter](https://fonts.google.com/specimen/Inter) (Google Fonts)
- **Base Size**: `16px`
- **Heading 1**: `32px` / `Font-Weight: 800`
- **Body Text**: `14px` - `16px`
- **Utility Tags**: `12px` / `Font-Weight: 600` (Monospace for SKUs)

---

## 3. Layout Architecture

The dashboard uses a **Flexbox-driven Single Page Application (SPA)** layout:

- **Sidebar (`aside.sidebar`)**: 
    - Width: `260px`
    - Position: Fixed to left
    - Role: Primary navigation and brand identity.
- **Header (`header.top-header`)**:
    - Height: `70px`
    - Role: Search, global actions, and user profile management.
- **Main Content (`main.main-content`)**:
    - Scrollable area containing dynamic "Views".
    - `content-wrapper` uses a standard `2rem` padding for breathability.

---

## 4. UI Components

### Cards
- **Style**: White background, `8px` border radius, subtle grey border.
- **Shadow**: Light elevation (`0 4px 6px -1px rgba(0,0,0,0.05)`).

### Status Badges
- **Design**: Pill-shaped with light background and dark text.
- **Logic**: Automatically calculated based on inventory quantities (Low Stock threshold = 15).

### Tables
- **Standard**: Clean, borderless rows with `1px` bottom borders.
- **Interactivity**: Highlight on hover for better scannability.

---

## 5. View Management (Navigation)

The system avoids full page reloads for better performance. It uses the `showView(viewId)` JavaScript function to:
1. Hide all `.view` containers.
2. Activate the container matching the `viewId`.
3. Update the URL hash (e.g., `#inventory`).
4. Re-calculate active states in the sidebar.

---

---

## 7. Interactivity & Motion

To make the dashboard feel "alive" and premium, we use subtle micro-interactions:

### Hover Effects
- **Navigation Links**: Transitions from grey to white with a `3px` primary orange left border.
- **Action Buttons**: Increase in shadow depth and a slight shift in background color (`0.2s` ease).
- **Data Rows**: Subtle background change (`rgba(0,0,0,0.02)`) to help users track their cursor across wide tables.
- **Cards**: "Lift" effect using `transform: translateY(-5px)` to signify clickability.

### Transitions
- **Smooth Switching**: All color and shadow changes use a `0.2s ease` transition to prevent jarring flickers.
- **View Fading**: Views use an `active` class system that can be expanded with CSS opacities for a "fade-in" effect.

### Special Animations
- **Logo Marquee**: Uses a `scrollMarquee` keyframe animation for an infinite, seamless loop of partner logos.
- **Notifications**: The alert badge features a high-contrast background to draw immediate attention to critical stock levels.

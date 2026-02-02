# Design System & Research Findings

Based on the analysis of top subscription apps (Rocket Money, Bobby, Monarch) and 2025 Fintech trends.

## Core Philosophy
- **Minimalism**: High signal-to-noise ratio. Ample whitespace (or negative space in dark mode).
- **Speed**: Instant interactions. No loading states for local actions.
- **Clarity**: Big numbers for costs. Color-coded categories.
- **Dark Mode First**: Preferred by fintech users for "premium" feel and eye comfort.

## Typography (from User Request)
Modern, legible, responsive.
- **Font Family**: `Inter` or `Plus Jakarta Sans` (Modern geometric sans-serifs).
- **Hierarchy**:
    - **H1 (Total Balance)**: Huge, bold. e.g., `text-4xl` or `text-5xl`.
    - **H2 (Section Headers)**: Clear, medium weight. `text-lg font-semibold`.
    - **Body**: Highly legible. `text-base` or `text-sm`.
    - **Micro-copy**: For dates/secondary info. `text-xs text-gray-500`.

## Color Palette (Premium Fintech)
- **Background**: Deep/Dark Blue (`slate-950` or custom `#0f172a`) or Pure Black.
- **Surface**: Slightly lighter (`slate-900`) for cards.
- **Primary Accent**: Electric Blue (`#3b82f6`) or Vivid Purple (`#8b5cf6`) - denotes "Digital/Tech".
- **Semantic Colors**:
    - **Cost/Negative**: Soft Red/Rose (`#f43f5e`).
    - **Savings/Positive**: Emerald/Teal (`#10b981`).
    - **Categories**: Distinct pastel palette on dark mode.

## UI Components (Common Patterns)
1.  **Metric Cards**:
    - Simple rectangle with icon, label, and large value.
    - Subtle gradient border or glassmorphism effect.
2.  **Subscription List**:
    - "Bobby-style" list: Icon triggers color -> Name -> Price (Right aligned).
    - Swipe actions (mobile) or Hover actions (desktop).
3.  **Visualizations**:
    - Donut Chart for categories (standard in all reviewed apps).
    - "Wave" chart for spending trend (optional, looks premium).

## Layout Structure
- **Sidebar/Nav**: Vertical icon rail on desktop (left), Tab bar on mobile (bottom).
- **Main Content**:
    - Header: Greeting + Total Monthly Cost.
    - Grid: Metric cards on top.
    - Split: Chart section l | Subscription List r.

# ZenDo — Design System

## Scene
A solo maker at a desk, morning or late afternoon, soft ambient light. The app is a quiet pane beside their work—not a billboard. Light mode for daytime; dark mode for evening focus.

## Color Strategy
Restrained: tinted neutrals + indigo accent ≤10% of surface area.

| Token | Light | Dark |
|-------|-------|------|
| bg | #F8F9FA | #09090B |
| card | #FFFFFF | #18181B |
| text | #1A1A1A | #FAFAFA |
| muted | #64748B | #A1A1AA |
| border | #E5E7EB | #27272A |
| accent | #6366F1 | #818CF8 |

Never pure #000/#fff. Tint neutrals toward indigo hue.

## Typography
- Display/UI: **Outfit** (Google Fonts)
- Mono timestamps: **JetBrains Mono**

## Surfaces
- Cards: `rounded-2xl`, shadow-sm → shadow-md on hover
- Glass panels: backdrop-blur-xl, 80%+ opacity, 1px inner highlight border—columns and title bar only
- No side-stripe accent borders on list items

## Motion
`transition-all duration-300 ease-out`. No bounce. Respect `prefers-reduced-motion`.

## Icons
Inline SVG only (Heroicons-style strokes). No emoji.

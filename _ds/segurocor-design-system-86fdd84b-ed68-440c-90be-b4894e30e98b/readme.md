# SeguroCor Design System

Design system for **SeguroCor**, a modern Brazilian insurance brokerage (corretora de seguros). Built from a brand strategy brief (no codebase, Figma file, or existing brand assets were attached — this system is authored from scratch against that brief). No logo file exists yet; a type-based wordmark ("Seguro**Cor**") stands in until a real mark is supplied.

**Concept**: *Proteção inteligente, simples e humana* — protection that's intelligent (tech/data/AI), simple (no bureaucracy), human (never cold). Positioning: a digital, consultive insurance broker that turns complex risk decisions into clear, fast, secure ones — not just a policy intermediary.

## Index
- `styles.css` — root stylesheet, imports everything below
- `tokens/` — colors, typography, spacing, effects (radius/shadow/gradient), fonts, base resets
- `guidelines/` — foundation specimen cards (Design System tab: Colors, Type, Spacing, Brand)
- `components/forms/` — Button, Input, Select, Checkbox, Radio, Switch
- `components/data-display/` — Card, Badge, Tag, Avatar, Timeline
- `components/feedback/` — Alert, Dialog
- `components/navigation/` — Tabs
- `ui_kits/marketing-site/` — institutional landing page
- `ui_kits/quote-flow/` — cotação (quote) journey, multi-step
- `ui_kits/client-portal/` — área do cliente dashboard
- `assets/` — icon reference (Phosphor via CDN, no local icon files needed)

## Components
Button, Input, Select, Checkbox, Radio, Switch, Card, Badge, Tag, Avatar, Timeline, Alert, Dialog, Tabs. No source component library was provided, so this is the standard set sized to the brief's own component inventory (§13 of the brand brief: buttons, form fields, cards, tables, nav, modals, alerts, tags/badges, avatars, timeline, FAQ).

## Intentional additions
None beyond the brief's own component list — every primitive above is named explicitly in §13 of the source brief.

---

## CONTENT FUNDAMENTALS

**Voice**: direct, consultive, reassuring — never bureaucratic or salesy. SeguroCor *interprets* risk and *guides* choices; it doesn't just sell a policy.

**Person**: address the reader directly with "você" (you) implied via imperative/second-person verbs — "Proteja seu carro", "Acompanhe sua cotação", "Entenda o que está incluído". Rarely first-person "nós"; the brand recedes so the customer's decision stays central.

**Casing**: sentence case for headlines and body copy. UPPERCASE reserved strictly for tags, labels, category eyebrows, status chips, and very short badges (max 2–3 words) — never for full headlines.

**Sentence/line length**: headlines ≤ 3 lines; body lines 45–75 characters; one idea per sentence. Avoid technical insurance jargon unless immediately explained.

**Emoji**: not used. The brand communicates warmth through photography and plain language, not emoji.

**Example headlines** (from the brief, representative of the register to reuse):
- "Proteja seu carro sem perder tempo comparando propostas"
- "Sua empresa protegida com uma cobertura compatível com seus riscos"
- "Acompanhe sua cotação em cada etapa"
- "Entenda o que está incluído antes de contratar"

**Priority rule per piece of content**: message → context → action → brand. If logo, image, background and headline all compete for attention, the composition has failed.

**Numbers/data**: used to build authority (comparativos, indicadores, prazos) but sparingly — never data as decoration. Every stat should support a specific claim, not fill space.

---

## VISUAL FOUNDATIONS

**Color**: Blue Confiança 600 (`#1646D8`) is the primary — brighter/more energetic than traditional bank-blue, paired with deep Blue 900 (`#10245F`) for institutional/premium weight. Verde Evolução 500 (`#53D661`) is secondary, reserved for progress, approval, savings, growth — never competing 1:1 with blue. Amarelo Atenção 400 (`#FFD447`) is a sparing accent (5–10% of any composition) for calling out a single important fact — never a primary button fill on white. Target mix: ~55% white/neutral, 25% blue, 10% deep blue, 7% green, 3% yellow/functional (institutional); social content can run richer — 40% blue / 30% white / 15% green / 10% photography / 5% accents. WhatsApp green (`#16A765`) is reserved exclusively for WhatsApp-channel CTAs — never reused for generic "success" actions, to avoid confusing customers about which button opens WhatsApp.

**Type**: Manrope (brand/display — titles, campaigns, presentations) + Inter (interface — dashboards, forms, tables, dense data). Max 3 weights per composition, max 3 heading sizes per composition. Negative tracking on large titles (−1% to −2%) and big numbers (−2% to −3%); positive tracking (+4–8%) only on uppercase labels/eyebrows.

**Spacing**: 4px base unit, practiced in multiples of 8px (`--space-1` 4px → `--space-12` 120px). Section padding scales by breakpoint: 80–120px desktop, 64–80px tablet, 48–64px mobile. Content max-width 1200px (1280px for marketing), long-form text capped at 760–800px.

**Backgrounds**: mostly flat white/near-white (`--neutral-0`/`--neutral-50`) for legibility; alternate with pale blue (`--blue-50`) for supporting sections; deep blue (`--blue-900`/`--blue-950`) reserved for premium/institutional/presentation-opening moments. Full-bleed photography used sparingly for hero/campaign moments with generous negative space for text overlay — never centered subjects, always offset. Gradients (`--gradient-primary`, `--gradient-tech`, `--gradient-innovation`) are for digital/tech-themed surfaces only, never long text blocks. No repeating textures/patterns beyond very subtle technical grids or dot fields in dedicated "technology" contexts — never shields, padlocks, or circuit-board clichés.

**Corners**: 4-step scale — inputs/buttons 12px (`--radius-m`), cards 20px (`--radius-l`), promotional blocks 32px (`--radius-xl`), tags/pills fully rounded (`--radius-full`). Photography crops at 20px radius.

**Borders over shadows**: 1px `--color-border-default` (Neutral 200) is the default separator for cards/inputs/tables; hover state moves to Blue 300, selected/focus to Blue 600. Borders do most of the work that shadows would in a heavier system.

**Shadows**: soft and realistic only, tinted navy not black — `--shadow-low` (rgba(16,36,95,.08)), `--shadow-medium` (.12), `--shadow-high` (.16). Never dramatic/dark drop shadows.

**Motion**: subtle, functional — 150ms ease transitions on hover/press color and background changes (see Button/Switch/Input). No bounce, no dramatic entrance animation; motion should feel like immediate feedback, not a performance.

**Hover / press states**: hover darkens one step on the color scale (Blue 600→700), press darkens one more (→800); focus adds a `--blue-300` outline ring. Never a full color swap on hover — always a step within the same scale.

**Transparency/blur**: used narrowly — frosted/glass touches only in small tech-themed UI accents (per brief §7.7); dark-background photography can take a 10–30% blue overlay while keeping skin tones natural. Not used as a general surface treatment.

**Photography**: 60% real lifestyle, 25% product-in-use, 15% corporate/tech. Real, diverse people in natural, unposed moments (driving, working, being consulted) — never stock-photo handshakes, empty-screen pointing, or people holding digital shields. Natural light, moderate contrast, neutral-to-slightly-cool color grade, preserved skin tones, negative space kept for text.

**3D objects**: used with strong restraint — vehicles/keys/equipment for product campaigns and social covers only. Never in documents, forms, claims communication, or the client portal.

**Iconography**: outline style, 1.75–2px stroke, rounded joins, 24px grid, single color per icon, optional circular color-tint background (see `guidelines/iconography.html`).

---

## ICONOGRAPHY

No local icon set was supplied. **Phosphor Icons** (regular/outline weight) is the recommended library per the brief and is loaded from CDN (`unpkg.com/@phosphor-icons/web`) — closest match to the brief's "outline, 1.75–2px stroke, rounded corners, 24px grid" spec. Lucide/Tabler/Material Symbols Rounded are acceptable fallbacks if Phosphor is unavailable in a consuming project.

- Style: outline only in default state; filled variant reserved for selected/active states (e.g. active nav item).
- One color per icon; optional circular tinted background (`--blue-50` / `--green-50`) for category icons (see product icon map, brief §8.2 — auto, residencial, empresarial, vida, saúde, etc).
- No emoji, no unicode-symbol icons, no PNG icon sets.
- Never mix outline + filled + 3D icon styles in the same context; always pair icons with a text label in primary navigation.

---

## Sources
This system is built entirely from a written brand-strategy brief (Portuguese, "Design System para uma Corretora de Seguros Moderna") describing three visual references (not attached as files/images) plus full color, type, spacing, component and content specifications. No Figma file, codebase, or logo asset was provided — flagged explicitly below.

## Caveats
- **No logo file** — a plain wordmark stands in everywhere a mark would go. Please attach the real logo (SVG preferred) to replace it.
- **No product screenshots/codebase/Figma** — UI kits are original layouts built to the brief's rules, not recreations of an existing product; review them closely against any real product you already have.
- **Fonts** are loaded from Google Fonts CDN (Manrope + Inter, matching the brief's own recommendation exactly — not a substitution).
- **Icons** are loaded from the Phosphor CDN, per the brief's stated preference.

# Card Glow Refactor TODO (New Feedback)

## Target
Dashboard/Feature/Docs/CTA/pricing cards: Navy glass gradient bg, thin blue border/20, edge-focused royal blue glow (border-origin), inner highlight. Tailwind: border-[#3B82F6]/20 bg-gradient-to-b from-[#0B1A3A] to-[#0A1630] backdrop-blur-xl shadow-[0_0_40px_rgba(59,130,246,0.15)] inset highlight.

## Info
- ui/Card.tsx uses 'glass-panel' class (index.css: rounded-[1.5rem] border-white/10 bg-white/[0.03] shadow-[0_8px_32px_rgba(0,0,0,0.4)] backdrop-blur-xl → needs navy/blue)
- glass-panel-strong in DashboardPreviewSection.
- Cards in FeaturesSection, DocsSection, PricingSection (className overrides).
- CtaSection container matches target already.
- DashboardPreviewSection mock cards good-ish.

## Plan
1. Update index.css .glass-panel & .glass-panel-strong to navy gradient + blue border/glow/inner.
2. ui/Card.tsx no change (uses glass-panel).
3. PricingSection Card className highlights.
4. Test dev server.

## Steps
- [x] 1. Edit index.css .glass-panel classes
- [x] 2. Update PricingSection Card highlights

**Complete!**

## Test
cd client && npm run dev

Cards now navy glass + border-blue glow (glass-panel everywhere, strong variants). No white/shadow-under.

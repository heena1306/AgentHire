# AgentHire Button Refactor TODO

## Approved Plan Summary
Refactor all buttons to consistent dark royal blue glass system matching hero arc glow. Update Button.tsx variants, component usages, Social buttons, Footer links.

## Steps
- [ ] 1. Refactor core `client/src/ui/Button.tsx` with new navy/blue variants (remove white tones)
- [ ] 2. Update `client/src/components/landing/HeroSection.tsx` & `CtaSection.tsx` button classes
- [ ] 3. Update `client/src/components/landing/PricingSection.tsx` card buttons
- [x] 4. Refactor `client/src/components/SocialLoginButtons.tsx` to use new Button glass
## Steps
- [x] 1. Refactor core `client/src/ui/Button.tsx` with new navy/blue variants (remove white tones)
- [x] 2. Update `client/src/components/landing/HeroSection.tsx` & `CtaSection.tsx` button classes
- [x] 3. Update `client/src/components/landing/PricingSection.tsx` card buttons
- [x] 4. Refactor `client/src/components/SocialLoginButtons.tsx` to use new Button glass
- [x] 5. Minor `client/src/components/Footer.tsx` link hovers to match underline glow
- [x] 6. Tweak `client/src/index.css` glows if needed (integrated to Button)

**All edits complete!**

## Test
cd client && npm run dev

Inspect landing page: hero/navbar/footer/cards/buttons – consistent navy glass royal blue glows/hovers, no white/grey.

TODO complete.

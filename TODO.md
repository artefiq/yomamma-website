# Later

Things deliberately left for later. Most values live in `src/site.config.ts`.

- [ ] **Seller name**: confirm the App Store seller name. It's "Brandon Jones" for now (`publisher`), and must match App Store Connect exactly.
- [ ] **iCloud sync in the privacy policy**: when sync ships, add a section to `src/app/privacy/page.tsx` saying progress syncs to the user's private iCloud account (CloudKit private database), handled by Apple, and that we can't see it. Update the "short version", "Data stored on your iPhone" and "Your choices" sections and the effective date. Recheck the App Store privacy label (private iCloud data should still be "Data Not Collected").
- [ ] **App Store QR**: download the QR for the app from Apple's App Store Marketing Tools, save it as `public/brand/app-store-qr.png`, show it again in `CtaWithQr` (`src/components/CtaButton.tsx`, now hidden in App Store mode) and delete `public/brand/testflight-qr.png`.
- [ ] **In-app purchases** (decorations, all also earnable with gold): change "Free on the App Store" to "Free, with optional in-app purchases" (`CtaButton.tsx`, home page, `layout.tsx`, support FAQ); add to the privacy policy that Apple handles payments and we never see card details, and update the effective date; say in the shop section and gold FAQ that every item can be earned by focusing and buying only skips the grind.
- [ ] **Custom domain**: point it at the Vercel project (now at https://yomamma-website.vercel.app), set `url` in `src/site.config.ts`, then update the Privacy Policy, Support and Marketing URLs in App Store Connect.
- [ ] **Animated logo**: rebuild the app icon in layers (green square and rings, Rio's face, the "Yo!" bubble from `launch_logo.svg`) so the bubble pops and Rio blinks.
- [ ] **If accounts ever ship**: add a custom Terms of Use page (account rules, closing accounts, anything users create), rewrite the privacy policy, and add in-app account deletion (App Store requirement).
- [ ] **Age rating**: now 9+ in most regions (12+ Korea and Vietnam, A10 Brazil). If content changes (e.g. Coach Jim's lines `JIN-CP02`, `JIN-CP05`, `JIN-CC07`, `JIN-SB01`), redo the age rating questionnaire and the "Children" section of the privacy policy.

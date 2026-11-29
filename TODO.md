# Later

Things deliberately left for later. Most values live in `src/site.config.ts`.

- [ ] **Team links**: add LinkedIn and GitHub URLs for Aline, Adi, Ryan and Brandon to `team` in `src/site.config.ts` (`linkedin`, `github`). Icons only appear for links that are set; leave one out if someone has none.
- [ ] **Seller name**: confirm the App Store seller name. It's "Brandon Jones" for now (`publisher`), and must match App Store Connect exactly.
- [ ] **iCloud sync in the privacy policy**: when sync ships, add a section to `src/app/privacy/page.tsx` saying progress syncs to the user's private iCloud account (CloudKit private database), handled by Apple, and that we can't see it. Update the "short version", "Data stored on your iPhone" and "Your choices" sections and the effective date. Recheck the App Store privacy label (private iCloud data should still be "Data Not Collected").
- [ ] **App Store launch**: set `ctaUrl` to the App Store link and `ctaKind` to `"appstore"`. Replace `public/brand/testflight-qr.png` with a QR for the App Store link, and update the "in beta on TestFlight" line at the bottom of the home page.
- [ ] **Custom domain**: point it at the Vercel project (now at https://yomamma-website.vercel.app), set `url` in `src/site.config.ts`, then update the Privacy Policy, Support and Marketing URLs in App Store Connect.
- [ ] **Animated logo**: rebuild the app icon in layers (green square and rings, Rio's face, the "Yo!" bubble from `launch_logo.svg`) so the bubble pops and Rio blinks.
- [ ] **If accounts ever ship**: add a custom Terms of Use page (account rules, closing accounts, anything users create), rewrite the privacy policy, and add in-app account deletion (App Store requirement).
- [ ] **Age rating**: currently 13+ because of Coach Jim's four mildly profane lines (`JIN-CP02`, `JIN-CP05`, `JIN-CC07`, `JIN-SB01`). If those change, redo the age rating questionnaire and the "Children" section of the privacy policy.

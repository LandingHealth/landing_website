# Publish this site, or bring back the earlier one

## Before this site goes live

Do not publish until all three of these are done.

1. **Support contact.** The support page shows Evan's email address and phone number. Both are in `lib/site.ts`. Send a test message from an address outside Landing and check that it arrives. The phone app must show the same email address.
2. **Legal text.** Christian approves the wording, or Evan's side does if Christian does not answer. Set the date on the pages to the day they are published.
3. **App and server releases.** The patient pages describe features that are not released yet. Check that patients have each one before you publish:
   - Videos from the phone app go to the PT with no automatic check, no staff review, and no training.
   - A patient can report a PT's message or video comment inside the app, and can block a PT and undo the block.
   - The word check runs on messages and video comments from patients and PTs.
   - The app and the server refuse a patient under 13.
   - The app's name on the phone is Landing Health.

   Then read the sentences about reports, blocks, and the word check again next to the released code, because they were written before the code was finished.

## The earlier site

This site was rebuilt on December 29, 2026 around exercise plans, videos, and messages. The earlier site also had the video analysis sections, six articles, and the revenue calculator. It is commit `a6d0ce540`, which is in the history of `main`. The steps below use the commit, so they work in any clone.

Do not restore an older commit, or the local branch `archive/with-video-checks-2026-12-29`. They still say that a clinic gets paid for monitoring, and most of them name Medicare and remote monitoring codes. landing_website #131 and #132 removed those claims because version 1 is cash pay. #132 also took the clinic flyer off the site. The flyer's source, `flyer/clinic-flyer.html` in `a6d0ce540`, still says that a clinic can bill for monitoring. Correct it before you print or publish that flyer.

### Look at the earlier site

```bash
git worktree add --detach ../earlier-site a6d0ce540
cd ../earlier-site
pnpm install
pnpm build
pnpm start
```

To remove it, go back to your checkout and run `git worktree remove --force ../earlier-site`.

### Put the earlier site back on main

1. Start a branch from the latest `main`.

   ```bash
   git fetch origin
   git switch --create restore-earlier-site origin/main
   ```

2. Replace every file with the earlier version. This command also deletes the files that the earlier site did not have.

   ```bash
   git restore --source=a6d0ce540 --staged --worktree -- .
   ```

3. Keep the current policies, terms, and support page. The phone app links to `/patient-privacy`, `/patient-terms`, and `/support`, so those addresses must keep working.

   ```bash
   git restore --source=origin/main --staged --worktree -- legal app/patient-privacy app/patient-terms app/support app/privacy app/terms components/sections/trust components/Header.tsx components/AnnouncementBar.tsx instrumentation-client.ts
   ```

4. In `lib/site.ts`, add Support and Patient Privacy to `footerLinks`. Then copy `patientSupportEmail` and `patientPages` from `lib/site.ts` on `origin/main`, because the pages from step 3 use them.

5. Read the policies again. They describe the current apps, and the earlier pages describe more of the product.

6. Check the site, then commit the change and open a pull request.

   ```bash
   pnpm install
   pnpm typecheck
   pnpm build
   pnpm start
   ```

### Bring back the articles only

1. Restore the articles and the files that they use.

   ```bash
   git restore --source=a6d0ce540 --staged --worktree -- app/resources lib/resources.ts components/Article.tsx components/ShareLink.tsx components/ui/BackLink.tsx components/Icon.tsx public/resources
   ```

2. In `lib/site.ts`, add the `prose` size back to `type`. The value is `"text-base leading-[1.6] sm:text-[17px]"`.

3. In `next.config.mjs`, remove the three redirects that start with `/resources`. The redirects are temporary, so browsers do not remember them.

4. In `lib/site.ts`, add Resources to `navigation` and to `footerLinks`.

5. Delete `.next`, then run `pnpm typecheck` and `pnpm build`.

For any other page, restore its path the same way. `pnpm typecheck` names each file that is still missing.

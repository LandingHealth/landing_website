# Publish this site, or bring back the earlier one

## Before this site goes live

Do not publish until all three of these are done.

1. **Patient support mailbox.** The patient pages tell people to write to `support@getlandinghealth.com`. That mailbox does not exist yet. Create it, make sure more than one person reads it, and check that a test message arrives. The address is `patientSupportEmail` in `lib/site.ts`. The phone app must show the same address.
2. **Company phone number.** The support page has no phone number, because the company does not have one yet. When there is one, add it to `legal/support.tsx`, with the hours when someone answers.
3. **App and server releases.** The patient pages describe features that are not released yet. Check that patients have each one before you publish:
   - Videos from the phone app go to the PT with no automatic check, no staff review, and no training.
   - A patient can report a PT's message or video comment inside the app, and can block a PT and undo the block.
   - The word check runs on messages and video comments from patients and PTs.
   - The app and the server refuse a patient under 13.
   - The app's name on the phone is Landing Health.

   Then find out what happens to a patient's reports and blocks when the patient deletes the account, and add it to "How long we keep it" in `legal/patient-privacy.tsx`. The page does not say it yet.

## The earlier site

This site was rebuilt on December 29, 2026 around exercise plans, videos, and messages. The earlier site also had the video analysis sections, six articles, and the revenue calculator. It is commit `a80d7c677`, which is in the history of `main`. The local branch `archive/with-video-checks-2026-12-29` points at the same commit. The steps below use the commit, so they work in any clone.

### Look at the earlier site

```bash
git worktree add --detach ../earlier-site a80d7c677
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
   git restore --source=a80d7c677 --staged --worktree -- .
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
   git restore --source=a80d7c677 --staged --worktree -- app/resources lib/resources.ts components/Article.tsx components/ShareLink.tsx components/ui/BackLink.tsx components/Icon.tsx public/resources
   ```

2. In `lib/site.ts`, add the `prose` size back to `type`. The value is `"text-base leading-[1.6] sm:text-[17px]"`.

3. In `next.config.mjs`, remove the three redirects that start with `/resources`. The redirects are temporary, so browsers do not remember them.

4. In `lib/site.ts`, add Resources to `navigation` and to `footerLinks`.

5. Delete `.next`, then run `pnpm typecheck` and `pnpm build`.

For any other page, restore its path the same way. `pnpm typecheck` names each file that is still missing.

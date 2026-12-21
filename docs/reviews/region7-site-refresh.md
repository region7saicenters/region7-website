# Region 7 site refresh review

Fable reviewed a sanitized outline of the 16 proposed public pages and seven archive pages. Its input included public headings and selected copy. It did not see rendered screens, account information, contact details, or the full media and archive records. Browser and link checks were run separately.

## Changes following review

- Marked past regional retreats and distinguished program descriptions from current availability.
- Removed old registration prompts and the claim that the archived SaiCares line is open.
- Removed the three members-only invitations from the public media page. This change does not create a private media portal.
- Kept the detailed Nine-Point Code on About as requested, with a dedicated Guiding Principles page.
- Kept historical resources in an explicitly marked archive with a route back to current activities.

## Before public launch

Confirm local schedules, which regional initiatives are currently operating, permission to republish photos and media, and the final public hostname. Confirm redirects, sitemap, and indexing settings when the domain is ready. Do not treat this proposed change as a deployment or a change to DNS.

## Resource review update, December 9, 2026

Resources now links to visitor information and to six subject sections in the archive. All collection items, including those with working links, remain in the archive pending regional review. The CSV at `archive/resource-review.csv` is a downloadable review copy. Downloaded decisions do not automatically change the site.

Seven of ten broken activity-archive destinations received confirmed replacement links. Three resources with no confirmed replacement retain historical labels without a link. The Dr. V. Mohan talk from Central San Jose is likewise a historical listing. Its YouTube ID could not be verified and no substitute recording was confirmed. Ten dead ancillary link placements in the historical media catalog were disabled; a ranged request failure alone was not treated as evidence that a video was gone.

The archive retains 306 audio placements (270 unique legacy MP3 URLs), 35 video embeds, and 18 media dialogs. Only six MP3 endpoints were confirmed before the legacy host began timing out. Recheck availability and publication permission before promoting or migrating any archival recording.

**Before retiring the old site or changing its DNS**, preserve the old media host or migrate and verify the recordings, images, and documents it serves. The archive preserves catalog records and links. It does not contain a backup of those assets. The worksheet includes source links and filenames so reviewers can distinguish recordings or documents with similar titles.

## Final regional review and publication

The 15 visitor pages are separate from the eight archive pages. Archived links are public to anyone who knows the URL. The review worksheet is not an asset backup. The website has no separate build step.

### Regional follow-up before the custom domain launch

- Home, About and Find a Center use the regional reviewer’s count of 12 centers and five groups. After removing Elk Grove, San Bruno, and Santa Cruz, the directory still has 18 searchable listings classified as 14 centers and four groups. Reconcile those listings with the regional roster before the custom domain launch. No further listing was dropped or reclassified without confirmation. Mount Shasta and Reno are labeled as groups in the [U.S. finder](https://sathyasai.us/find-sai-centers). [Mount Shasta](https://mtshasta.sathyasai.us/home) describes itself as a center.
- [Greater Sacramento](https://sacramento.sathyasai.us/) publishes alternate Sunday meetings at Laxmi Narayan Temple. Its marker matches the national directory. [San Jose](https://www.saiuniverse.com/devotion.htm) describes online meetings, while older directories list different in-person venues. Confirm San Jose, West San Jose, Evergreen, Monterey Peninsula, and Stockton before restoring street directions. Their listings use area markers and the regional contact page.
- Confirm the remaining locations, schedules, public phone numbers and officer email addresses with the people listed. Confirm publication rights for photos and archive media. Older commits and copies of the preview may retain outdated details.

### Release sequence

1. Verify the current Pages source before merging. At review time a merge to main publishes the project preview from the root of that branch. Record the prior main commit and current DNS targets for rollback. Keep the legacy site and its asset host available.
2. After approval, merge and verify the Pages build, project-path navigation, city and ZIP search, old bookmarks, calendar, and archive links. The preview asks crawlers not to index visitor pages.
3. Confirm the intended hostname and domain ownership with the national site administrator. With explicit approval, configure GitHub Pages and DNS, then verify the HTTPS certificate, redirects and route behavior. Confirm any other preview host stays out of search.
4. Only when the public hostname works over HTTPS, switch the canonical, social and structured URLs, robots sitemap reference and all 15 sitemap entries. Remove the preview indexing restriction from visitor pages only. Keep the archive and redirects out of the sitemap. Recheck the homepage, contact links, finder and calendar on mobile and desktop.
5. If the cutover fails, restore the recorded domain settings and previous working site. Revert the release through a reviewed commit if needed. Do not retire the old media host until its files have been copied and checked.

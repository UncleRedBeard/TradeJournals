# Harvest Moon Pottery website handoff

Prepared December 5, 2026, from the website updates chat for
[Harvest Moon Hub](codex://threads/01a241a3-6506-7ca1-9b90-76bd2fe69e62).

## Current website checkpoint · December 5, 2026

[Harvest Moon Pottery Website](codex://threads/01a24765-e1d3-7dd0-8ca4-e9e3004c4a1d)
handles homepage implementation and local previews. It reports website milestones
and blockers to [Website Control Center](codex://threads/01a0a263-8d09-7ff2-8144-a71eb6ec16f6).
That center takes cross-branch decisions to the
[TradeJournals Command Center](codex://threads/01a24879-31b4-73a2-b0e3-b4ff96519b5c).
The [chat map](../../../docs/chat-map.md) lists the working chats for both branches.

Shawn approved the [desktop and mobile Stitch designs](https://stitch.google.com/projects/16840356064770318190).
Shawn reviewed the [local preview](http://127.0.0.1:4327/) and approved the
[homepage implementation](../../../harvest-moon-pottery/index.html). Shawn confirmed
that the local click-through demo opened Toil & Timber in the same tab.

Shawn authorized the Git closeout and asked to hold publication. “Get in touch”
opens the local dialog. “Send note” stays disabled until Shawn chooses an inquiry
destination. The original review captures are in the
[Harvest Moon Pottery studio chat](codex://threads/01a241a3-6506-7ca1-9b90-76bd2fe69e62).

## Pre-launch checklist

**Publication is on hold.** The pottery homepage is a standalone static site.
Its files live in `harvest-moon-pottery/`. The
[Toil & Timber release checklist](../../../website/README.md#release-checklist)
covers the restoration site.

### Local preview

- [x] Verify the title, heading and `og:site_name` all say Harvest Moon Pottery.
      The preview requests `noindex, nofollow`.
- [x] Check the layout, three photographs and fonts at 320, 390 and 1440 pixels.
- [x] Show the delivery notice before the fields and include it in the dialog's
      accessible description. Confirm `name`, `email` and `note` retain test values
      in browser form data while sending stays disabled.

### Before publication

- [ ] Choose hosting and the public HTTPS homepage. Use a domain or subdomain
      root if Harvest Moon needs its own [Google site name](https://developers.google.com/search/docs/appearance/site-names).
- [ ] Set the homepage canonical link to the approved absolute URL. For a
      standalone site, add one [WebSite](https://schema.org/WebSite) JSON-LD
      object with `name` set to **Harvest Moon Pottery** and `url` equal to that
      canonical URL. Parse the rendered JSON and check the public fields with
      the [Schema Markup Validator](https://validator.schema.org/).
- [ ] Choose an inquiry destination. Connect the form to it, replace the
      preview notice and enable sending. Confirm one test inquiry arrives
      with all three values, and verify failed delivery gives the visitor a
      chance to retry.
- [ ] Verify [Toil & Timber](https://toilandtimber.com) resolves on public DNS
      and opens the intended homepage over HTTPS. The audit found a DNS failure.
      Coordinate the return link from *Returning to Clay* with Website Control
      Center and check both directions without local preview overrides.
- [ ] Check the release candidate on mobile and desktop. Verify that the public
      version omits the preview robots directive, that hosting headers and
      `robots.txt` allow the intended crawl, and that any sitemap lists the
      canonical URL. Keep preview indexing disabled.
- [ ] Obtain Shawn's approval to publish.

### After publication

- [ ] Verify the canonical URL returns HTTP 200, alternate URLs redirect to it,
      and both sites' links work publicly. Check the live page and selected
      canonical in Search Console URL Inspection.
- [ ] Once data is available, review indexing, the displayed site name, search
      queries and real-user loading performance before changing image delivery.

## Original Stitch handoff

The first design decision is settled. Shawn chose a single-pot homepage led
by the pale Brookhaven bowl and selected all three reference photographs.
The next design milestone is to review the first desktop and mobile concepts
from Google Stitch. The package is ready for that pass. No Stitch output was
produced in the originating chat.

The package lives in TradeJournals under
`source_materials/design_references/Harvest Moon Pottery - Stitch Uploads/`.
Open [Google Stitch](https://stitch.withgoogle.com/), attach these three
original JPEG copies in order, then paste the entire contents of
[Stitch prompt.txt](<Stitch prompt.txt>).

| Order | Photo file | Place in the design |
| --- | --- | --- |
| 1 | `01-pale-wood-fired-bowl.jpg` | Opening photograph. Show the whole bowl, rim to foot. |
| 2 | `02-tall-wood-fired-jar.jpg` | Maker introduction and the story of the Brookhaven wood kiln. |
| 3 | `03-incised-balcones-dark-jar.jpg` | Studio process. The photograph shows the jar unfired. |

## What Shawn wants visitors to take away

Let someone get curious about a pot, learn who made it, and feel welcome
asking about a purchase or carrying pieces on consignment. The maker
introduction and a quiet Toil & Timber link make the family resemblance clear.
Harvest Moon has its own name and visual identity. The clay, firing surfaces
and studio photographs supply its colors.

When reviewing the first concepts, look at the phone view first. Can you see
the full bowl and the line across its surface? Is it clear that the two
Brookhaven pots are archival pieces and the incised jar is shown in process?
Can an interested visitor find the purchase and consignment invitation?
Record which screen and revisions Shawn prefers. Implementation, the inquiry
destination and hosting can be decided after that review.

## Source material

The source journal is
`04_materials_and_alchemy/trade_journals/returning_to_clay_lockerbie_model_k.md`.
The existing Toil & Timber pottery selection and captions are in
`website/content/projects/returning-to-clay.json`. The prompt contains the
full design brief and proposed public copy.

## Suggested skills

Use `frontend-design` when evaluating Stitch layouts or translating an
approved concept into a page. Use `workflow-hub` if Shawn chooses to split
subsequent work into named tasks with individual approvals.

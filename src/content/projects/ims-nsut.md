---
order: 2
title: NSUT Circulars
tab: NSUT Circulars
claim: Ten years of college notices, searchable
summary: A fast, installable site that searches about 10,400 official notices from my university, going back to 2016, and opens each PDF in one tap.
stack: [Next.js 15, React, TypeScript, Fuse.js, GitHub Actions, PWA]
platform: Web, installable on phones
links:
  - { label: Open the site, href: https://ims-app-pearl.vercel.app/ }
  - { label: Source code, href: https://github.com/punitr2007/ims_app }
flow:
  - { step: Collect, note: Scheduled GitHub Action }
  - { step: Store, note: Two JSON files }
  - { step: Show, note: "Newest 1,500 first" }
  - { step: Search, note: In the browser }
  - { step: Read, note: PDF in the page }
shots:
  - { src: ../../assets/shots/ims.png, alt: "NSUT Circulars showing 188 results for the word scholarship, with counts by category and department", caption: "188 notices about scholarships. Staff names are removed from this picture." }
demo: notices
---

## The problem

The university posts exam dates, hostel seats and scholarships on one long list with no search. Finding last year's date sheet means scrolling for it.

## The hard part

Sending ten years of notices to a phone before showing anything would be slow. So the page first loads the newest 1,500 and fetches the full archive in the background. Search then runs on the device, with no server involved.

An earlier version also tracked attendance. That meant asking students for their portal password, so I took it out. The site now reads only what the university already makes public.

## Limits

- It is unofficial, and it depends on the notice board keeping its present shape.
- The university publishes only a date for each notice. The arrival time shown is when the collector first saw it.

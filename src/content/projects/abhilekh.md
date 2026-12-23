---
order: 1
title: Abhilekh
tab: Abhilekh
claim: A document scanner that never uploads
summary: An Android scanner that cleans up pages, makes them searchable in English and Hindi, and blacks out Aadhaar numbers on the phone itself.
stack: [Kotlin, Jetpack Compose, C++17, ML Kit, CameraX, Room]
platform: Android 7 and later
links:
  - { label: See the app site, href: https://abhilekh-rust.vercel.app }
  - { label: Releases, href: https://github.com/punitr2007/Abhilekh/releases }
  - { label: Source code, href: https://github.com/punitr2007/Abhilekh }
flow:
  - { step: Capture, note: ML Kit or CameraX }
  - { step: Clean up, note: C++ filters }
  - { step: Read, note: English and Hindi OCR }
  - { step: Check, note: Pattern and checksum }
  - { step: Black out, note: Pixels and hidden text }
  - { step: Save, note: Searchable PDF }
phone: true
shots:
  - { src: ../../assets/shots/abhilekh-scan.png, alt: "Scan screen with options to scan a document, use high-speed capture, import photos or open a PDF", caption: Four ways in }
  - { src: ../../assets/shots/abhilekh-editor.png, alt: "Editor showing a test sheet whose number has its first eight digits blacked out", caption: "A test sheet, cleaned and masked" }
  - { src: ../../assets/shots/abhilekh-library.png, alt: "Library listing one saved scan marked Aadhaar masked", caption: Saved on the phone }
demo: scan
---

## The problem

Copies of Aadhaar cards get shared for all sorts of paperwork, often with the full number showing. I wanted a scanner that works with no account and no upload, and that hides the number before the file is shared.

## The hard part

The first version drew a black box over the number. That was not enough. The digits were still in the PDF's invisible search text, and a later rotate or crop could move the box off them.

Now the black-out is burned into the source picture before any other edit, and the same digits are removed from the search text. If the app finds a number it cannot verify, it says so and asks you to check, instead of staying quiet.

## Before you install it

- Masking depends on reading the page. A blurred number can be missed, so there is also a brush for covering things by hand.
- The first release was published without a store signature. A signed build is the next release.

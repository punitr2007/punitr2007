---
order: 3
title: DiscMaster
tab: DiscMaster
claim: Rescues video from scratched discs
summary: A Windows and Linux app that saves old Video CDs, DVDs and audio CDs as files that play anywhere, even when the disc is damaged.
stack: [Rust, FFmpeg, cd-paranoia, GitHub Actions]
platform: Windows and Linux
links:
  - { label: Download, href: https://github.com/punitr2007/Discmaster/releases/latest }
  - { label: Source code, href: https://github.com/punitr2007/Discmaster }
flow:
  - { step: Read raw, note: "2,352 bytes a sector" }
  - { step: Skip damage, note: Only what is unreadable }
  - { step: Unwrap, note: "Keep 2,324 bytes of video" }
  - { step: Repair, note: Rebuild the timing }
  - { step: Save, note: "MP4, FLAC or ISO" }
shots:
  - { src: ../../assets/shots/discmaster.png, alt: "Two DiscMaster windows side by side: an audio CD ready to save as FLAC, and a Video CD with a Hindi name ready to save as MP4", caption: "An audio CD on the left, a wedding Video CD on the right" }
demo: sectors
---

## The problem

Family weddings from the 1990s sit on Video CDs that are slowly failing. On Linux, copying one fails with an input/output error, because the system refuses to read that kind of track.

## The hard part

DiscMaster asks the drive for raw sectors instead of files. Each one is 2,352 bytes, and 2,324 of those are video. A scratch then costs only the sectors it touches, and the log says how many were lost.

The recovered video still stuttered, because old discs often carry broken timestamps and picture headers. The app rebuilds the timing, so sound and picture stay together.

Damaged discs are hard to test on demand, so I wrote a fake drive that returns bad, flaky and suddenly removed discs. The test suite runs against it on both systems.

## Limits

- The program is not code-signed yet, so Windows may show a warning on first run.
- It reads discs. It does not burn them.

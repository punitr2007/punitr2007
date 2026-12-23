---
order: 4
title: MathStudio
tab: MathStudio
claim: Maths homework at typing speed
summary: An editor where equations are typed inside the sentence, next to the problem sheet, and exported as LaTeX or Markdown.
stack: [React 19, TypeScript, Tiptap, MathLive, Vite, Tauri]
platform: Web and desktop
links:
  - { label: Open the editor, href: https://punitr2007.github.io/mathstudio/ }
  - { label: Source code, href: https://github.com/punitr2007/mathstudio }
flow:
  - { step: Type, note: Text and maths together }
  - { step: Settle, note: One undo step per edit }
  - { step: Save, note: In the browser }
  - { step: Export, note: "LaTeX, Markdown or PDF" }
shots:
  - { src: ../../assets/shots/mathstudio.png, alt: "MathStudio with an integral inside a sentence and a sum on its own line, beside a palette of symbols", caption: An equation inside a sentence }
demo: embed
embed: https://punitr2007.github.io/mathstudio/
---

## The problem

Writing maths homework in LaTeX means typing code, compiling, and looking for the missing bracket. Word processors make you stop and open an equation box. I wanted to keep typing.

## The hard part

The page and each equation are two different editors, and the cursor has to pass between them. By default it got stuck: you could arrow into an equation but not out of it. Each equation now reports when the cursor reaches its edge, and the page takes over from there.

Undo had the opposite problem. Every key pressed inside an equation became its own undo step, so I group them into one step when you pause.

## Limits

- It needs a computer-sized screen.
- Documents stay in the browser you wrote them in, so export anything you want to keep.

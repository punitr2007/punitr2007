---
order: 5
title: HDL EDA Studio
tab: HDL Studio
claim: Digital circuits, simulated in the browser
summary: An editor for Verilog and VHDL that runs the real simulators on your own machine and shows the waveform and the circuit.
stack: [JavaScript, WebAssembly, Monaco, Yosys, Rust, Tauri]
platform: Web and desktop
links:
  - { label: Open the studio, href: https://punitr2007.github.io/Verilog_Tool/ }
  - { label: Source code, href: https://github.com/punitr2007/Verilog_Tool }
flow:
  - { step: Write, note: Design and test }
  - { step: Compile, note: Only the files in use }
  - { step: Simulate, note: "Icarus or NVC, as WebAssembly" }
  - { step: Inspect, note: Waveform and output }
  - { step: Draw, note: Circuit from Yosys }
shots:
  - { src: ../../assets/shots/hdl-schematic.png, alt: "HDL EDA Studio showing code for a binary to Gray code converter above its circuit of three XOR gates", caption: "The circuit is drawn from the code, not from a picture" }
  - { src: ../../assets/shots/hdl-ide.jpg, alt: "HDL EDA Studio showing a design, its testbench, the waveform and the printed output", caption: The waveform and the printed output share one clock }
demo: embed
embed: https://punitr2007.github.io/Verilog_Tool/
---

## The problem

A digital circuits lab needs an editor, a simulator and a waveform viewer, all installed and talking to each other. This opens as a web page and runs at once, with nothing uploaded.

## The hard part

The circuit drawings looked right, but some had wires missing. The cause was a bug in the open-source drawing library: when one bundle of wires began with another part's bundle, the rest were left out.

I generated 400 random circuits to measure it. 157 of the drawings lacked wires. After a one-line fix, none did. I then compared the values shown on the wires with the simulator: 37,602 comparisons, no differences.

## Limits

- VHDL runs stop at 1,000 nanoseconds, and the page says so when it happens.
- VHDL circuits are a quick sketch. Only Verilog gets the full drawing.
- The first circuit drawing downloads about 12 MB.

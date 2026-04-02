# GlitchMario

**Decoding the musical data on an iconic NES ROM, creating weird unwanted glitch art along the way.**

> *What happens when you try to extract Super Mario Bros.' overworld theme from raw NES hardware registers, translate it through three lossy format conversions, and play it back through a synthesizer that keeps breaking in creative ways? You get a catalog of spectacular failures, a timeline of accidental glitch art, and eventually — on the fifth day — something that sounds approximately like Mario.*

## Live Site

**[https://t3dy.github.io/GlitchMario/](https://t3dy.github.io/GlitchMario/)**

100 events. 17 blunders. 30 milestones in NES music history. A glossary of 70+ technical terms. Click any card for the full story.

## What This Is

A static website documenting five days of NES music reverse engineering, told as a timeline of events from "the pipeline works perfectly on Castlevania" to "why is every drum hit phase-inverting mid-decay."

The site covers:

- **100 Project Events** — every milestone, blunder, discovery, and architectural decision, filterable by category and day
- **Fidelity Audit** — how much of Mario's musical data survives each stage of translation (spoiler: noise envelope fidelity is 30%)
- **30 NES History Milestones** — from the Famicom launch in 1983 to this project in 2026, with 16 music-related events
- **Technical Glossary** — every term from "2A03" to "XOR" defined in both general and project-specific context

## The Pipeline

```
NES Hardware (2A03 APU)
    |
    v
Mesen Emulator (frame-level APU trace capture)
    |  30,362 register changes, 21 parameters, 9,496 frames
    v
mesen_to_midi.py (period-change detection, CC11/CC12 automation)
    |  796 notes, 7,064 CC events
    v
generate_project.py (REAPER project with inline MIDI)
    |  4 tracks, Console synth, keyboard-ready
    v
ReapNES_Console.jsfx (NES APU emulation in REAPER)
    |  Pulse, Triangle, Noise, LFSR, Drum Table
    v
Your Ears (80% fidelity and climbing)
```

## Greatest Hits (Blunders)

| # | What Went Wrong | What It Sounded Like |
|---|----------------|---------------------|
| B05 | JSFX `^` is exponentiation, not XOR | Noise channel produces alien transmissions |
| B06 | DC offset formula only works at vol=15 | Drums phase-invert mid-decay (fixed Day 5 as B17) |
| B11 | Every track plays all 4 channels | Vampire Killer becomes a wall of sound |
| B13 | Drums have no envelope | Percussion sounds like popcorn |
| B14 | Console synth ignores CC11/CC12 | Ground-truth envelopes silently replaced by generic ADSR |
| B17 | Mixer formula `(out/15 - 0.5)` at vol=8 | Pulse amplitude 15x too quiet; drums literally subtract from mix |

## Built With

- **Mesen 2** — NES emulator with APU CSV export
- **Python** (mido, py65) — MIDI generation and 6502 emulation
- **REAPER** — Digital audio workstation
- **JSFX** — REAPER's plugin format (the synth)
- **Vanilla HTML/CSS/JS** — the site itself (no frameworks, no build tools, just files)

## Running Locally

```bash
cd site
python -m http.server 8000
# open http://localhost:8000
```

## License

The code is MIT. The NES register data is derived from Nintendo's Super Mario Bros. (1985) via hardware-accurate emulation for research and educational purposes. No ROM data is distributed.

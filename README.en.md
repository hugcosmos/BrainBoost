# BrainBoost · Mental Math Arena

**English** | [中文](README.md)

> A pure frontend brain training tool with mental math + memory dual modes. No backend required — open and play.

## Features

### Two Training Modes
- **Free Practice** — Warm-up mode, quit anytime, cumulative stats
- **Combo Run** — Timed challenge (5/10/15 min), consecutive correct answers build streaks, a miss resets to zero

### Three Question Types
- **123 Math** — 11–19 multiplication, 3-digit add/subtract, exact division — pick 1 of 3
- **ABC Memory** — Letter/number/mixed string memorization, show then fill in blanks, backspace to edit
- **Mixed Mode** — Math and memory alternate randomly

### Three Difficulty Levels (based on cognitive science research)

| Level | Math Time | Memory Show/Fill | String Length |
|-------|-----------|-----------------|---------------|
| Easy | 10s/question | 10s / 15s | Digits 8 / Letters 6 |
| Medium | 7s/question | 7s / 10s | Digits 11 / Letters 8 |
| Hard | 5s/question | 5s / 8s | Digits 18 / Letters 10 |

### More Features
- **Wrong Answer Book** — Missed or timed-out questions are auto-collected; cleared when redone correctly
- **Custom Questions** — Add your own + − × ÷ problems (division must be exact), with optional answer verification
- **Math Tricks** — 11–19 multiplication split, rounding addition, complement subtraction, multiplication table
- **Stats** — Correct count, best streak, accuracy — all stored locally
- **EN/ZH toggle** · **Light/Dark theme** · **Sound toggle**
- **100% local** — no network requests, no data upload

## Usage

### Open Directly
Double-click `index.html` to use in your browser.

### Local Server (recommended)
```bash
# Python 3
python3 -m http.server 8080

# or Node.js
npx serve .
```
Then visit `http://localhost:8080`

### Keyboard Shortcuts
- `1` / `2` / `3` — Pick answer in math mode
- `Enter` / `Space` — Start next question
- `Backspace` — Delete character in memory mode
- `Esc` — End current session

## Project Structure

```
BrainBoost/
├── index.html          # Main version (single file, CSS/JS inline)
├── xhs/                # Xiaohongshu version (separated structure)
│   ├── index.html
│   ├── app.css
│   └── app.js
├── LICENSE             # MIT License
├── README.md           # Chinese README
└── README.en.md        # English README
```

## Tech Stack

- Pure HTML + CSS + JavaScript, zero dependencies
- LocalStorage for data persistence
- SVG ring progress animation
- Responsive design for desktop and mobile

## Design Rationale

Difficulty parameters reference cognitive psychology research:
- Working memory capacity: Miller (1956) 7±2 chunks, Cowan (2001) revised to 4±1
- Digit memory span: 7–8 digits for typical adults, 11+ with training
- Letter memory ~30% harder than digits (Conrad & Hull, 1964)
- High-intensity cognitive training: 10–20 min per session recommended

## License

MIT License © 2026 Nicky

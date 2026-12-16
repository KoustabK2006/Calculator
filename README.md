# 🧮 Calculator

**A space-themed glassmorphism calculator built with pure HTML, CSS & JavaScript, featuring the animated Lotus logo and a fully responsive layout.**

## ✨ Features

- **Glassmorphism UI**: a frosted glass panel, glowing display and translucent keys over a drifting nebula and star field
- **Smart percent key**: `50%` gives 0.5, `200 × 10%` gives 20, and `200 + 10%` gives 220, just like a phone calculator
- **Correct order of operations**: × and ÷ are worked out before + and −, without using `eval()`
- **Full keyboard support**: type numbers and operators, and the matching on-screen key animates
- **Fully responsive**: fits every phone, tablet and desktop in portrait and landscape, and the logo never overlaps the calculator
- **Animated Lotus logo**: blooms on its own every few seconds, and opens a social links menu when clicked
- **Accessible**: screen reader labels on every icon button, plus a visible focus ring for keyboard users
- **Lightweight**: no frameworks, no build step, and a compressed background image

## 🚀 Getting Started

1. Clone the repository:

    ```bash
    git clone https://github.com/KoustabK2006/Calculator.git
    ```

2. Open the project folder:

    ```bash
    cd Calculator
    ```

3. Open `index.html` in any modern browser, or use the VS Code **Live Server** extension.

> No installation needed. An internet connection is required to load the icons and fonts.

## 🧩 Usage

### Keyboard

| Key                    | Action                    |
| ---------------------- | ------------------------- |
| `0` - `9`              | Type a digit              |
| `.`                    | Decimal point             |
| `+` `-` `*` `/`        | Add, subtract, multiply, divide |
| `%`                    | Percent                   |
| `Enter` or `=`         | Show the result           |
| `Backspace`            | Delete the last character |
| `Esc` or `Delete`      | Clear everything (AC)     |

### How the percent key works

| You type     | Result | Rule                                                  |
| ------------ | ------ | ----------------------------------------------------- |
| `50%`        | 0.5    | On its own, the number is divided by 100              |
| `200 × 10%`  | 20     | After × or ÷, the number is divided by 100            |
| `200 + 10%`  | 220    | After + or −, it is a percentage of what came before  |
| `200 − 10%`  | 180    | 200 − (10% of 200)                                    |

After a result is shown, typing a digit starts a new calculation, while typing an operator continues from the result.

## 🎨 Customization

| What to change          | File             | Property / Variable                         |
| ----------------------- | ---------------- | ------------------------------------------- |
| Glass blur strength     | `style.css`      | `--glass-blur`                              |
| Glass fill and border   | `style.css`      | `--glass-fill`, `--glass-border`            |
| Operator key colour     | `style.css`      | `--accent`                                  |
| Equals button gradient  | `style.css`      | `--equal-from`, `--equal-to`                |
| AC button colour        | `style.css`      | `--clear`                                   |
| Nebula colours          | `style.css`      | `body::before` gradients                    |
| Logo size               | `style.css`      | `--logo-scale` (0.3 on phones, 0.5 on large screens) |
| Logo bloom timing       | `index.html`     | `BLOOM_MS`, `UNBLOOM_MS`                    |
| Social links            | `index.html`     | `href` attributes in `.status`              |
| Background image        | `images/`        | Replace `background.jpg`                    |

## 📁 Project Structure

```
Calculator/
├── images/
│   ├── background.jpg     # Star field background
│   ├── preview.png        # Screenshot used in this README
│   ├── icon.ico           # Favicons and app icons
│   ├── icon-16x16.png
│   ├── icon-32x32.png
│   ├── icon-192x192.png
│   └── icon-512x512.png
├── index.html             # Page layout, keypad and logo bloom script
├── style.css              # Glassmorphism UI, layout and responsiveness
├── logo-style.css         # Lotus logo styles and animations
├── script.js              # Calculator logic and keyboard controls
├── site.webmanifest       # Home screen icon and app settings
├── .gitattributes
├── .gitignore
├── LICENSE
└── README.md
```

## 🛠️ Built With

- HTML5
- CSS3 (grid, flexbox, backdrop-filter, custom properties, transitions)
- JavaScript (ES6+, vanilla)
- [Font Awesome](https://fontawesome.com/) for icons
- [Google Fonts](https://fonts.google.com/): Dosis & Varela Round

## 📸 Preview

<p align="center">
    <img src="images/preview.png" alt="Calculator preview: glass keypad over a purple nebula with the Lotus logo in the corner" width="320" />
</p>

## 📄 License

This project is licensed under the [MIT License](LICENSE).

```
Copyright (c) 2023-2026 Koustab Koley
```

## 👤 Author

**Koustab Koley**

- GitHub: [@KoustabK2006](https://github.com/KoustabK2006/)
- LinkedIn: [Koustab Koley](https://www.linkedin.com/in/koustab-koley/)

⭐ If you found this calculator useful, consider giving the repo a star!

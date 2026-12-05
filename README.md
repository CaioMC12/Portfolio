<div align="center">

# Caio Gillet — Portfolio

**Computer Engineer · Gameplay Programmer**

My personal portfolio website, hand-built with HTML, CSS and JavaScript.

[![Live site](https://img.shields.io/badge/Live%20site-caiogillet.netlify.app-e2733a?style=for-the-badge)](https://caiogillet.netlify.app)

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=flat-square&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=flat-square&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat-square&logo=javascript&logoColor=black)
![Netlify](https://img.shields.io/badge/Deployed%20on-Netlify-00C7B7?style=flat-square&logo=netlify&logoColor=white)

<br>

![Portfolio hero section](docs/hero.png)

</div>

---

## About

This is the source code of my portfolio: a single-page site that presents who I am, the games I've worked on and how to reach me. It was written from scratch, without frameworks or templates, as a way to learn the fundamentals of web development while building something I actually use.

👉 **See it live: [caiogillet.netlify.app](https://caiogillet.netlify.app)**

## Featured project: Project Legends

The highlight of the site is **Project Legends**, a 2D folk horror metroidvania made in Unity with a team. I was responsible for nearly all of the gameplay programming in C#, and each system has its own gameplay clip on the site:

| System | What it covers |
|---|---|
| **Combat System** | Melee spear combat, hit detection, enemy health bars, hit feedback and knockback |
| **Enemy AI** | Enemies that detect, chase and attack the player, each one handling its own state |
| **Character Movement** | Running, jumping, double jump, wall interaction and aerial attacks |

<div align="center">

![Combat system gameplay](docs/combat.gif)

</div>

![Project section of the portfolio](docs/project.png)

## Features

- **Three languages**: English, Portuguese and Spanish, chosen from a hamburger menu. The site opens in the visitor's browser language and remembers their choice (`localStorage`)
- **Hero section** with a pixel-art title font and a typewriter effect, written in vanilla JavaScript
- **Sticky navigation bar** with smooth scrolling and automatic highlight of the current section (`IntersectionObserver`)
- **Scroll-reveal animations**: each section fades in as it enters the screen
- **Gameplay clips** as looping, muted MP4 videos, lighter and sharper than GIFs, with `image-rendering: pixelated` to keep the pixel art crisp
- **Zig-zag layout** for the project features using Flexbox and `:nth-child`
- **Responsive design**: the layout adapts to phones with media queries and `clamp()` font sizes
- **Copy-to-clipboard button** for the email address, plus a downloadable PDF resume

## Tech stack

- **HTML5**: semantic structure (`header`, `nav`, `main`, `section`, `footer`)
- **CSS3**: Flexbox, transitions, keyframe animations, gradients, media queries
- **JavaScript (ES6+)**: DOM manipulation, events, `IntersectionObserver`, Clipboard API, `localStorage`, `data-*` attributes for translations
- **Google Fonts**: [Pixelify Sans](https://fonts.google.com/specimen/Pixelify+Sans) and [Inter](https://fonts.google.com/specimen/Inter)
- **Netlify**: hosting

## Project structure

```
portfolio/
├── index.html               # Page structure and content
├── style.css                # Layout, colors, animations and responsive rules
├── script.js                # Interactivity: language menu, copy button, scroll reveal, active menu, typing effect
├── translations.js          # Every text of the site in English, Portuguese and Spanish
├── resume-caio-gillet.pdf   # Downloadable resume (English)
├── curriculo-caio-gillet.pdf # Downloadable resume (Portuguese)
├── media/                   # Gameplay clips used on the site
│   ├── combat.mp4
│   ├── enemy-ai.mp4
│   └── movement.mp4
└── docs/                    # Images used only in this README
```

## Running locally

No build step or dependencies are needed.

1. Clone the repository:
   ```bash
   git clone https://github.com/CaioMC12/portfolio.git
   ```
2. Open the folder in VS Code and start it with the **Live Server** extension, or simply open `index.html` in your browser.

## Contact

- **Email:** [c.gilletmachado@gmail.com](mailto:c.gilletmachado@gmail.com)
- **Portfolio:** [caiogillet.netlify.app](https://caiogillet.netlify.app)

---

<sub>Project Legends is a team project. The gameplay clips on this site are shown to illustrate my work as its gameplay programmer.</sub>

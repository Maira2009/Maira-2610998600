# WebLab — IWT Lab Activities

A responsive, GitHub Pages-ready website for the eight activities in the supplied Introduction to Web Technologies lab manual.

## Included practicals

1. Client–Server Architecture and How the Web Works
2. Building a Travel Blog with HTML
3. Contact Form and Product Showcase
4. CSS Selectors and the Cascade
5. CSS Box Model and Units
6. Responsive Web Design and Navigation
7. CSS Interactive Effects and Animation
8. Responsive Layouts with the Bootstrap Grid

Each practical has its own page with an aim, concepts/theory, procedure, example code and expected output. The examples are learning implementations based on the activity titles and linked demonstration pages.

## Features

- Premium responsive dashboard with sidebar navigation
- Eight complete practical pages
- Previous/next practical navigation
- HTML, CSS and JavaScript code examples
- Responsive mobile layout
- No build tools required

## Project structure

```text
iwt-lab-activities/
├── index.html
├── README.md
└── assets/
    ├── app.js
    ├── practicals.js
    └── styles.css
```

## Run locally

Open `index.html` in a browser, or run:

```bash
python -m http.server 5500
```

Then visit `http://localhost:5500`.

## Publish on GitHub Pages

1. Create a GitHub repository named `iwt-lab-activities`.
2. Upload the contents of this folder to the repository root.
3. Open **Settings → Pages**.
4. Choose **Deploy from a branch**, select `main` and `/ (root)`, then save.
5. Wait for the Pages deployment to finish. The published URL appears in the Pages settings.

## Customize

- Practical content and code examples: `assets/practicals.js`
- Layout, colours and responsive styling: `assets/styles.css`
- Navigation and page rendering: `assets/app.js`

The Bootstrap practical loads Bootstrap 5.3.3 from jsDelivr, so that example needs an internet connection when viewed.

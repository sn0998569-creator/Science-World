# Science World

A responsive, bilingual (English/Arabic) science-learning website built with **HTML5, CSS3 and vanilla JavaScript**. No framework, backend, build step, paid API key or package installation is required.

## Run locally
1. Download and unzip `Science-World.zip`.
2. Open the `Science-World` folder.
3. Double-click `index.html` (or right-click → Open with your browser).
4. Internet access is only needed for the optional Google Fonts import; the site functionality works offline.

## Publish with GitHub Pages
1. Create a new GitHub repository (for example `science-world`).
2. Upload the contents of this folder so `index.html` is at the repository root.
3. Open **Settings → Pages**.
4. Under **Build and deployment**, choose **Deploy from a branch**.
5. Select your `main` branch and `/ (root)`, then Save.
6. Wait for the published URL shown in the Pages settings.

## Features
- Four subject areas and 12 expandable lessons.
- Search, subject filters, lesson bookmarks and completion tracking.
- Three interactive educational simulations: additive light mixing, density and a simple circuit.
- Category/difficulty quiz with explanations, scoring and retry.
- True/false and matching science games.
- Clickable solar-system planet profiles.
- Daily science fact and rotating fact deck.
- Student dashboard, points and achievement badges.
- English/Arabic interface toggle, dark/light theme and responsive mobile menu.
- Client-side contact-form validation with explicit no-server feedback.

## Progress and privacy
Progress, bookmarks, scores, theme and language are stored in the current browser using `localStorage`. The contact form only validates input in the browser; it does **not** send messages or transmit personal information. Use **Reset progress** in the dashboard to clear learning progress.

## Project structure
```text
Science-World/
├── index.html
├── css/
│   └── style.css
├── js/
│   ├── main.js
│   ├── quiz.js
│   ├── lab.js
│   └── planets.js
├── images/
│   └── favicon.svg
└── README.md
```

## Educational note
The virtual lab activities are simplified screen-based models to illustrate scientific principles. They are not physical experiments and should not be interpreted as laboratory measurements.

# Dauren Shaldarbek · TSIS #01 Portfolio

[Open the live portfolio](https://dauren-portfolio.page.gd/)

A multilingual personal portfolio for the KBTU Software Engineering course. Seven pages cover education, coursework, interests, projects, career plans and contact information. The site is available in Kazakh, Russian and English.

## Run locally

From the directory containing `index.html`, run:

```sh
python -m http.server 8000
```

Open [localhost:8000](http://localhost:8000/). The portfolio uses static HTML, CSS and JavaScript and has no build step.

## Site structure

- `index.html` is the landing page. `pages/` contains the six linked pages.
- `style.css` contains shared layouts and responsive styles.
- `site.js` handles language changes and keeps the selected language during navigation.
- `assets/` contains the portrait and project artwork.

## Deployment and verification

Published on InfinityFree over HTTPS. The public revision was tested in a browser on seven pages across all three languages. At a 375 px viewport, no page showed horizontal overflow in any tested language.

- [Browser test results](docs/tests.csv)
- [Deployment notes](docs/06_deployment.md)

The portfolio has no sign-in or contact form. Its contact links open public profiles, and the browser stores the selected language preference.

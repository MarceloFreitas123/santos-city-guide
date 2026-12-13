# Santos City Guide

A front-end city guide website about **Santos, Brazil**, built for the CPU4104 Web Development
summative assessment (S1). It uses only **HTML, CSS and JavaScript (DOM manipulation)** –
no frameworks, libraries or backend.

## How to run the project

1. Download or clone this repository.
2. Open the folder in **Visual Studio Code**.
3. Right-click `pages/index.html` and choose **Open with Live Server**
   (or double-click `pages/index.html` to open it in Google Chrome).

No installation is needed.

## Folder structure

```
santos-city-guide/
├── pages/
│   ├── index.html         Home page (hero banner, featured attractions)
│   ├── attractions.html   9 attraction cards, search, filter, details, favourites
│   ├── favourites.html    My Places – saved attractions and total
│   ├── about.html         About the city of Santos
│   └── contact.html       Enquiry form with validation
├── css/
│   └── style.css          Mobile-first styles + tablet/desktop media queries
├── js/
│   └── script.js          All JavaScript (DOM manipulation)
├── media/
│   └── images/            Images used on the website
├── evidence/              Lighthouse screenshots (Problem1.png, Fix1.png, ...)
└── README.md
```

## Features

- **Responsive design** – mobile first, with breakpoints at 720px (tablet) and 1000px (desktop).
- **Burger menu** on mobile and tablet.
- **Image rotator** on the home page (`setInterval`, click to change image).
- **Search** attractions by name or keyword.
- **Filter** attractions by category (Landmark, Museum, Nature, Culture, Food).
- **View Details** button shows and hides extra information.
- **Favourites / My Places** – add and remove attractions; the total updates on every page.
  The list is saved with `localStorage`, so it stays when the user changes page.
- **Form validation** on the contact page.
- **Accessibility** – semantic HTML, `alt` text, labels, `lang="en"`, focus outlines,
  ARIA attributes (`aria-expanded`, `aria-pressed`, `aria-current`).
- **SEO** – unique titles, meta descriptions and Open Graph tags on every page.

## Testing

Pages were tested in Google Chrome (Developer Tools device view) and audited with Lighthouse.
Before/after screenshots are in the `evidence` folder.

## Image credits

Photos marked below come from Wikimedia Commons and are used under their free licences.
All photos were resized and/or cropped for this website.

| File | Source (Wikimedia Commons) | Author | Licence |
|------|----------------------------|--------|---------|
| praia-gonzaga.jpg | [Foto da Praia de Gonzaga, Santos](https://commons.wikimedia.org/wiki/File:Foto_da_Praia_de_Gonzaga,_Santos.jpg) | VictorAyabe | CC0 |
| praia-de-santos-capa.jpg | [Praia de Santos - SP](https://commons.wikimedia.org/wiki/File:Praia_de_Santos_-_SP.JPG) | Mayra Pavanello Munerato | CC BY-SA 3.0 |
| praia-santos-movimento.jpg | [Populares na praia de Santos](https://commons.wikimedia.org/wiki/File:Populares_na_praia_de_Santos.jpg) | Guilhermeguerraoc | CC BY-SA 4.0 |
| ponta-da-praia-noite.jpg | [Santos, SP - Ponta da Praia](https://commons.wikimedia.org/wiki/File:Santos,_SP_-_Ponta_da_Praia.jpg) | Rafael Rodrigues | CC BY-SA 3.0 |
| praia-santos-ginastica.jpg | [Santos-5 (37575791350)](https://commons.wikimedia.org/wiki/File:Santos-5_(37575791350).jpg) | Otávio Nogueira | CC BY 2.0 |
| farol-canal-6.jpg | [Playground e Farol próximo ao Canal 6](https://commons.wikimedia.org/wiki/File:Playground_e_Farol_pr%C3%B3ximo_ao_Canal_6_-_panoramio.jpg) | Emilio Pechini | CC BY 3.0 |
| bolsa-do-cafe.jpg | [Bolsa do Café em Santos](https://commons.wikimedia.org/wiki/File:Bolsa_do_Caf%C3%A9_em_Santos.jpg) | Joalpe | CC BY-SA 4.0 |
| santos-benfica-1962.jpg | [Santos and Benfica teams, Intercontinental Cup 1962](https://commons.wikimedia.org/wiki/File:Santos_and_benfica_teams_intercontinental_cup_1962.jpg) | Unknown author | Public domain |
| surfe-brasileiro.jpg | [000 Surfe Brasileiro](https://commons.wikimedia.org/wiki/File:000_Surfe_Brasileiro.jpg) | Auréola | CC BY-SA 3.0 |
| escudo-santos-fc.png | Santos FC | © Santos Futebol Clube | Trademark – used for educational purposes only |
| praia-aparecida.jpg | | | |
| vila-belmiro.jpg | | | |
| monte-serrat.jpg | | | |
| aquarium.jpg | | | |
| fish-market.jpg | | | |
| orchid-garden.jpg | | | |
| tourist-tram.jpg | | | |
| leaning-buildings.jpg | | | |

## Author

Marcelo Freitas – CPU4104 Web Development, Global Banking School

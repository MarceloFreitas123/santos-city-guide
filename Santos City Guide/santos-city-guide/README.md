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
- **Simple analytics** – a page visit counter saved with `localStorage`; the footer shows
  how many times the visitor has opened each page.
- **Favicon** – a small SVG icon in the site colours, shown in the browser tab.

## Testing

Pages were tested in Google Chrome (Developer Tools device view) and audited with Lighthouse.
All pages pass the W3C HTML and CSS validators with no errors.
Before/after screenshots are in the `evidence` folder.

| Screenshot | What it shows |
|------------|---------------|
| Problem1.png | Best Practices 96 – "Browser errors were logged to the console": `favicon.ico` returned 404. |
| Problem1-overview.png | Lighthouse scores before the fix (100 / 100 / 96 / 100). |
| Fix1.png | After adding `favicon.svg` and a `<link rel="icon">` to every page: 100 / 100 / 100 / 100. |

The Accessibility score was already 100 on the first audit, because the pages were built with
semantic HTML, `alt` text, form labels, ARIA attributes, visible focus outlines and good colour contrast.

## Image credits

All photos come from Wikimedia Commons and are used under their free licences.
All photos were resized and/or cropped for this website.

| File | Source (Wikimedia Commons) | Author | Licence |
|------|----------------------------|--------|---------|
| praia-gonzaga.jpg | https://commons.wikimedia.org/wiki/File:Foto_da_Praia_de_Gonzaga,_Santos.jpg | VictorAyabe | CC0 1.0 |
| praia-de-santos-capa.jpg | https://commons.wikimedia.org/wiki/File:Praia_de_Santos_-_SP.JPG | Mayra Pavanello Munerato | CC BY-SA 3.0 |
| praia-santos-movimento.jpg | https://commons.wikimedia.org/wiki/File:Populares_na_praia_de_Santos.jpg | Guilhermeguerraoc | CC BY-SA 4.0 |
| ponta-da-praia-noite.jpg | https://commons.wikimedia.org/wiki/File:Santos,_SP_-_Ponta_da_Praia.jpg | Rafael Rodrigues | CC BY-SA 3.0 |
| praia-santos-ginastica.jpg | https://commons.wikimedia.org/wiki/File:Santos-5_(37575791350).jpg | Otávio Nogueira | CC BY 2.0 |
| farol-canal-6.jpg | https://commons.wikimedia.org/wiki/File:Playground_e_Farol_pr%C3%B3ximo_ao_Canal_6_-_panoramio.jpg | Emilio Pechini | CC BY 3.0 |
| bolsa-do-cafe.jpg | https://commons.wikimedia.org/wiki/File:Bolsa_do_Caf%C3%A9_em_Santos.jpg | Joalpe | CC BY-SA 4.0 |
| santos-benfica-1962.jpg | https://commons.wikimedia.org/wiki/File:Santos_and_benfica_teams_intercontinental_cup_1962.jpg | Unknown (Brazilian National Archives) | Public domain |
| surfe-brasileiro.jpg | https://commons.wikimedia.org/wiki/File:000_Surfe_Brasileiro.jpg | Auréola | CC BY-SA 3.0 |
| escudo-santos-fc.png | https://commons.wikimedia.org/wiki/File:Santos_Futebol_Clube_logo_(with_two_stars_and_a_golden_crown).svg | Santos Futebol Clube | Public domain (trademark of Santos FC) |
| praia-aparecida.jpg | https://commons.wikimedia.org/wiki/File:Aparecida,_Santos_-_SP,_Brazil_-_panoramio_(1).jpg | enioprado | CC BY-SA 3.0 |
| vila-belmiro.jpg | https://commons.wikimedia.org/wiki/File:Foto-ROGERIO_CASSIMIRO_estadio_urbano_caldeira_SANTOS_SP-0330_(26033616037).jpg | Rogério Cassimiro / MTur Destinos | Public domain |
| monte-serrat.jpg | https://commons.wikimedia.org/wiki/File:At_Santos,_Brazil_2017_233.jpg | Mike Peel (www.mikepeel.net) | CC BY-SA 4.0 |
| aquarium.jpg | https://commons.wikimedia.org/wiki/File:Fachadado_Aquario_de_Santos.jpg | Santista1982 | Public domain |
| fish-market.jpg | https://commons.wikimedia.org/wiki/File:Deck_dos_Pescadores_da_Ponta_da_Praia_-_panoramio.jpg | Emilio Pechini | CC BY 3.0 |
| orchid-garden.jpg | https://commons.wikimedia.org/wiki/File:Orquid%C3%A1rio_Municipal_de_Santos_(36704737395).jpg | Sasha India | CC BY 2.0 |
| tourist-tram.jpg | https://commons.wikimedia.org/wiki/File:Bonde_de_Santos_e_o_Museu_Pel%C3%A9_-_panoramio.jpg | Emilio Pechini | CC BY 3.0 |
| leaning-buildings.jpg | https://commons.wikimedia.org/wiki/File:SantosLeaningHouses2.JPG | Elgaard | CC BY-SA 3.0 |

## Author

Marcelo Freitas – CPU4104 Web Development, Global Banking School

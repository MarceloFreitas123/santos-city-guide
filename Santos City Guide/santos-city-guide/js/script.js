/* ==========================================================
   Santos City Guide - script.js
   DOM manipulation only (no libraries).
   This file is loaded on every page with "defer", so the
   DOM is ready when the code runs (Week 4 Session 1).
   ========================================================== */


/* ---------- 1. Burger menu (all pages) ---------- */
const burger = document.querySelector('.burger');
const nav = document.querySelector('nav');

burger.addEventListener('click', () => {
  nav.classList.toggle('open');

  // tell screen readers if the menu is open or closed
  if (nav.classList.contains('open')) {
    burger.setAttribute('aria-expanded', 'true');
    burger.setAttribute('aria-label', 'Close menu');
  } else {
    burger.setAttribute('aria-expanded', 'false');
    burger.setAttribute('aria-label', 'Open menu');
  }
});


/* ---------- 2. Favourites - saved in the browser (localStorage) ----------
   localStorage keeps the list when the user changes page.
   It can only store text, so we use JSON.stringify / JSON.parse. */

function getFavourites() {
  const saved = localStorage.getItem('santosFavourites');
  if (saved === null) {
    return []; // nothing saved yet - empty array
  }
  return JSON.parse(saved);
}

function saveFavourites(favourites) {
  localStorage.setItem('santosFavourites', JSON.stringify(favourites));
  updateFavCount();
}

// Update every <span class="favCount"> on the page with the total
function updateFavCount() {
  const total = getFavourites().length;
  const counters = document.querySelectorAll('.favCount');
  counters.forEach(counter => {
    counter.innerText = total;
  });
}

// Check if an attraction is already saved
function isFavourite(id) {
  const favourites = getFavourites();
  return favourites.some(place => place.id === id);
}

function removeFavourite(id) {
  const favourites = getFavourites();
  const newList = favourites.filter(place => place.id !== id);
  saveFavourites(newList);
}

// show the right total when any page loads
updateFavCount();


/* ---------- 3. Home page - image rotator (Week 4 Session 2) ---------- */
const myImages = document.getElementById('myImages');

if (myImages) {
  let imageAr = [
    '../media/images/praia-gonzaga.jpg',
    '../media/images/praia-de-santos-capa.jpg',
    '../media/images/praia-santos-movimento.jpg',
    '../media/images/ponta-da-praia-noite.jpg',
    '../media/images/praia-santos-ginastica.jpg'
  ];
  let currentIndex = 0;

  function chgImage() {
    // go to the next image, back to 0 at the end of the array
    currentIndex++;
    if (currentIndex >= imageAr.length) {
      currentIndex = 0;
    }
    myImages.setAttribute('src', imageAr[currentIndex]);
  }

  let intervalId = setInterval(chgImage, 4000);

  // clicking the image moves to the next one and restarts the timer
  myImages.addEventListener('click', () => {
    chgImage();
    clearInterval(intervalId);
    intervalId = setInterval(chgImage, 4000);
  });
}


/* ---------- 4. Attractions page ---------- */
const cards = document.querySelectorAll('.card[data-category]');

// 4a. View Details button - show / hide extra information
const detailsButtons = document.querySelectorAll('.detailsBtn');

detailsButtons.forEach(button => {
  button.addEventListener('click', (ev) => {
    const card = ev.target.closest('.card');
    const details = card.querySelector('.details');

    if (details.hidden) {
      details.hidden = false;
      ev.target.innerText = 'Hide Details';
      ev.target.setAttribute('aria-expanded', 'true');
    } else {
      details.hidden = true;
      ev.target.innerText = 'View Details';
      ev.target.setAttribute('aria-expanded', 'false');
    }
  });
});

// 4b. Add to favourites / Remove button
const favButtons = document.querySelectorAll('.favBtn');

// change how the button looks depending on saved / not saved
function showFavState(button, saved) {
  if (saved) {
    button.innerText = 'Remove from favourites';
    button.classList.add('saved');
    button.setAttribute('aria-pressed', 'true');
  } else {
    button.innerText = 'Add to favourites';
    button.classList.remove('saved');
    button.setAttribute('aria-pressed', 'false');
  }
}

favButtons.forEach(button => {
  const card = button.closest('.card');
  const id = card.id;

  // when the page loads, show if this place is already saved
  showFavState(button, isFavourite(id));

  button.addEventListener('click', () => {
    if (isFavourite(id)) {
      removeFavourite(id);
      showFavState(button, false);
    } else {
      // read the information from the card in the DOM
      const place = {
        id: id,
        name: card.querySelector('h3').innerText,
        category: card.querySelector('.category').innerText,
        location: card.querySelector('.location').innerText,
        image: card.querySelector('img').getAttribute('src')
      };
      const favourites = getFavourites();
      favourites.push(place);
      saveFavourites(favourites);
      showFavState(button, true);
    }
  });
});

// 4c. Search and category filter
const searchBox = document.getElementById('searchBox');
const filterButtons = document.querySelectorAll('.filterBtn');
const resultsMsg = document.getElementById('resultsMsg');
let currentCategory = 'all';

function filterAttractions() {
  const searchText = searchBox.value.trim().toLowerCase();
  let shown = 0;

  cards.forEach(card => {
    const cardText = card.textContent.toLowerCase();
    const matchesCategory = currentCategory === 'all' || card.dataset.category === currentCategory;
    const matchesSearch = cardText.includes(searchText);

    if (matchesCategory && matchesSearch) {
      card.hidden = false;
      shown++;
    } else {
      card.hidden = true;
    }
  });

  if (shown === 0) {
    resultsMsg.innerText = 'No attractions found. Try another word or category.';
  } else {
    resultsMsg.innerText = 'Showing ' + shown + ' attraction(s).';
  }
}

if (searchBox) {
  searchBox.addEventListener('input', filterAttractions);

  filterButtons.forEach(button => {
    button.addEventListener('click', (ev) => {
      // move the "active" class to the clicked button
      filterButtons.forEach(btn => btn.classList.remove('active'));
      ev.target.classList.add('active');

      currentCategory = ev.target.dataset.category;
      filterAttractions();
    });
  });

  filterAttractions();
}


/* ---------- 5. Favourites / My Places page ---------- */
const favList = document.getElementById('favList');
const emptyMsg = document.getElementById('emptyMsg');

function showFavourites() {
  const favourites = getFavourites();
  favList.innerHTML = ''; // clear the list before drawing it again

  if (favourites.length === 0) {
    emptyMsg.hidden = false;
  } else {
    emptyMsg.hidden = true;
  }

  favourites.forEach(place => {
    const article = document.createElement('article');
    article.classList.add('card');
    article.innerHTML = `
      <img src="${place.image}" alt="${place.name}" class="resize-img">
      <div class="card-body">
        <h3>${place.name}</h3>
        <p class="category">${place.category}</p>
        <p class="location">${place.location}</p>
        <div class="card-buttons">
          <a href="attractions.html#${place.id}" class="btn">View Details</a>
          <button class="btn removeBtn" data-id="${place.id}">Remove</button>
        </div>
      </div>`;
    favList.appendChild(article);
  });

  // add a click event to every Remove button
  const removeButtons = document.querySelectorAll('.removeBtn');
  removeButtons.forEach(button => {
    button.addEventListener('click', (ev) => {
      removeFavourite(ev.target.dataset.id);
      showFavourites(); // draw the list again
    });
  });
}

if (favList) {
  showFavourites();
}


/* ---------- 6. About page - show / hide visitor tips ---------- */
const tipsBtn = document.getElementById('tipsBtn');
const visitorTips = document.getElementById('visitorTips');

if (tipsBtn) {
  tipsBtn.addEventListener('click', () => {
    visitorTips.hidden = !visitorTips.hidden;

    if (visitorTips.hidden) {
      tipsBtn.innerText = 'Show visitor tips';
      tipsBtn.setAttribute('aria-expanded', 'false');
    } else {
      tipsBtn.innerText = 'Hide visitor tips';
      tipsBtn.setAttribute('aria-expanded', 'true');
    }
  });
}


/* ---------- 7. Contact page - form validation (Week 4 Session 2) ---------- */
const form = document.getElementById('contactForm');

if (form) {
  form.addEventListener('submit', (ev) => {
    ev.preventDefault(); // stop the page from reloading

    const nameInput = document.getElementById('yourName');
    const emailInput = document.getElementById('yourEmail');
    const messageInput = document.getElementById('yourMessage');
    const errMsg = document.getElementById('errMsg');
    const thankYouMsg = document.getElementById('thankYouMsg');

    if (nameInput.value.trim() === '') {
      errMsg.innerText = 'Name is required!';
      nameInput.focus();
    } else if (!emailInput.value.includes('@') || !emailInput.value.includes('.')) {
      errMsg.innerText = 'Please enter a valid email address.';
      emailInput.focus();
    } else if (messageInput.value.trim().length < 10) {
      errMsg.innerText = 'Your message must have at least 10 characters.';
      messageInput.focus();
    } else {
      // everything is OK
      errMsg.innerText = '';
      form.hidden = true;
      thankYouMsg.hidden = false;
    }
  });
}


/* ---------- 8. Simple analytics - page visit counter (all pages) ----------
   Counts how many times each page was opened in this browser.
   The numbers are saved in localStorage as an object, for example
   { "index.html": 3, "attractions.html": 5 }. */

function getPageViews() {
  const saved = localStorage.getItem('santosPageViews');
  if (saved === null) {
    return {}; // nothing saved yet - empty object
  }
  return JSON.parse(saved);
}

// the file name of the current page, e.g. "about.html"
let pageName = window.location.pathname.split('/').pop();
if (pageName === '') {
  pageName = 'index.html';
}

// add 1 to the counter of this page and save it again
const pageViews = getPageViews();
pageViews[pageName] = (pageViews[pageName] || 0) + 1;
localStorage.setItem('santosPageViews', JSON.stringify(pageViews));

// show the result in the footer
const copyright = document.querySelector('.copyright');

if (copyright) {
  const visitsMsg = document.createElement('p');
  visitsMsg.classList.add('visits');
  visitsMsg.innerText = 'You have visited this page ' + pageViews[pageName] + ' time(s).';
  copyright.appendChild(visitsMsg);
}

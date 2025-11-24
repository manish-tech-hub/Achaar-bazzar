document.addEventListener('DOMContentLoaded', () => {
    const hamburger = document.querySelector('.hamburger');
    const hamburgerClose = document.getElementById('hamburger-close');
    const mobileNav = document.querySelector('.nav-links-mobile');

    function toggleMenu() {
        mobileNav.classList.toggle('active');          // show/hide mobile nav
        hamburger.classList.toggle('active');          // hide hamburger spans
        hamburgerClose.classList.toggle('active');     // show/hide X image
    }

    hamburger.addEventListener('click', toggleMenu);
    hamburgerClose.addEventListener('click', toggleMenu);
});

const btn = document.querySelector('.search-btn');
const searchForm = document.querySelector('.search-form');

btn.addEventListener('click', (e) => {
    e.stopPropagation(); //it prevents closing immediately
    searchForm.classList.toggle('active');
});

// Close search form when clicking outside
document.addEventListener('click', (e) => {
    if (!searchForm.contains(e.target) && !btn.contains(e.target)) {
        searchForm.classList.remove('active');
    }
});
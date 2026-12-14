const siteHeader = document.querySelector("header");

if (siteHeader) {
    const updateStickyHeader = () => {
        siteHeader.classList.toggle("sticky", window.scrollY > 0);
    };

    window.addEventListener("scroll", updateStickyHeader, { passive: true });
    updateStickyHeader();
}

const main = document.querySelector('main');
const links = [...document.querySelector('a')];
const transitionDiv = document.querySelector('.transition_div');

links.forEach(link => {
    el.preventDefault();
    const url = e
})

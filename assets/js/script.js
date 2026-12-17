

const siteHeader = document.querySelector("header");

if (siteHeader) {
    const updateStickyHeader = () => {
        siteHeader.classList.toggle("sticky", window.scrollY > 0);
    };

    window.addEventListener("scroll", updateStickyHeader, { passive: true });
    updateStickyHeader();
}


/* TRANSITION
const main = document.querySelector('main');
const links = document.querySelectorAll('a');
const transitionDiv = document.querySelector('.transition_div');

links.forEach(link => {
    link.addEventListener('click', async e =>{
        e.preventDefault();
        const url = e.target.href;
        startTransition(url);
        const pathname = new URL(url).pathname;
        history.pushState(null, '', pathname);
    });
});

window.addEventListener('popstate', e =>{
    const url = window.location.pathname;
    startTransition(url);
});

const startTransition = async (url) => {
    const html = await fetch (url);
    const htmlString = await html.text();
    const parser = new DOMParser();
    const parsedhtml = parser.parseFromString(htmlString, 'text/html').querySelector('main')

    main.classList.add('hidden');

    main.addEventListener('transitionend', () =>{
        main.innerHTML = parsedhtml.innerHTML;
        main.classList.remove('hidden');
    }, {once:true});
}
*/

const carousselGroupe = document.querySelector(".caroussel-groupe");
if (carousselGroupe) {
    const copie = carousselGroupe.cloneNode(true);
    copie.setAttribute("aria-hidden", "true");
    carousselGroupe.parentElement.append(copie);
}

// RETOUR EN HAUT
document.querySelectorAll(".retour-haut").forEach((bouton) => {
    bouton.addEventListener("click", (event) => {
        event.preventDefault();
        window.scrollTo({
            top: 0,
            left: 0,
            behavior: "smooth"
        });
        history.replaceState(null, "", window.location.pathname);
    });
});

// MENU BURGER
const menuBurger = document.querySelector('.menu-burger');
const menuBurgerMobile = document.querySelector('.menu-burger-mobile');

if (menuBurger && menuBurgerMobile) {
    menuBurger.addEventListener('click', () => {
        menuBurger.classList.toggle('active');
        menuBurgerMobile.classList.toggle('active');
    });
}
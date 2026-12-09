const siteHeader = document.querySelector("header");

if (siteHeader) {
    const updateStickyHeader = () => {
        siteHeader.classList.toggle("sticky", window.scrollY > 0);
    };

    window.addEventListener("scroll", updateStickyHeader, { passive: true });
    updateStickyHeader();
}

// CAROUSEL

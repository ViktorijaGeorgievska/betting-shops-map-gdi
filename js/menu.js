const menuButton = document.querySelector(".menu-btn");
const navigation = document.querySelector(".site-nav");

// Open or close the menu on click
menuButton.addEventListener("click", () => {
    const isOpen = navigation.classList.toggle("open");

    // Tells screen readers whether the menu is open
    menuButton.setAttribute("aria-expanded", isOpen);
});

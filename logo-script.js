const logo = document.querySelector(".logo");
const logoToggle = logo.querySelector(".logo-toggle");
const socialLinks = logo.querySelectorAll(".status a");

function setMenuOpen(isOpen) {
    logo.classList.toggle("open", isOpen);
    logoToggle.setAttribute("aria-expanded", String(isOpen));
    logoToggle.setAttribute(
        "aria-label",
        isOpen ? "Lotus: hide social links" : "Lotus: show social links",
    );
    // Links can only be reached with Tab while the menu is open
    socialLinks.forEach((link) => (link.tabIndex = isOpen ? 0 : -1));
}

logoToggle.addEventListener("click", () => {
    const isOpen = !logo.classList.contains("open");
    setMenuOpen(isOpen);
    if (isOpen) socialLinks[0].focus();
});

// Close when clicking or tapping anywhere outside the logo
document.addEventListener("pointerdown", (event) => {
    if (!logo.contains(event.target)) setMenuOpen(false);
});

// Close with Escape and return focus to the lotus
logo.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && logo.classList.contains("open")) {
        setMenuOpen(false);
        logoToggle.focus();
    }
});

// Close when keyboard focus leaves the logo (e.g. Tab past the last link)
logo.addEventListener("focusout", (event) => {
    if (event.relatedTarget && !logo.contains(event.relatedTarget)) {
        setMenuOpen(false);
    }
});

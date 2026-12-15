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

// ---------- Auto-Bloom ----------
// Wait 2.5s, bloom and stay bloomed for 7.5s, close for 2.5s, repeat.
const BLOOM_MS = 7500;
const UNBLOOM_MS = 2500;

function cycleBloom(shouldBloom) {
    logo.classList.toggle("bloomed", shouldBloom);
    setTimeout(
        () => cycleBloom(!shouldBloom),
        shouldBloom ? BLOOM_MS : UNBLOOM_MS,
    );
}

// Skip the automatic animation for people who turned on
// "reduce motion" in their system settings (hover still works)
if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    setTimeout(() => cycleBloom(true), UNBLOOM_MS);
}

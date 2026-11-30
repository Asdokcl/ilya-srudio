console.log("ILYA STUDIO: сайт запущен!");

// PORTFOLIO ANIMATION

const cards = document.querySelectorAll(".portfolio-card");

const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting) {
            entry.target.classList.add("show");
            observer.unobserve(entry.target);
        }
    });
}, {
    threshold: 0.2
});

cards.forEach((card, index) => {
    card.style.transitionDelay = `${index * 0.2}s`;
    observer.observe(card);
});
// SECTION ANIMATION

const sections = document.querySelectorAll(
    ".services, .portfolio, .contacts"
);

const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting) {
            entry.target.classList.add("show-section");
            sectionObserver.unobserve(entry.target);
        }
    });
}, {
    threshold: 0.1
});

sections.forEach((section) => {
    sectionObserver.observe(section);
});
// IMAGE MODAL

function openImage(src) {
    const modal = document.getElementById("image-modal");
    const modalImage = document.getElementById("modal-image");

    modalImage.src = src;
    modal.classList.add("active");
}

function closeImage() {
    const modal = document.getElementById("image-modal");
    modal.classList.remove("active");
}
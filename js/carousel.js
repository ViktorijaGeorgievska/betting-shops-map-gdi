// All slides are in one row (track)
const track = document.querySelector(".carousel-track");
const slides = track.children;
let index = 0;

// Move the row to slide i. The remainder (%) returns to the first slide after the last one
function show(i) {
    index = (i + slides.length) % slides.length;
    track.style.transform = `translateX(-${index * 100}%)`;
}

// Arrows
document.querySelector(".next").addEventListener("click", () => show(index + 1));
document.querySelector(".prev").addEventListener("click", () => show(index - 1));

// Next slide every 5 seconds
setInterval(() => show(index + 1), 5000);
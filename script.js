const title = document.querySelector("#typewriter");
const revealElements = document.querySelectorAll(".reveal");
const prefersReducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
).matches;

document.documentElement.classList.add("js-enabled");

function revealTextLines(block) {
    if (prefersReducedMotion || typeof block.animate !== "function") {
        return;
    }

    const range = document.createRange();
    range.selectNodeContents(block);
    const lineTops = new Set(
        Array.from(range.getClientRects(), (rect) => Math.round(rect.top))
    );
    const lineCount = Math.max(lineTops.size, 1);

    block.animate(
        [
            { clipPath: "inset(0 0 100% 0)" },
            { clipPath: "inset(0 0 0 0)" }
        ],
        {
            duration: lineCount * 350,
            easing: `steps(${lineCount}, end)`
        }
    );
}

if (title) {
    title.textContent = "WHAT I'M GRATEFUL FOR";
    revealTextLines(title);
}

function reveal(element) {
    element.classList.add("visible");
    const textBlocks = element.matches("h2, h3, h4, p")
        ? [element]
        : element.querySelectorAll("h2, h3, h4, p");

    textBlocks.forEach(revealTextLines);
}

if ("IntersectionObserver" in window) {
    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                reveal(entry.target);
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.12 });

    revealElements.forEach((element) => revealObserver.observe(element));
} else {
    revealElements.forEach(reveal);
}
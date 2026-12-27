
// Back to Top Button
const topButton = document.createElement("button");

topButton.innerHTML = "&#8593;";
topButton.id = "topButton";
topButton.title = "Back to Top";
topButton.setAttribute("aria-label", "Back to Top");

document.body.appendChild(topButton);

// Scroll to Top
topButton.addEventListener("click", function () {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
});

// Show or Hide Button on Scroll
window.addEventListener("scroll", function () {
    if (window.scrollY > 300) {
        topButton.style.display = "block";
    } else {
        topButton.style.display = "none";
    }
});

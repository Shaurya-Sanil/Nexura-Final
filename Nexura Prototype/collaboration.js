document.addEventListener("DOMContentLoaded", () => {
    // Search functionality
    const searchBar = document.querySelector(".search-bar");

    searchBar.addEventListener("input", (e) => {
        const query = e.target.value.toLowerCase();
        const campaigns = document.querySelectorAll(".campaign-card");

        campaigns.forEach(card => {
            const title = card.querySelector("h2").textContent.toLowerCase();
            card.style.display = title.includes(query) ? "" : "none";
        });
    });
});

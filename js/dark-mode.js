const html = document.documentElement;
const knop = document.getElementById("modus-knop");
const zonIcoon = document.getElementById("zon-icoon");
const maanIcoon = document.getElementById("maan-icoon");
function zetModus(donker) {
    html.classList.toggle("dark", donker);
    if (zonIcoon && maanIcoon) {
        zonIcoon.classList.toggle("hidden", !donker);
        maanIcoon.classList.toggle("hidden", donker);
    }
}
const bewaard = localStorage.getItem("modus");
const toestelIsDonker =
    window.matchMedia("(prefers-color-scheme: dark)").matches;
const startModus = bewaard !== null
    ? bewaard === "dark"
    : toestelIsDonker;
zetModus(startModus);
if (knop) {
    knop.addEventListener("click", function () {
        const donker = !html.classList.contains("dark");
        zetModus(donker);
        localStorage.setItem(
            "modus",
            donker ? "dark" : "light"
        );
    });
}

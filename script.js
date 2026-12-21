const widthText = document.getElementById("width");
const heightText = document.getElementById("height");
const widthUnit = document.getElementById("width-unit");
const heightUnit = document.getElementById("height-unit");
const note = document.getElementById("unit-note");
const buttons = document.querySelectorAll(".unit-buttons button");

let currentUnit = "px";

const notes = {
    "px": "Pixels: the raw size of the window's viewport.",
    "em": "em: pixels divided by the page's font size.",
    "rem": "rem: pixels divided by the root (html) font size.",
    "%": "%: the window's size as a percentage of your whole screen."
};

function updateSize() {
    // clientWidth / clientHeight of the <html> element = visible window size in px
    const width = document.documentElement.clientWidth;
    const height = document.documentElement.clientHeight;

    let w = width;
    let h = height;

    if (currentUnit === "em") {
        // font size of the body (usually 16px)
        const emSize = parseFloat(getComputedStyle(document.body).fontSize);
        w = width / emSize;
        h = height / emSize;
    } else if (currentUnit === "rem") {
        // font size of the root <html> element (usually 16px)
        const remSize = parseFloat(getComputedStyle(document.documentElement).fontSize);
        w = width / remSize;
        h = height / remSize;
    } else if (currentUnit === "%") {
        // compare the window to the full screen size
        w = (width / screen.width) * 100;
        h = (height / screen.height) * 100;
    }

    const decimals = currentUnit === "px" ? 0 : 2;
    widthText.textContent = w.toFixed(decimals);
    heightText.textContent = h.toFixed(decimals);
    widthUnit.textContent = currentUnit;
    heightUnit.textContent = currentUnit;
}

window.addEventListener("resize", updateSize);

buttons.forEach(function (button) {
    button.addEventListener("click", function () {
        currentUnit = button.dataset.unit;

        buttons.forEach(function (b) {
            b.classList.remove("active");
        });
        button.classList.add("active");

        note.textContent = notes[currentUnit];
        updateSize();
    });
});

updateSize();

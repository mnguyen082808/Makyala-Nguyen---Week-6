// grab the elements we will update
const widthText = document.getElementById("width");
const heightText = document.getElementById("height");
const widthUnit = document.getElementById("width-unit");
const heightUnit = document.getElementById("height-unit");
const note = document.getElementById("unit-note");
const buttons = document.querySelectorAll(".unit-buttons button");

// the unit currently shown (starts as pixels)
let currentUnit = "px";

// short explanations shown under the buttons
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

    // pixels are whole numbers, the other units get 2 decimals
    const decimals = currentUnit === "px" ? 0 : 2;
    widthText.textContent = w.toFixed(decimals);
    heightText.textContent = h.toFixed(decimals);
    widthUnit.textContent = currentUnit;
    heightUnit.textContent = currentUnit;
}

// update every time the window is resized
window.addEventListener("resize", updateSize);

// unit buttons: switch the unit and re-draw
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

// show the size as soon as the page loads
updateSize();

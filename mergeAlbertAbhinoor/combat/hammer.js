let hammerLevel = 1;
let hammerDamage = 1;
let hammerCost = 50;

const hammerLabel = document.getElementById("hammer-label");
const hammerIcon = document.getElementById("hammer-icon");

function updateHammerCursor() {
    document.body.classList.remove("hammer-cursor");
    document.body.classList.remove("hammer-cursor-2");
    document.body.classList.remove("hammer-cursor-3");

    if (hammerSelected) {
        if (hammerLevel == 1) {
            document.body.classList.add("hammer-cursor");
        }
        else if (hammerLevel == 2) {
            document.body.classList.add("hammer-cursor-2");
        }
        else if (hammerLevel == 3) {
            document.body.classList.add("hammer-cursor-3");
        }
    }
}

// remove upgraded cursors when other buttons are clicked
document.querySelector("#seed button").addEventListener("click", () => {
    document.body.classList.remove("hammer-cursor-2", "hammer-cursor-3");
});
document.querySelector("#wateritem button").addEventListener("click", () => {
    document.body.classList.remove("hammer-cursor-2", "hammer-cursor-3");
});
document.querySelector("#fertilizeritem button").addEventListener("click", () => {
    document.body.classList.remove("hammer-cursor-2", "hammer-cursor-3");
});
document.querySelector("#pesticideitem button").addEventListener("click", () => {
    document.body.classList.remove("hammer-cursor-2", "hammer-cursor-3");
});

// upgrade hammer when clicking the label
hammerLabel.addEventListener("click", () => {
    if (hammerLevel < 3 && parseInt(money.innerHTML) >= hammerCost) {
        changeMoney(-hammerCost);
        play_requested(use);
        hammerLevel++;

        if (hammerLevel == 2) {
            hammerDamage = 2;
            hammerCost = 100;
            hammerIcon.src = "/mergeAlbertAbhinoor/ActualDrawings/hammerUpgrade2.png";
            hammerLabel.innerHTML = "upgrade: 100$";
        }
        else if (hammerLevel == 3) {
            hammerDamage = 5;
            hammerIcon.src = "/mergeAlbertAbhinoor/ActualDrawings/hammerUpgrade3.png";
            hammerLabel.innerHTML = "MAX";
        }

        updateHammerCursor();
    }
});
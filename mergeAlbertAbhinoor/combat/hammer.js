let hammerLevel = 1;
let hammerCost = 50;
// Grab the upgrade text label and hammer icon image from the side menu
const hammerLabel = document.getElementById("hammer-label");
const hammerIcon = document.getElementById("hammer-icon");
// Update the mouse cursor image to match the player's current hammer level
function updateHammerCursor() {
    document.body.classList.remove("hammer-cursor");
    document.body.classList.remove("hammer-cursor-2");
    document.body.classList.remove("hammer-cursor-3");
// Apply the matching cursor class only if the hammer is currently equipped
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
// Only upgrade if the hammer isn't maxed out yet and the player can afford it
    if (hammerLevel < 3 && parseInt(money.innerHTML) >= hammerCost) {
        changeMoney(-hammerCost);
        play_requested(use);
        hammerLevel++;
// Level 2 upgrade: increase next upgrade cost to 100$ and swap the shop icon
        if (hammerLevel == 2) {
            hammerCost = 100;
            hammerIcon.src = "/mergeAlbertAbhinoor/ActualDrawings/hammerUpgrade2.png";
            hammerLabel.innerHTML = "upgrade: 100$";
        }// Level 3 upgrade (MAX): swap to the final icon and show "MAX" on the label
        else if (hammerLevel == 3) {
            hammerIcon.src = "/mergeAlbertAbhinoor/ActualDrawings/hammerUpgrade3.png";
            hammerLabel.innerHTML = "MAX";
        }
        // Refresh the mouse cursor right away if the hammer is currently in hand
        updateHammerCursor();
    }
});
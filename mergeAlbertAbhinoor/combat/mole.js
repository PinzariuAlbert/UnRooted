// Track which tile each mole type is currently on and their hit points
let currMoleTile;
let currMole1Tile;
let currMole2Tile;
let currMole5Tile;
let mole2HP =0;
let mole5HP =0;

//hammer button and switch off all other farming tools
let hammerSelected = false;

document.querySelector("#hammeritem button").addEventListener("click", () => {
    hammerSelected = !hammerSelected;
    if (hammerSelected) {
        seedSelected = false;
        fertilizerSelected = false;
        pesticideSelected = false;
        waterSelected = false;
        document.body.classList.remove("seed-cursor");
        document.body.classList.remove("water-cursor");
        document.body.classList.remove("pesticide-cursor");
        document.body.classList.remove("fertilizer-cursor");
    }
    updateHammerCursor();
});

// Start the game once the page finishes loading
window.onload = function() {
    setGame();
}
function setGame() {
    //set up the grid in html
    for (let i = 0; i < 21; i++) { //i goes from 0 to 20, stops at 21
        //<div id="0-20"></div>
        let tile = document.createElement("div");
        tile.id = i.toString();
        tile.addEventListener("click", selectTile, true);// so pesticide works over planted wheat
        tile.addEventListener("click",item_on_tile);

        //this is how i think we should store how many more times the tile will stay watered/fertilized/etc
        //dataset basically makes a custom tag in each element that we can use however we want. you can check it out with inspect in the web-page
        tile.dataset.watered="0";
        tile.dataset.fertilized="0";
        tile.dataset.pesticide = "0";

        document.getElementById("board").appendChild(tile);//make the plot show on screan
    }
      setInterval(setMole, 2500); // 1000 miliseconds = 1 second, every 1 second call setMole
      setInterval(setMole1, 30000);
      setInterval(mole2heart, 3000); // 2000 miliseconds = 2 seconds, every 2 second call mole2HP
      setInterval(mole5heart, 5000);
}

//if the mole is on the tile after 2 sec it eat the wheat (hopefully works???)
function eatwheat(tile, moleElement) {
    setTimeout(() => {
        //only if the mole wasn't wacked or moved away yet
        if (tile.contains(moleElement)){
            let wheat = tile.querySelector('.wheat');
            if (wheat) {
                wheat.remove();
                play_requested(kill);
            }
        }
        
    }, 2000);

}

function getRandomTile() {
    //math.random --> 0-1 --> (0-1) * 21 = (0-21) --> round down to (0-20) integers
    let num = Math.floor(Math.random() * 21);
    return num.toString();
}
//Prevent moles from spawning on pesticide-protected plots and not over lapping
function isTileOccupied(nun) {
        let tile = document.getElementById(nun);
    if (tile && parseInt(tile.dataset.pesticide) > 0) {
        return true;
    }

    return (currMoleTile && currMoleTile.id == nun) ||
    (currMole1Tile && currMole1Tile.id == nun) ||
    (currMole2Tile && currMole2Tile.id == nun) ||
    (currMole5Tile && currMole5Tile.id == nun);
}

function setMole() {
    if (currMoleTile) {
        currMoleTile.querySelector(".mole")?.remove(); // Deletes ONLY the old mole, wheat stays safe!
        currMoleTile = null;// empity
    }
    let mole = document.createElement("img");
    mole.src = "/mergeAlbertAbhinoor/ActualDrawings/mole-Recovered.png";
    mole.className = "mole";

    let num = getRandomTile();
    if (isTileOccupied(num)) {
        return;
    }
    currMoleTile = document.getElementById(num);
    currMoleTile.appendChild(mole);
    eatwheat(currMoleTile, mole);
}

function setMole1() {
    if (currMole1Tile) {
        currMole1Tile.querySelector(".mole")?.remove(); // Deletes ONLY the mole, wheat stays safe!
        currMole1Tile = null;
    }
    let mole1 = document.createElement("img");
    mole1.src = "/mergeAlbertAbhinoor/ActualDrawings/mole-golden.png";
    mole1.className = "mole";

    let num = getRandomTile();
    if (isTileOccupied(num)) {
        return;
    }
    currMole1Tile = document.getElementById(num);
    currMole1Tile.appendChild(mole1);
    eatwheat(currMole1Tile, mole1);

    // golden mole disappears after 2.5 seconds if not whacked
    setTimeout(() => {
        if (currMole1Tile && currMole1Tile.contains(mole1)) {
            mole1.remove();
            currMole1Tile = null;
        }
    }, 2500);

}

function mole2heart() {
    if (currMole2Tile) {
        currMole2Tile.querySelector(".mole")?.remove(); // Deletes ONLY the mole, wheat stays safe!
        currMole2Tile = null;
    }
    let mole2 = document.createElement("img");
    mole2.src = "/mergeAlbertAbhinoor/ActualDrawings/mole-helmet.png";
    mole2.className = "mole"; //Give CSS class so it gets the right size, positioning and z index

    let num = getRandomTile(); // pick a ramdom plot from 0 to 20
    if (isTileOccupied(num)) { // if something is alread on it. it cancel the spawn soo it's doesn't overlap
        return;
    }
    currMole2Tile = document.getElementById(num);//Finds the div matching that random ID and saves it in currMole2Tile.
    currMole2Tile.appendChild(mole2);// Places the helmet mole image inside that plot on the screen.
    mole2HP = 2;
    eatwheat(currMole2Tile, mole2);// eat wheat after 2 sec 
}

function mole5heart() {
        if (currMole5Tile) {
        currMole5Tile.querySelector(".mole")?.remove(); // Deletes ONLY the mole, wheat stays safe!
        currMole5Tile = null;
    }
    let mole5 =document.createElement("img")
    mole5.src ="/mergeAlbertAbhinoor/ActualDrawings/mole5hp.png"
    mole5.className = "mole";

    let num = getRandomTile();
    if (isTileOccupied(num)) {
        return;
    }
    currMole5Tile = document.getElementById(num);
    currMole5Tile.appendChild(mole5);
    mole5HP = 5;
    eatwheat(currMole5Tile, mole5);
}
// Handle pesticide placement, pesticide countdown, and whacking moles
function selectTile() {
    // checks if the player has pesticide in hand, that player have 20$ and if the plot doesn't already have pesticide on that plot
    if (pesticideSelected && parseInt(money.innerHTML) >= 20 && parseInt(this.dataset.pesticide) <= 0) {
        changeMoney(-20); // take 20$
        play_requested(use); // plays the item sound effect
        this.dataset.pesticide = "3"; //set data attribute to 3 so it protected for 3 harventing cycle

        //check if there is a dome already on the plot, if not it creates a new span given it to the pesticide dome css and to draw the glowing green bubble on top on the plot
        if (!this.querySelector(".pesticide-dome")) {
            let dome = document.createElement("span");
            dome.className = "pesticide-dome";
            this.appendChild(dome);
        }

        // scare away any mole already on this plot
        //remove the moles immediately if they were on top of that plot
        this.querySelector(".mole")?.remove();
        if (this == currMoleTile) currMoleTile = null;
        if (this == currMole1Tile) currMole1Tile = null;
        if (this == currMole2Tile) currMole2Tile = null;
        if (this == currMole5Tile) currMole5Tile = null;
        return;
    }

    // count down pesticide uses each time wheat is planted
    if (seedSelected && parseInt(money.innerHTML) >= 15 && !this.querySelector(".wheat")) {
        if (parseInt(this.dataset.pesticide) > 0) {
            this.dataset.pesticide = parseInt(this.dataset.pesticide) - 1;
            if (parseInt(this.dataset.pesticide) <= 0) {
                this.querySelector(".pesticide-dome")?.remove();
            }
        }
    }

    // Only deal combat damage if the hammer is currently equipped
    if (!hammerSelected) return;


    if (this == currMoleTile) { // check is the plot you wacked is the same where the mole is 
        play_requested(hit); // play sound
        currMoleTile.querySelector(".mole")?.remove(); // delete the img
        currMoleTile = null;// let's know no mole is on it for the next mole to spawn
    }
    else if (this == currMole1Tile) {
        play_requested(hit);
        currMole1Tile.querySelector(".mole")?.remove();
        currMole1Tile = null;
        changeMoney(100);// Give 100$
    }
    else if (this == currMole2Tile) {
        play_requested(hit);
        if (hammerLevel >= 2) { // if level 2 it removes the mole in 1 hit 
            mole2HP = 0;
        } else {
            mole2HP--;
        }
        if (mole2HP <= 0) {
            currMole2Tile.querySelector(".mole")?.remove();
            currMole2Tile = null;
        }
    }
    else if (this == currMole5Tile) {
        play_requested(hit);
        if (hammerLevel >= 3) {
            mole5HP = 0;
        }
        else if (hammerLevel == 2) {// if level 2 it take 3 hit
            mole5HP -= 2;
        }
        else {
            mole5HP--;
        }

        if (mole5HP <= 0) {
            currMole5Tile.querySelector(".mole")?.remove();
            currMole5Tile = null;
        }
    }
}
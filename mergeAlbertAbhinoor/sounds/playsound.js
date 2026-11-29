let collect = "sounds/collect_plant.wav"
let hit = "sounds/hammer_hit.wav";
let kill = "sounds/kill_plant.wav";
let use = "sounds/item_use.wav";

function play_requested(requested){
       let sound = new Audio(requested);
	    sound.play();
    }
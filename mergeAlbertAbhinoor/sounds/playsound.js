let collect = "sounds/collect_plant.wav"
let hit = "sounds/hammer_hit.wav";
let kill = "sounds/kill_plant.wav";
let use = "sounds/item_use.wav";
let soundMute = false;
function play_requested(requested){
       if(!soundMute){
       let sound = new Audio(requested);
	    sound.play();
       }
    }
function mute_sounds(){
       soundMute= !soundMute;
}
document.getElementById("sound").addEventListener("click", ()=>{soundMute= !soundMute; /*document.getElementById("sound").style = ""*/})
const menu = document.getElementById("menu");
const arrow = document.getElementById("arrow");
const ending = document.getElementById("ending");
const stay = document.getElementById("staybutton");
let menuOpen = false;
let endingOpen = false;
let ended = false;
function openAnclose(){
    if(menuOpen){
        menu.style.transform = "translateX(-90%)";
        arrow.style.transform = "translateX(-155%)";
        menuOpen=false;
    }
    else{
        menu.style.transform = "translateX(0%)";
        arrow.style.transform = "translateX(67%)";
        menuOpen=true;
    }
}
arrow.addEventListener("click", openAnclose/*stop forgetting to not add ()*/);
function endingShow(){
    if(!ended)
    if(endingOpen){
        ending.style.transform = "translateY(-150%) translateX(60%)";
        endingOpen=false;
        ended = true;
    }
    else{
        ending.style.transform = "translateY(-28%) translateX(60%)";
        endingOpen=true;
    }
}
stay.addEventListener("click", endingShow);
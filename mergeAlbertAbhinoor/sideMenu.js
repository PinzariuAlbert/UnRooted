const menu = document.getElementById("menu");
const arrow = document.getElementById("arrow");
const ending = document.getElementById("ending");
const stay = document.getElementById("staybutton");
const tutorial = document.getElementById("tutorial");
const tutorialMenu = document.getElementById("tutorialMenu");
const storyMenu = document.getElementById("storyMenu");
const storyButton = document.getElementById("storyButton");
const exit = document.getElementById("exit");
document.getElementById("gobutton").addEventListener("click",exitButton);
let menuOpen = false;
let endingOpen = false;
let tutorialOpen = false;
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
        ending.style.transition = "transform 0.4s ease"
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
function tutorialShow(){
    if(tutorialOpen){
        tutorialMenu.style.display = "none";
        tutorialOpen=false;
    }
    else{
        tutorialMenu.style.display = "block";
        tutorialOpen=true;
    }
}
tutorial.addEventListener("click", tutorialShow);
function exitButton(){
    window.location.href = "./testTitle.html";
}
exit.addEventListener("click", exitButton);
function startButton(){
    storyMenu.style.display = "none";
}
storyButton.addEventListener("click", startButton);
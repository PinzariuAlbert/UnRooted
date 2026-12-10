const wheat_stages = ["/mergeAlbertAbhinoor/ActualDrawings/wheat/wheat1.png", "/mergeAlbertAbhinoor/ActualDrawings/wheat/wheat2.png","/mergeAlbertAbhinoor/ActualDrawings/wheat/wheat3.png", "/mergeAlbertAbhinoor/ActualDrawings/wheat/wheat4.png", "/mergeAlbertAbhinoor/ActualDrawings/wheat/wheat5.png"];
const money = document.getElementById("money");
const money_bar = document.getElementById("growing_bar");
let seedSelected = false;
let waterSelected = false;
let fertilizerSelected = false;
let pesticideSelected = false;

async function loadMoney() {
    let response = await fetch("/getMoney");
    let data = await response.json();
    money.innerHTML = data.money + "$";
    money_bar.style.width = data.money / 100 + "%";
}
loadMoney();
document.getElementById("cheating").addEventListener("click", () => {changeMoney(1000);});
//seed button added
document.querySelector("#seed button").addEventListener("click", () => {
    seedSelected = !seedSelected;
    if (seedSelected) {
        hammerSelected = false;
        waterSelected = false;
        pesticideSelected=false;
        fertilizerSelected=false;
        document.body.classList.remove("hammer-cursor");
        document.body.classList.remove("water-cursor");
        document.body.classList.remove("fertilizer-cursor");
        document.body.classList.remove("pesticide-cursor");
    }
    document.body.classList.toggle("seed-cursor", seedSelected);
});
//water and other buttons button added (ty for the code!)
//   we need to make a function with all of these or something.. this is not optimal at all, my bad *crying emoji*
document.querySelector("#wateritem button").addEventListener("click", () => {
    waterSelected = !waterSelected;
    if (waterSelected) {
        hammerSelected = false;
        seedSelected=false;
        pesticideSelected=false;
        fertilizerSelected=false;
        document.body.classList.remove("hammer-cursor");
        document.body.classList.remove("seed-cursor");
        document.body.classList.remove("fertilizer-cursor");
        document.body.classList.remove("pesticide-cursor");
    }
    document.body.classList.toggle("water-cursor", waterSelected);
});
document.querySelector("#fertilizeritem button").addEventListener("click", () => {
    fertilizerSelected = !fertilizerSelected;
    if (fertilizerSelected) {
        hammerSelected = false;
        seedSelected=false;
        pesticideSelected=false;
        waterSelected=false;
        document.body.classList.remove("hammer-cursor");
        document.body.classList.remove("seed-cursor");
        document.body.classList.remove("water-cursor");
        document.body.classList.remove("pesticide-cursor");
    }
    document.body.classList.toggle("fertilizer-cursor", fertilizerSelected);
});
document.querySelector("#pesticideitem button").addEventListener("click", () => {
    pesticideSelected = !pesticideSelected;
    if (pesticideSelected) {
        hammerSelected = false;
        seedSelected=false;
        fertilizerSelected=false;
        waterSelected=false;
        document.body.classList.remove("hammer-cursor");
        document.body.classList.remove("seed-cursor");
        document.body.classList.remove("water-cursor");
        document.body.classList.remove("fertilizer-cursor");
    }
    document.body.classList.toggle("pesticide-cursor", pesticideSelected);
});
// function changeMoney(value){
//     money.innerHTML=`${parseInt(money.innerHTML)+value}`+"$";
//     if(parseInt(money.innerHTML)>=10000){
//         endingShow();
//     }
//     else{
//         money_bar.style.width = parseInt(money.innerHTML)/100 + "%";
//     }
// }
async function changeMoney(amount) {
    let response = await fetch("/changeMoney", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({ amount: amount })
    });
    let data = await response.json();
    if (data.success) {
        money.innerHTML = data.money + "$";
        money_bar.style.width = data.money / 100 + "%";
        if (data.money >= 10000) {
            endingShow();
        }
        return true;
    }
    return false;
}

    // made the planting, watering, fertilizing all in one funtion... i dont know if that is better? i at least think its better to have only one event listener rather than 4
function item_on_tile(){
    if(waterSelected){
        if(parseInt(document.getElementById("money").innerHTML)>=10){
            changeMoney(-10)
            this.style.backgroundImage = `url("/mergeAlbertAbhinoor/ActualDrawings/plotWet.png")`
            this.dataset.watered="3";
            play_requested(use);
        }
    }
    else if(fertilizerSelected){
        if(parseInt(document.getElementById("money").innerHTML)>=15){
            changeMoney(-15);
            this.style.backgroundImage = `url("/mergeAlbertAbhinoor/ActualDrawings/plotFert.png")`
            this.dataset.fertilized="3";
            play_requested(use);
        }
    }
    else if(seedSelected){
        if(parseInt(document.getElementById("money").innerHTML)>=15){
            changeMoney(-15);
            play_requested(use);

    if(!this.querySelector(".wheat")){
    let plant = document.createElement("img");
    plant.src=wheat_stages[0];
    plant.id= "0"
    plant.className="wheat";
    plant.addEventListener("click", collect_Wheat);
    this.appendChild(plant);

    // this is how the plant grows. the interval stops after it reaches the maximum stage.
    var duration = 2000;
    if(this.dataset.watered>"0")
        {
        var growing_interval = setInterval(()=>{
        if(plant.id<="4")
            {
            plant.src=wheat_stages[parseInt(plant.id)];    
            plant.id = `${parseInt(plant.id) + 1}`;
            }
        else clearInterval(growing_interval);
        } , duration/2); 
        }
    else
        {
        var growing_interval = setInterval(()=>{
        if(plant.id<="4"){
            plant.src=wheat_stages[parseInt(plant.id)];    
            plant.id = `${parseInt(plant.id) + 1}`;
        }
        else clearInterval(growing_interval);
        }, duration); //wheat growth time i changed to total 10 sec to test mole eat wheat code
        }
    }
        }
    }
    else return;

    // changes the sprite for if the plot is watered and fertilized
    if(this.dataset.watered>"0" && this.dataset.fertilized>"0")
        this.style.backgroundImage = `url("/mergeAlbertAbhinoor/ActualDrawings/plotAll.png")`
}

function collect_Wheat(event){
    event.stopPropagation();
    if (hammerSelected || seedSelected || fertilizerSelected || pesticideSelected || waterSelected) return; // can harvest only when you have nothing in hand

    if(this.id=="5"){
        if(this.parentNode.dataset.fertilized>"0"){
            //money.innerHTML=`${parseInt(money.innerHTML)+25*1.6}`+"$";
            changeMoney(25*1.6);
            this.parentNode.dataset.fertilized= (parseInt(this.parentNode.dataset.fertilized)-1);
        }
        else changeMoney(25);
        this.parentNode.dataset.watered=(parseInt(this.parentNode.dataset.watered)-1);

        if(parseInt(this.parentNode.dataset.watered)==0 && parseInt(this.parentNode.dataset.fertilized)==0)
            this.parentNode.style.backgroundImage="url(/mergeAlbertAbhinoor/ActualDrawings/plotDry.png)"
        else if (parseInt(this.parentNode.dataset.watered)<=0 && parseInt(this.parentNode.dataset.fertilized)>0)
            this.parentNode.style.backgroundImage="url(/mergeAlbertAbhinoor/ActualDrawings/plotfert.png)"
        else if (parseInt(this.parentNode.dataset.watered)>0 && parseInt(this.parentNode.dataset.fertilized)<=0)
            this.parentNode.style.backgroundImage="url(/mergeAlbertAbhinoor/ActualDrawings/plotwet.png)"
        play_requested(collect);
        this.parentNode.removeChild(this);
    }
}

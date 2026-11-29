const wheat_stages = ["/mergeAlbertAbhinoor/ActualDrawings/wheat/wheat1.png", "/mergeAlbertAbhinoor/ActualDrawings/wheat/wheat2.png","/mergeAlbertAbhinoor/ActualDrawings/wheat/wheat3.png", "/mergeAlbertAbhinoor/ActualDrawings/wheat/wheat4.png", "/mergeAlbertAbhinoor/ActualDrawings/wheat/wheat5.png"];
const money = document.getElementById("money");
let seedSelected = false;
let waterSelected = false;
let fertilizerSelected = false;
let pesticideSelected = false;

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


function water_tile(){
    if(!waterSelected || parseInt(document.getElementById("money").innerHTML)<10) return;
    money.innerHTML=`${parseInt(money.innerHTML)-10}`+"$";
    this.style.backgroundImage = `url("/mergeAlbertAbhinoor/ActualDrawings/plotWet.png")`
    this.dataset.watered="3";
}

function logging(value){
    console.log("Whatever you are trying to do worked!!"+`${value}`)
}


function plantWheat(){
    if (!seedSelected || parseInt(document.getElementById("money").innerHTML)<15) return; //added the money interaction
    // the plant object is actually created, it starts off as being the seeds(wheat_stages[0])
    money.innerHTML=`${parseInt(money.innerHTML)-15}`+"$";

    if(!this.querySelector(".wheat")){
    let plant = document.createElement("img");
    plant.src=wheat_stages[0];
    plant.id= "0"
    plant.className="wheat";
    plant.addEventListener("click", collect_Wheat);
    this.appendChild(plant);

    // this is how the plant grows. the interval stops after it reaches the maximum stage.
    var duration = 2000;
    if(this.style.backgroundImage == `url("/mergeAlbertAbhinoor/ActualDrawings/plotWet.png")`)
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

function collect_Wheat(event){
    event.stopPropagation();
    if (hammerSelected || seedSelected) return; // added Only harvest when hammer or seed are not selected.

    if(this.id=="5"){
        money.innerHTML=`${parseInt(money.innerHTML)+25}`+"$";
        this.parentNode.dataset.watered=(parseInt(this.parentNode.dataset.watered)-1);
        if(parseInt(this.parentNode.dataset.watered)==0)
            this.parentNode.style.backgroundImage="url(/mergeAlbertAbhinoor/ActualDrawings/plotDry.png)"
        this.parentNode.removeChild(this);
    }
}

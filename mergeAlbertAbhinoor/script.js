document.addEventListener('DOMContentLoaded',()=>{
    const buybtn=document.getElementById('buy-btn');
    const tutorialbtn=document.getElementById('tutorial-btn');
    const exitbtn=document.getElementById('exit-btn');
    let tutorialOpen=false;
    
    buybtn.addEventListener('click',()=>{
        window.location.href = "./merge.html";
    });
    tutorialbtn.addEventListener('click',()=>{
        if(tutorialOpen){
        tutorialMenu.style.display = "none";
        tutorialOpen=false;
    }
    else{
        tutorialMenu.style.display = "block";
        tutorialOpen=true;
    }});

    exitbtn.addEventListener('click',()=>{
        console.log('exit button clicked!');
        if(confirm('are you sure you want to exit;')){
            window.close('','_parent','');
        }
    });
});
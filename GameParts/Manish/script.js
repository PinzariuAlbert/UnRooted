document.addEventListener('DOMContentLoaded',()=>{
    const buybtn=document.getElementById('buy-btn');
    const tutorialbtn=document.getElementById('tutroial-btn');
    const exitbtn=document.getElementById('exit-btn');
    buybtn.addEventListener('click',()=>{
        console.log('Buy button clicked');
        alert('starrting game:farm land purchased');
    });
    tutorialbtn.addEventListener('click',()=>{
        console.log('Tutorial button clicked!');
        alert('opening tutorial:');
    });
    exitbtn.addEventListener('click',()=>{
        console.log('exit button clicked!');
        if(confirm('asre you sure you want to exit;')){
            window.close();
        }
    });
});
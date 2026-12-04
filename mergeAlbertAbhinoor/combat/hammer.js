hammerLevel:1;
const hammerBtn = document.getElementById('hammeritem');
const hammerLabel = document.getElementById('hammer-label');

    hammerBtn.addEventListener('click', e => {
    e.stopPropagation();
    if (state.hammerLevel >= 2 || state.money < 50) return;

        updatemoney(-50);
    state.hammerLevel = 2;
    hammer.src = '/mergeAlbertAbhinoor/ActualDrawings/hammer2.png';
    hammer.classList.add('level-2');
    hammerBtn.classList.add('upgraded');
    if (hammerLabel) hammerLabel.textContent = 'Hammer 2';
    });
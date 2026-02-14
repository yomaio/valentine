const card = document.getElementById('main-card');
const textScreen = document.getElementById('text-screen');
const btnScreen = document.getElementById('btn-screen');
const errorScreen = document.getElementById('error-screen');
const ghast = document.getElementById('ghast');
const achievement = document.getElementById('achievement');
const cloudTop = document.getElementById('cloud-top');
const cloudBottom = document.getElementById('cloud-bottom');

const soundYes = document.getElementById('sound-yes');
const soundNo = document.getElementById('sound-no');

let isRejected = false; 


function showSuccess() {
    btnScreen.classList.add('hidden');
    errorScreen.classList.add('hidden');
    soundYes.play();
    achievement.classList.add('show');
}


card.addEventListener('click', function(e) {
    if (e.target.tagName === 'BUTTON') return; 

    if (!isRejected) {
        
        if (!textScreen.classList.contains('hidden')) {
            textScreen.classList.add('hidden');
            btnScreen.classList.remove('hidden');
        }
    } else {
       
        errorScreen.classList.add('hidden');
        
        const yesBtn = document.getElementById('yes-btn');
        const noBtn = document.getElementById('no-btn');

        
        yesBtn.textContent = 'yes';
        noBtn.textContent = 'yes';

        btnScreen.classList.remove('hidden');
    }
});


document.getElementById('yes-btn').addEventListener('click', (e) => {
    e.stopPropagation();
    showSuccess();
});


document.getElementById('no-btn').addEventListener('click', function(e) {
    e.stopPropagation();

    if (!isRejected) {
        
        isRejected = true;
        btnScreen.classList.add('hidden');
        
        soundNo.play();
        card.classList.add('bloody-bg');
        
        
        ghast.src = 'img/cry-ghast.svg'; 
        ghast.classList.add('shake-animation');
        cloudTop.src = 'img/cloud-blood.svg'; 
        cloudBottom.src = 'img/cloud-down-blood.svg'; 
        
        errorScreen.classList.remove('hidden');
    } else {
       
        showSuccess();
    }
});
const btn0 = document.querySelector('.btn0');

const btn1 = document.querySelector('.btn1');
const btn2 = document.querySelector('.btn2');
const btn3 = document.querySelector('.btn3');
const btn4 = document.querySelector('.btn4');
const btn5 = document.querySelector('.btn5');

const p = document.querySelector('.p');
const d1 = document.querySelector('.d1');
const d2 = document.querySelector('.d2');

const back = document.querySelector('.back');


let rating = 0;


btn1.addEventListener('click', () => {
    rating = 1;
});

btn2.addEventListener('click', () => {
    rating = 2;
});

btn3.addEventListener('click', () => {
    rating = 3;
});

btn4.addEventListener('click', () => {
    rating = 4;
});

btn5.addEventListener('click', () => {
    rating = 5;
});


btn0.addEventListener('click', () => {

    if (rating === 1) {
        p.textContent = 'You selected 1 out of 5';
    } 
    else if (rating === 2) {
        p.textContent = 'You selected 2 out of 5';
    } 
    else if (rating === 3) {
        p.textContent = 'You selected 3 out of 5';
    } 
    else if (rating === 4) {
        p.textContent = 'You selected 4 out of 5';
    } 
    else if (rating === 5) {
        p.textContent = 'You selected 5 out of 5';
    } 
    else {
        return;
    }

    p.style.backgroundColor = 'hsl(0, 0%, 23%)';
    p.style.borderRadius = '20px';
    p.style.height = '40px';
    p.style.width = '250px';
    p.style.display = 'flex';
    p.style.alignItems = 'center';
    p.style.justifyContent = 'center';
    p.style.color = 'hsl(25, 97%, 53%)';

    d2.style.display = 'none';
    d1.style.display = 'flex';
    d1.style.flexDirection = 'column';
    d1.style.alignItems = 'center';
    d1.style.justifyContent = 'center';
    d1.style.textAlign = 'center';
    d1.style.gap = '30px';
    back.style.marginTop = '25px';
    
});


back.addEventListener('click', () => {

    if (true) {
        d1.style.display = 'none';

        d2.style.display = 'flex';
        d2.style.flexDirection = 'column';
        
       
        rating = 0;
    }
});

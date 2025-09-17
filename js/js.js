'use strict';

window.onload = function () {
    let divline = document.querySelector('.div-line');
        //Это не равно   /\, а знак присваивания.
    let car = document.querySelector('.car');

    console.log(divline)

    for (let i = -50; i < 100; i++) {

        setTimeout(function () {

            divline.style.top = i + '%';
        }, 50 * i)
    }


    document.addEventListener('keydown', (event) => {
        const key = event.key;
        console.log(key)
        switch (key) {
            case 'ArrowLeft': arrowLeft(car); break;
            case 'ArrowRight': arrowLeft(car); break;
        }
    })

    function arrowLeft (car) {
        console.log(car.style.left)
       car.style.left = '0%'


    }



}
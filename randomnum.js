
let min = 0;
let max = 0;
let randomnum;

document.getElementById('myButton').onclick = function(){
    min = Number(document.getElementById('minval').value); //input in html id'd minval same for maxval
    max = Number(document.getElementById('maxval').value);
    randomnum = Math.floor(Math.random() * (max - min)) + min;
    console.log(randomnum)

}
